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
import { withPublishDates } from "./sanity/actions/publishWithDates";
import { StudioIcon } from "./sanity/components/StudioIcon";
import { defaultDocumentNode, structure } from "./sanity/structure";
import { studioTheme } from "./sanity/theme";

export default defineConfig({
  name: "default",
  title: "Dra. Marcela Verbena — Painel",
  basePath: studioBasePath,
  // Identidade visual do site (paleta neutra, fontes, monograma) em vez do tema padrão do Sanity.
  icon: StudioIcon,
  theme: studioTheme,
  // Placeholder só para o Studio montar sem env; a página /studio mostra um aviso nesse caso.
  projectId: projectId || "unconfigured",
  dataset,
  plugins: [
    structureTool({ title: "Conteúdo", structure, defaultDocumentNode }),
    // Ferramenta de consultas GROQ (para o desenvolvedor). Fica oculta para quem não é administrador.
    visionTool({ defaultApiVersion: apiVersion, defaultDataset: dataset }),
    ptBRLocale(),
  ],
  schema: { types: schemaTypes },
  document: {
    // Documento único: não pode ser criado de novo, duplicado ou excluído.
    singletons: [SITE_SETTINGS_ID],
    // Artigo: “Publicar” preenche a data de publicação com hoje, se estiver vazia.
    actions: (prev, { schemaType }) =>
      schemaType === "article" ? prev.map((a) => (a.action === "publish" ? withPublishDates(a) : a)) : prev,
  },
  tools: (prev, { currentUser }) =>
    currentUser?.roles.some((r) => r.name === "administrator") ? prev : prev.filter((t) => t.name !== "vision"),
});
