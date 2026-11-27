import { createClient, type SanityClient } from "@sanity/client";
import { apiVersion, dataset, projectId } from "./env";

/**
 * Client de leitura do site. Criado sob demanda para que importar este módulo nunca
 * quebre quando o Sanity ainda não está configurado (createClient exige projectId).
 *
 * - useCdn: true → API CDN (rápida, eventual consistency de segundos). O site já é
 *   prerenderizado e revalidado por tag via webhook, então o CDN é suficiente.
 * - perspective: "published" → nunca devolve rascunhos.
 * - Sem token: o dataset `production` é público para leitura.
 */
let readClient: SanityClient | null = null;

export function getClient(): SanityClient {
  if (!projectId) {
    throw new Error(
      "Sanity não configurado: defina NEXT_PUBLIC_SANITY_PROJECT_ID (ver docs/SANITY.md).",
    );
  }
  readClient ??= createClient({
    projectId,
    dataset,
    apiVersion,
    useCdn: true,
    perspective: "published",
  });
  return readClient;
}
