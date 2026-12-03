import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { writeClient } from "@/lib/sanity/write-client";
import { fakeVerify, verifyPassword } from "./password";
import { createToken, readToken, SESSION_COOKIE, SESSION_DAYS } from "./token";
import { findUserByEmail, findUserById, type PanelUser, type PublicUser } from "./users";

/**
 * Sessão do painel. Toda página e toda Server Action do painel chama `requireUser()` /
 * `requireUserForAction()`: confere a assinatura do cookie E o usuário no Sanity (existe e a
 * versão da sessão bate — trocar a senha derruba as sessões antigas).
 */

const MAX_ATTEMPTS = 5;
const LOCK_MINUTES = 15;

export type LoginResult = { ok: true } | { ok: false; error: string };

function toPublic(u: PanelUser): PublicUser {
  return { _id: u._id, name: u.name, email: u.email, lastLoginAt: u.lastLoginAt, _createdAt: u._createdAt };
}

export async function login(email: string, password: string): Promise<LoginResult> {
  const generic = { ok: false as const, error: "E-mail ou senha incorretos." };
  const user = email ? await findUserByEmail(email) : null;
  if (!user) {
    await fakeVerify();
    return generic;
  }

  if (user.lockedUntil && new Date(user.lockedUntil).getTime() > Date.now()) {
    const min = Math.ceil((new Date(user.lockedUntil).getTime() - Date.now()) / 60000);
    return { ok: false, error: `Muitas tentativas erradas. Tente de novo em ${min} min.` };
  }

  const client = writeClient();
  if (!(await verifyPassword(password, user.passwordHash, user.passwordSalt))) {
    const attempts = (user.failedAttempts ?? 0) + 1;
    const lock = attempts >= MAX_ATTEMPTS;
    await client
      .patch(user._id)
      .set({
        failedAttempts: lock ? 0 : attempts,
        ...(lock ? { lockedUntil: new Date(Date.now() + LOCK_MINUTES * 60000).toISOString() } : {}),
      })
      .commit();
    return lock
      ? { ok: false, error: `Muitas tentativas erradas. O acesso foi bloqueado por ${LOCK_MINUTES} min.` }
      : generic;
  }

  await client
    .patch(user._id)
    .set({ failedAttempts: 0, lastLoginAt: new Date().toISOString() })
    .unset(["lockedUntil"])
    .commit();

  const exp = Date.now() + SESSION_DAYS * 86400000;
  (await cookies()).set(SESSION_COOKIE, createToken({ uid: user._id, v: user.sessionVersion ?? 1, exp }), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: new Date(exp),
  });
  return { ok: true };
}

export async function logout(): Promise<void> {
  (await cookies()).delete(SESSION_COOKIE);
}

/** Usuário da sessão atual, ou null. */
export async function currentUser(): Promise<PublicUser | null> {
  const payload = readToken((await cookies()).get(SESSION_COOKIE)?.value);
  if (!payload) return null;
  const user = await findUserById(payload.uid);
  if (!user || (user.sessionVersion ?? 1) !== payload.v) return null;
  return toPublic(user);
}

/** Para páginas: sem sessão → tela de login. */
export async function requireUser(): Promise<PublicUser> {
  const user = await currentUser();
  if (!user) redirect("/painel/entrar");
  return user;
}

/** Para Server Actions: sem sessão → erro (nunca grava nada). */
export async function requireUserForAction(): Promise<PublicUser> {
  const user = await currentUser();
  if (!user) throw new Error("Sessão expirada. Entre novamente no painel.");
  return user;
}
