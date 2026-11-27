/**
 * Configuração do Sanity Studio embutido em /studio (app/studio/[[...tool]]/page.tsx).
 * Importada só pelo componente client app/studio/[[...tool]]/Studio.tsx (o pacote `sanity`
 * é client-only e nunca entra no bundle das páginas do site).
 */
import { ptBRLocale } from "@sanity/locale-pt-br";
import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { apiVersion, dataset, projectId, studioBasePath } from "./lib/sanity/env";
import { schemaTypes } from "./sanity/schemaTypes";
import { SITE_SETTINGS_ID } from "./sanity/schemaTypes/siteSettings";
import { structure } from "./sanity/structure";

export default defineConfig({
  name: "default",
  title: "Dra. Marcela Verbena — Painel",
  basePath: studioBasePath,
  // Placeholder só para o Studio montar sem env; a página /studio mostra um aviso nesse caso.
  projectId: projectId || "unconfigured",
  dataset,
  plugins: [
    structureTool({ title: "Conteúdo", structure }),
    // Ferramenta de consultas GROQ (para o desenvolvedor). Fica oculta para quem não é administrador.
    visionTool({ defaultApiVersion: apiVersion, defaultDataset: dataset }),
    ptBRLocale(),
  ],
  schema: { types: schemaTypes },
  document: {
    // Documento único: não pode ser criado de novo, duplicado ou excluído.
    singletons: [SITE_SETTINGS_ID],
  },
  tools: (prev, { currentUser }) =>
    currentUser?.roles.some((r) => r.name === "administrator") ? prev : prev.filter((t) => t.name !== "vision"),
});
