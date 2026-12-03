/**
 * Cria (ou redefine a senha de) um usuário do painel /painel pelo terminal.
 *
 *   npm run painel:usuario -- --email pessoa@exemplo.com --nome "Nome da Pessoa"
 *
 * Gera uma senha provisória e a mostra UMA vez. Se o e-mail já existir, gera uma senha nova
 * para ele (útil se ninguém mais conseguir entrar). Lê o .env.local (precisa de
 * NEXT_PUBLIC_SANITY_PROJECT_ID e SANITY_API_WRITE_TOKEN).
 */
import { randomUUID } from "node:crypto";
import { existsSync } from "node:fs";
import { createClient } from "@sanity/client";
import { generatePassword, hashPassword } from "../lib/painel/password";

if (existsSync(".env.local")) process.loadEnvFile(".env.local");

const arg = (name: string) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 ? process.argv[i + 1] : undefined;
};

async function main() {
  const email = arg("email")?.trim().toLowerCase();
  const name = arg("nome")?.trim();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    console.error('Uso: npm run painel:usuario -- --email pessoa@exemplo.com --nome "Nome"');
    process.exit(1);
  }
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const token = process.env.SANITY_API_WRITE_TOKEN;
  if (!projectId || !token) throw new Error("Defina NEXT_PUBLIC_SANITY_PROJECT_ID e SANITY_API_WRITE_TOKEN no .env.local.");
  const client = createClient({
    projectId,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
    apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-11-01",
    token,
    useCdn: false,
    perspective: "raw",
  });

  const password = generatePassword();
  const { hash, salt } = await hashPassword(password);
  const existing = await client.fetch<{ _id: string; name: string } | null>(
    `*[_type == "panelUser" && email == $email][0]{ _id, name }`,
    { email },
  );
  if (existing) {
    await client
      .patch(existing._id)
      .set({ passwordHash: hash, passwordSalt: salt, failedAttempts: 0 })
      .unset(["lockedUntil"])
      .inc({ sessionVersion: 1 })
      .commit();
    console.log(`Senha redefinida para ${existing.name} <${email}>.`);
  } else {
    if (!name) throw new Error('Usuário novo: informe também --nome "Nome".');
    await client.create({
      _id: `panel.user.${randomUUID()}`,
      _type: "panelUser",
      name,
      email,
      passwordHash: hash,
      passwordSalt: salt,
      sessionVersion: 1,
      failedAttempts: 0,
    });
    console.log(`Usuário criado: ${name} <${email}>.`);
  }
  console.log(`Senha provisória: ${password}`);
  console.log("Entre em /painel e troque a senha em “Minha conta”.");
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
