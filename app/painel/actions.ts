"use server";

import { redirect } from "next/navigation";
import { updateTag } from "next/cache";
import { login, logout, requireUserForAction } from "@/lib/painel/auth";
import type { EditableArticle } from "@/lib/painel/article-model";
import { saveArea, type EditableArea } from "@/lib/painel/areas";
import { generatePassword, passwordProblem, verifyPassword } from "@/lib/painel/password";
import * as posts from "@/lib/painel/posts";
import { countUsers, createUser, deleteUser, findUserById, setPassword, updateProfile } from "@/lib/painel/users";

/**
 * Server Actions do painel. TODA ação (menos entrar) começa com requireUserForAction():
 * sem sessão válida, nada é lido nem gravado.
 */

type Fail = { ok: false; error: string };
const fail = (err: unknown): Fail => ({ ok: false, error: err instanceof Error ? err.message : String(err) });

/** Atualiza o site na hora (próxima visita já vê a versão nova). */
function refreshArticle(slug: string | null | undefined) {
  updateTag("articles");
  if (slug) updateTag(`article:${slug}`);
}

// ---------------------------------------------------------------- Entrar / sair

export type LoginState = { error?: string; email?: string };

export async function loginAction(_prev: LoginState, form: FormData): Promise<LoginState> {
  const email = String(form.get("email") ?? "").trim();
  const password = String(form.get("password") ?? "");
  const back = String(form.get("voltar") ?? "");
  const res = await login(email, password);
  if (!res.ok) return { error: res.error, email };
  redirect(back.startsWith("/painel") && !back.startsWith("//") ? back : "/painel");
}

export async function logoutAction(): Promise<void> {
  await logout();
  redirect("/painel/entrar");
}

// ---------------------------------------------------------------- Posts

export async function createPostAction(): Promise<void> {
  await requireUserForAction();
  const id = await posts.createPost();
  redirect(`/painel/posts/${id}`);
}

export async function saveDraftAction(id: string, data: EditableArticle, baseRev: string | null) {
  try {
    await requireUserForAction();
    return await posts.saveDraft(id, data, baseRev);
  } catch (err) {
    return fail(err);
  }
}

export async function publishPostAction(id: string, opts: { toTop?: boolean }) {
  try {
    await requireUserForAction();
    const res = await posts.publishPost(id, opts);
    if (res.ok) refreshArticle(res.slug);
    return res;
  } catch (err) {
    return { ok: false as const, errors: [fail(err).error] };
  }
}

export async function unpublishPostAction(id: string) {
  try {
    await requireUserForAction();
    refreshArticle(await posts.unpublishPost(id));
    return { ok: true as const };
  } catch (err) {
    return fail(err);
  }
}

export async function discardDraftAction(id: string) {
  try {
    await requireUserForAction();
    await posts.discardDraft(id);
    return { ok: true as const };
  } catch (err) {
    return fail(err);
  }
}

export async function deletePostAction(id: string) {
  try {
    await requireUserForAction();
    refreshArticle(await posts.deletePost(id));
  } catch (err) {
    return fail(err);
  }
  redirect("/painel/posts");
}

export async function slugAvailableAction(slug: string, id: string) {
  await requireUserForAction();
  return posts.slugAvailable(slug, id);
}

export async function uploadImageAction(form: FormData) {
  try {
    await requireUserForAction();
    const file = form.get("file");
    if (!(file instanceof File)) throw new Error("Nenhum arquivo enviado.");
    return { ok: true as const, ...(await posts.uploadImage(file)) };
  } catch (err) {
    return fail(err);
  }
}

// ---------------------------------------------------------------- Áreas

export async function saveAreaAction(id: string, data: EditableArea) {
  try {
    await requireUserForAction();
    const { slug } = await saveArea(id, data);
    updateTag("areas");
    if (slug) updateTag(`area:${slug}`);
    return { ok: true as const };
  } catch (err) {
    return fail(err);
  }
}

// ---------------------------------------------------------------- Usuários

export async function createUserAction(input: { name: string; email: string }) {
  try {
    await requireUserForAction();
    if (!input.name.trim()) throw new Error("Preencha o nome.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) throw new Error("E-mail inválido.");
    const password = generatePassword();
    const user = await createUser({ ...input, password });
    return { ok: true as const, user, password };
  } catch (err) {
    return fail(err);
  }
}

export async function resetPasswordAction(id: string) {
  try {
    await requireUserForAction();
    if (!(await findUserById(id))) throw new Error("Usuário não encontrado.");
    const password = generatePassword();
    await setPassword(id, password);
    return { ok: true as const, password };
  } catch (err) {
    return fail(err);
  }
}

export async function deleteUserAction(id: string) {
  try {
    const me = await requireUserForAction();
    if (me._id === id) throw new Error("Você não pode remover a si mesmo.");
    if ((await countUsers()) <= 1) throw new Error("O painel precisa de pelo menos um usuário.");
    await deleteUser(id);
    return { ok: true as const };
  } catch (err) {
    return fail(err);
  }
}

export async function updateProfileAction(input: { name: string; email: string }) {
  try {
    const me = await requireUserForAction();
    if (!input.name.trim()) throw new Error("Preencha o nome.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) throw new Error("E-mail inválido.");
    await updateProfile(me._id, input);
    return { ok: true as const };
  } catch (err) {
    return fail(err);
  }
}

export async function changeOwnPasswordAction(input: { current: string; next: string }) {
  try {
    const me = await requireUserForAction();
    const user = await findUserById(me._id);
    if (!user || !(await verifyPassword(input.current, user.passwordHash, user.passwordSalt))) {
      throw new Error("A senha atual está incorreta.");
    }
    const problem = passwordProblem(input.next);
    if (problem) throw new Error(problem);
    await setPassword(me._id, input.next);
    // A troca derruba todas as sessões, inclusive esta: entra de novo.
    await logout();
  } catch (err) {
    return fail(err);
  }
  redirect("/painel/entrar?senha=alterada");
}
