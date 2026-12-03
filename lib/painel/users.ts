import "server-only";
import { randomUUID } from "node:crypto";
import { NO_STORE, writeClient } from "@/lib/sanity/write-client";
import { hashPassword } from "./password";

/**
 * Usuários do painel, guardados no próprio Sanity como documentos `panelUser` com _id
 * `panel.user.<uuid>`. Ids com ponto são PRIVADOS: o dataset é público para leitura, mas
 * esses documentos só aparecem para quem tem token (o site e visitantes nunca os veem).
 */

export const USER_PREFIX = "panel.user.";

export type PanelUser = {
  _id: string;
  _rev?: string;
  name: string;
  email: string;
  passwordHash: string;
  passwordSalt: string;
  sessionVersion: number;
  failedAttempts?: number;
  lockedUntil?: string | null;
  lastLoginAt?: string | null;
  _createdAt?: string;
};

/** Dados seguros para a interface (sem hash/sal). */
export type PublicUser = Pick<PanelUser, "_id" | "name" | "email" | "lastLoginAt" | "_createdAt">;

const FIELDS = `_id, _rev, _createdAt, name, email, passwordHash, passwordSalt, sessionVersion, failedAttempts, lockedUntil, lastLoginAt`;

export const normalizeEmail = (e: string) => e.trim().toLowerCase();

export async function findUserByEmail(email: string): Promise<PanelUser | null> {
  return writeClient().fetch<PanelUser | null>(
    `*[_type == "panelUser" && email == $email][0]{ ${FIELDS} }`,
    { email: normalizeEmail(email) },
    NO_STORE,
  );
}

export async function findUserById(id: string): Promise<PanelUser | null> {
  if (!id.startsWith(USER_PREFIX)) return null;
  return writeClient().fetch<PanelUser | null>(`*[_id == $id][0]{ ${FIELDS} }`, { id }, NO_STORE);
}

export async function listUsers(): Promise<PublicUser[]> {
  return writeClient().fetch<PublicUser[]>(
    `*[_type == "panelUser"] | order(lower(name) asc){ _id, name, email, lastLoginAt, _createdAt }`,
    {},
    NO_STORE,
  );
}

export async function createUser(input: { name: string; email: string; password: string }): Promise<PublicUser> {
  const email = normalizeEmail(input.email);
  if (await findUserByEmail(email)) throw new Error("Já existe um usuário com esse e-mail.");
  const { hash, salt } = await hashPassword(input.password);
  const doc = await writeClient().create({
    _id: `${USER_PREFIX}${randomUUID()}`,
    _type: "panelUser",
    name: input.name.trim(),
    email,
    passwordHash: hash,
    passwordSalt: salt,
    sessionVersion: 1,
    failedAttempts: 0,
  });
  return { _id: doc._id, name: doc.name as string, email, _createdAt: doc._createdAt };
}

/** Troca a senha e derruba todas as sessões abertas desse usuário. */
export async function setPassword(id: string, password: string): Promise<void> {
  const { hash, salt } = await hashPassword(password);
  await writeClient()
    .patch(id)
    .set({ passwordHash: hash, passwordSalt: salt, failedAttempts: 0 })
    .unset(["lockedUntil"])
    .inc({ sessionVersion: 1 })
    .commit();
}

export async function updateProfile(id: string, data: { name: string; email: string }): Promise<void> {
  const email = normalizeEmail(data.email);
  const other = await findUserByEmail(email);
  if (other && other._id !== id) throw new Error("Já existe um usuário com esse e-mail.");
  await writeClient().patch(id).set({ name: data.name.trim(), email }).commit();
}

export async function deleteUser(id: string): Promise<void> {
  if (!id.startsWith(USER_PREFIX)) throw new Error("Usuário inválido.");
  await writeClient().delete(id);
}

export async function countUsers(): Promise<number> {
  return writeClient().fetch<number>(`count(*[_type == "panelUser"])`, {}, NO_STORE);
}
