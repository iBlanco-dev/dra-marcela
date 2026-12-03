import { createClient, type SanityClient } from "@sanity/client";
import { apiVersion, dataset, projectId } from "./env";

/**
 * Client de leitura do site. Criado sob demanda para que importar este módulo nunca
 * quebre quando o Sanity ainda não está configurado (createClient exige projectId).
 *
 * - useCdn: false → API ao vivo (sempre a versão mais recente). O site já guarda tudo no cache
 *   do Next ('use cache' + cacheTag) e só consulta o Sanity no build e ao revalidar; com a API
 *   CDN, a revalidação logo após publicar podia pegar a lista antiga (o CDN levou >20 s para
 *   atualizar em teste) e a página ficava em cache sem o artigo novo. É a recomendação do
 *   Sanity para geração estática com revalidação sob demanda.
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
    useCdn: false,
    perspective: "published",
  });
  return readClient;
}
