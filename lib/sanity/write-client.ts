import "server-only";
import { createClient, type SanityClient } from "@sanity/client";
import { apiVersion, dataset, projectId } from "./env";

/**
 * Client do Sanity COM token de escrita (SANITY_API_WRITE_TOKEN). Só no servidor.
 * Usado pelo painel (/painel) e pela publicação automática (/api/publicar).
 *
 * perspective "raw": enxerga publicados e rascunhos (`drafts.*`) como documentos separados,
 * e também os documentos privados do painel (`panel.user.*`, ids com ponto).
 */
let client: SanityClient | null = null;

export function writeClientOrNull(): SanityClient | null {
  const token = process.env.SANITY_API_WRITE_TOKEN;
  if (!projectId || !token) return null;
  client ??= createClient({ projectId, dataset, apiVersion, token, useCdn: false, perspective: "raw" });
  return client;
}

export function writeClient(): SanityClient {
  const c = writeClientOrNull();
  if (!c) throw new Error("Servidor sem NEXT_PUBLIC_SANITY_PROJECT_ID ou SANITY_API_WRITE_TOKEN.");
  return c;
}

/** Sem cache de fetch do Next: o painel sempre lê o dado atual. */
export const NO_STORE = { cache: "no-store" } as const;
