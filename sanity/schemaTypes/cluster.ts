import { StackIcon } from "@sanity/icons/Stack";
import { defineField, defineType } from "sanity";

export const cluster = defineType({
  name: "cluster",
  title: "Grupo temático (cluster)",
  type: "document",
  icon: StackIcon,
  description: "Agrupa artigos sobre o mesmo tema em torno de um artigo-pilar.",
  fields: [
    defineField({
      name: "number",
      title: "Número",
      type: "number",
      description: "Identificador do grupo (1 a 10 no site importado). Não repita números.",
      validation: (rule) =>
        rule
          .required()
          .integer()
          .min(1)
          .custom(async (value, context) => {
            if (typeof value !== "number") return true;
            const id = (context.document?._id ?? "").replace(/^drafts\./, "");
            const client = context.getClient({ apiVersion: "2026-11-01" });
            const count = await client.fetch<number>(
              `count(*[_type == "cluster" && number == $value && !(_id in [$id, $draft])])`,
              { value, id, draft: `drafts.${id}` },
            );
            return count > 0 ? "Já existe um grupo com este número." : true;
          }),
    }),
    defineField({
      name: "name",
      title: "Nome",
      type: "string",
      description: "Nome interno do tema (ex.: “Metabolismo e emagrecimento”).",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "pillar",
      title: "Artigo-pilar",
      type: "reference",
      to: [{ type: "article" }],
      description: "Artigo principal deste grupo.",
    }),
  ],
  orderings: [{ title: "Número", name: "numberAsc", by: [{ field: "number", direction: "asc" }] }],
  preview: {
    select: { number: "number", name: "name", pillar: "pillar.title" },
    prepare({ number, name, pillar }) {
      return { title: `${number ?? "?"}. ${name ?? ""}`, subtitle: pillar ? `Pilar: ${pillar}` : "Sem artigo-pilar" };
    },
  },
});
