import { CheckmarkCircleIcon } from "@sanity/icons/CheckmarkCircle";
import { ClockIcon } from "@sanity/icons/Clock";
import { DocumentTextIcon } from "@sanity/icons/DocumentText";
import { TagIcon } from "@sanity/icons/Tag";
import { ThListIcon } from "@sanity/icons/ThList";
import { WarningOutlineIcon } from "@sanity/icons/WarningOutline";
import { EditIcon } from "@sanity/icons/Edit";
import { EyeOpenIcon } from "@sanity/icons/EyeOpen";
import type { DefaultDocumentNodeResolver, StructureResolver } from "sanity/structure";
import { ArticleChecklist } from "./components/ArticleChecklist";
import { ArticlePreview } from "./components/ArticlePreview";
import { SITE_SETTINGS_ID } from "./schemaTypes/siteSettings";

const API_VERSION = "2026-11-01";

const editorialOrder = [
  { field: "order", direction: "asc" as const },
  { field: "datePublished", direction: "desc" as const },
];
const newestFirst = [{ field: "datePublished", direction: "desc" as const }];

/**
 * Menu lateral do Studio (em português):
 *  - Configurações do site (documento único)
 *  - Artigos: revisão pendente em destaque, todos (ordem editorial), por data, revisados, por área
 *  - Áreas, grupos temáticos e autoras
 */
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Conteúdo do site")
    .items([
      S.listItem().singleton(SITE_SETTINGS_ID).title("Configurações do site"),
      S.divider(),

      S.listItem()
        .id("articles-pending")
        .title("Artigos com revisão médica pendente")
        .icon(WarningOutlineIcon)
        .child(
          S.documentList()
            .id("articles-pending-list")
            .title("Revisão médica pendente")
            .schemaType("article")
            .apiVersion(API_VERSION)
            .filter('_type == "article" && coalesce(medicalReviewStatus, "pendente") != "revisado"')
            .defaultOrdering(editorialOrder),
        ),
      S.listItem()
        .id("articles-all")
        .title("Todos os artigos (ordem do site)")
        .icon(DocumentTextIcon)
        .child(
          S.documentTypeList("article")
            .id("articles-all-list")
            .title("Todos os artigos")
            .apiVersion(API_VERSION)
            .defaultOrdering(editorialOrder),
        ),
      S.listItem()
        .id("articles-by-date")
        .title("Artigos por data de publicação")
        .icon(ClockIcon)
        .child(
          S.documentTypeList("article")
            .id("articles-by-date-list")
            .title("Mais recentes primeiro")
            .apiVersion(API_VERSION)
            .defaultOrdering(newestFirst),
        ),
      S.listItem()
        .id("articles-reviewed")
        .title("Artigos revisados")
        .icon(CheckmarkCircleIcon)
        .child(
          S.documentList()
            .id("articles-reviewed-list")
            .title("Revisados pela médica")
            .schemaType("article")
            .apiVersion(API_VERSION)
            .filter('_type == "article" && medicalReviewStatus == "revisado"')
            .defaultOrdering(newestFirst),
        ),
      S.listItem()
        .id("articles-by-area")
        .title("Artigos por área")
        .icon(TagIcon)
        .child(
          S.documentTypeList("area")
            .id("articles-by-area-areas")
            .title("Escolha a área")
            .apiVersion(API_VERSION)
            .defaultOrdering([{ field: "order", direction: "asc" }])
            .child((areaId) =>
              S.documentList()
                .id(`articles-area-${areaId}`)
                .title("Artigos da área")
                .schemaType("article")
                .apiVersion(API_VERSION)
                .filter('_type == "article" && area._ref == $areaId')
                .params({ areaId: areaId.replace(/^drafts\./, "") })
                .defaultOrdering(editorialOrder),
            ),
        ),
      S.divider(),

      S.listItem()
        .id("areas")
        .title("Áreas de atuação")
        .icon(TagIcon)
        .child(
          S.documentTypeList("area")
            .id("areas-list")
            .title("Áreas de atuação")
            .apiVersion(API_VERSION)
            .defaultOrdering([{ field: "order", direction: "asc" }]),
        ),
      S.listItem()
        .id("clusters")
        .title("Grupos temáticos (clusters)")
        .icon(ThListIcon)
        .child(
          S.documentTypeList("cluster")
            .id("clusters-list")
            .title("Grupos temáticos")
            .apiVersion(API_VERSION)
            .defaultOrdering([{ field: "number", direction: "asc" }]),
        ),
      S.documentTypeListItem("author").title("Autoras / revisoras"),
    ]);

/** Abas do editor de artigo: Editar (formulário), Prévia e Checklist de publicação. */
function articleViews(S: Parameters<DefaultDocumentNodeResolver>[0]) {
  return [
    S.view.form().title("Editar").icon(EditIcon),
    S.view.component(ArticlePreview).id("preview").title("Prévia").icon(EyeOpenIcon),
    S.view.component(ArticleChecklist).id("checklist").title("Checklist").icon(CheckmarkCircleIcon),
  ];
}

export const defaultDocumentNode: DefaultDocumentNodeResolver = (S, { schemaType }) =>
  schemaType === "article" ? S.document().views(articleViews(S)) : S.document();
