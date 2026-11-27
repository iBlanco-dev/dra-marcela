import { DocumentTextIcon } from "@sanity/icons/DocumentText";
import { defineField, defineType } from "sanity";
import { slugify } from "../lib/slugify";

export const MEDICAL_REVIEW_OPTIONS = [
  { title: "Pendente (mostra “Conteúdo em revisão editorial e médica.”)", value: "pendente" },
  { title: "Revisado pela médica", value: "revisado" },
];

export const article = defineType({
  name: "article",
  title: "Artigo",
  type: "document",
  icon: DocumentTextIcon,
  groups: [
    { name: "content", title: "Conteúdo", default: true },
    { name: "organization", title: "Organização" },
    { name: "review", title: "Revisão médica e datas" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    // ---------- Conteúdo ----------
    defineField({
      name: "title",
      title: "Título",
      type: "string",
      group: "content",
      description: "Título principal do artigo (H1). Também é usado no Google se o “Título para o Google” estiver vazio.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Endereço (slug)",
      type: "slug",
      group: "content",
      description:
        "Parte final do link: /artigos/<slug>. Clique em “Gerar” para criar a partir do título. ATENÇÃO: não altere o slug de um artigo já publicado — o link antigo deixa de funcionar (e perde posição no Google) a menos que um redirecionamento seja configurado.",
      options: { source: "title", maxLength: 96, slugify },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "excerpt",
      title: "Resumo",
      type: "text",
      rows: 3,
      group: "content",
      description:
        "Uma ou duas frases que aparecem na lista de artigos e abaixo do título. Também é usado como descrição no Google se a “Descrição para o Google” estiver vazia.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "body",
      title: "Texto do artigo",
      type: "blockContent",
      group: "content",
      description:
        "Use “Subtítulo (H2)” para cada seção e “Subtítulo menor (H3)” para subdivisões. Não use H1 (o título já é o H1).",
    }),
    defineField({
      name: "faq",
      title: "Perguntas frequentes",
      type: "array",
      group: "content",
      description: "Opcional. Aparecem no fim do artigo e podem ser exibidas pelo Google como perguntas e respostas.",
      of: [{ type: "faqItem" }],
    }),
    defineField({
      name: "references",
      title: "Referências bibliográficas",
      type: "array",
      group: "content",
      description: "Estudos e fontes citados no artigo.",
      of: [{ type: "referenceItem" }],
    }),

    // ---------- Organização ----------
    defineField({
      name: "area",
      title: "Área de atuação",
      type: "reference",
      group: "organization",
      to: [{ type: "area" }],
      description: "Área em que o artigo aparece (página da área e filtro da lista de artigos).",
    }),
    defineField({
      name: "areaLinkOverride",
      title: "Link alternativo da área",
      type: "string",
      group: "organization",
      description:
        "Opcional e raro. Endereço interno usado no lugar do link da área (ex.: /responsividade-biologica). Deixe vazio na maioria dos artigos.",
      validation: (rule) =>
        rule.custom((value: string | undefined) =>
          !value || value.startsWith("/") ? true : "Use um endereço interno começando com /",
        ),
    }),
    defineField({
      name: "cluster",
      title: "Grupo temático (cluster)",
      type: "reference",
      group: "organization",
      to: [{ type: "cluster" }],
      description: "Grupo de artigos sobre o mesmo tema. Ajuda o Google a entender a autoridade do site no assunto.",
    }),
    defineField({
      name: "isPillar",
      title: "É artigo-pilar?",
      type: "boolean",
      group: "organization",
      description: "Artigo-pilar é o texto principal e mais completo de um grupo temático.",
      initialValue: false,
    }),
    defineField({
      name: "pillar",
      title: "Artigo-pilar relacionado",
      type: "reference",
      group: "organization",
      to: [{ type: "article" }],
      description: "Artigo-pilar ao qual este artigo se conecta (link “leia também” para o texto principal do tema).",
      options: {
        filter: ({ document }) => ({
          filter: "_id != $id && !(_id in path('drafts.**'))",
          params: { id: (document?._id ?? "").replace(/^drafts\./, "") },
        }),
      },
    }),
    defineField({
      name: "order",
      title: "Ordem na lista de artigos",
      type: "number",
      group: "organization",
      description:
        "Número menor aparece primeiro. Os artigos importados do site antigo têm 0 a 63 (ordem original). Artigos sem número vão para o fim, do mais recente para o mais antigo. Para colocar um artigo no topo, use um número negativo (ex.: -1).",
      validation: (rule) => rule.integer(),
    }),

    // ---------- Revisão e datas ----------
    defineField({
      name: "medicalReviewStatus",
      title: "Revisão médica",
      type: "string",
      group: "review",
      description:
        "Enquanto estiver “Pendente”, o artigo exibe o aviso “Conteúdo em revisão editorial e médica.”. Marque “Revisado” só depois da revisão da Dra. Marcela.",
      options: { list: MEDICAL_REVIEW_OPTIONS, layout: "radio" },
      initialValue: "pendente",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "medicalReviewDate",
      title: "Data da revisão médica",
      type: "date",
      group: "review",
      options: { dateFormat: "DD/MM/YYYY" },
      hidden: ({ document }) => document?.medicalReviewStatus !== "revisado",
      validation: (rule) =>
        rule.custom((value, context) =>
          context.document?.medicalReviewStatus === "revisado" && !value
            ? "Informe a data da revisão médica."
            : true,
        ),
    }),
    defineField({
      name: "reviewedBy",
      title: "Revisado por",
      type: "reference",
      group: "review",
      to: [{ type: "author" }],
      hidden: ({ document }) => document?.medicalReviewStatus !== "revisado",
    }),
    defineField({
      name: "datePublished",
      title: "Data de publicação",
      type: "date",
      group: "review",
      options: { dateFormat: "DD/MM/YYYY" },
      description: "Data exibida no artigo e informada ao Google.",
    }),
    defineField({
      name: "dateModified",
      title: "Data da última atualização",
      type: "date",
      group: "review",
      options: { dateFormat: "DD/MM/YYYY" },
      description: "Atualize quando fizer uma mudança relevante no conteúdo.",
    }),

    // ---------- SEO ----------
    defineField({
      name: "seo",
      title: "SEO",
      type: "seo",
      group: "seo",
    }),
    defineField({
      name: "medicalConditionName",
      title: "Condição médica principal",
      type: "string",
      group: "seo",
      description: "Opcional. Nome da condição tratada no artigo (ex.: “Menopausa”). Usado nos dados estruturados para o Google.",
    }),
    defineField({
      name: "seoIntent",
      title: "Intenção de busca (uso interno)",
      type: "text",
      rows: 2,
      group: "seo",
      description: "Nota interna sobre o objetivo do artigo. Não aparece no site.",
    }),
  ],
  orderings: [
    {
      title: "Ordem editorial",
      name: "editorialOrder",
      by: [
        { field: "order", direction: "asc" },
        { field: "datePublished", direction: "desc" },
      ],
    },
    {
      title: "Publicação (mais recentes)",
      name: "datePublishedDesc",
      by: [{ field: "datePublished", direction: "desc" }],
    },
    {
      title: "Título (A–Z)",
      name: "titleAsc",
      by: [{ field: "title", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      status: "medicalReviewStatus",
      date: "datePublished",
      area: "area.title",
    },
    prepare({ title, status, date, area }) {
      const parts = [
        status === "revisado" ? "Revisado" : "Revisão pendente",
        area,
        date ? String(date).split("-").reverse().join("/") : null,
      ].filter(Boolean);
      return { title, subtitle: parts.join(" · ") };
    },
  },
});
