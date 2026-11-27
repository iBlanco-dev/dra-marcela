import { TagIcon } from "@sanity/icons/Tag";
import { defineArrayMember, defineField, defineType } from "sanity";
import { slugify } from "../lib/slugify";

export const area = defineType({
  name: "area",
  title: "Área de atuação",
  type: "document",
  icon: TagIcon,
  groups: [
    { name: "content", title: "Conteúdo", default: true },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Nome da área",
      type: "string",
      group: "content",
      description: "Nome curto exibido nos cards, menus e filtros (ex.: “Sono”).",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Endereço (slug)",
      type: "slug",
      group: "content",
      description:
        "Parte final do link: /areas/<slug>. ATENÇÃO: não altere o slug de uma área já publicada — o link antigo deixa de funcionar.",
      options: { source: "title", maxLength: 96, slugify },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "h1",
      title: "Título da página",
      type: "string",
      group: "content",
      description: "Título grande no topo da página da área (H1).",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "short",
      title: "Resumo",
      type: "text",
      rows: 3,
      group: "content",
      description: "Frase curta exibida abaixo do título e nos cards da home.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "paragraphs",
      title: "Parágrafos",
      type: "array",
      group: "content",
      description: "Texto da página da área, um item por parágrafo (na ordem em que aparecem).",
      of: [defineArrayMember({ type: "text", rows: 4 })],
    }),
    defineField({
      name: "order",
      title: "Ordem de exibição",
      type: "number",
      group: "content",
      description: "Número menor aparece primeiro (home e lista de áreas). As áreas importadas têm 0 a 12.",
      validation: (rule) => rule.integer(),
    }),
    defineField({
      name: "showOnHome",
      title: "Mostrar na página inicial",
      type: "boolean",
      group: "content",
      description: "Desligue para a área existir no site, mas não aparecer na lista da home.",
      initialValue: true,
    }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "seo",
      group: "seo",
    }),
  ],
  orderings: [
    { title: "Ordem de exibição", name: "orderAsc", by: [{ field: "order", direction: "asc" }] },
    { title: "Nome (A–Z)", name: "titleAsc", by: [{ field: "title", direction: "asc" }] },
  ],
  preview: {
    select: { title: "title", subtitle: "short", order: "order", showOnHome: "showOnHome" },
    prepare({ title, subtitle, order, showOnHome }) {
      const prefix = typeof order === "number" ? `${order + 1}. ` : "";
      return {
        title: `${prefix}${title ?? ""}`,
        subtitle: showOnHome === false ? `(fora da home) ${subtitle ?? ""}` : subtitle,
      };
    },
  },
});
