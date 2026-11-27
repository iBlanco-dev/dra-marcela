/**
 * Variáveis do Sanity. Seguro para server e client (Studio): só lê variáveis NEXT_PUBLIC_*,
 * escritas por extenso para que o Next as inline no bundle do navegador.
 *
 * Sem NEXT_PUBLIC_SANITY_PROJECT_ID o site usa a fonte local (lib/content/local.ts) e o
 * Studio em /studio mostra um aviso de configuração. Ver docs/SANITY.md.
 */

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";

export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

/** Data fixa da API do Sanity (formato AAAA-MM-DD). Não use "latest" em produção. */
export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-11-01";

export const sanityConfigured = projectId.length > 0;

/** Caminho do Studio embutido (app/studio/[[...tool]]). */
export const studioBasePath = "/studio";
