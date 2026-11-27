import { defineArrayMember, defineField, defineType } from "sanity";
import { altField } from "./objects";

/**
 * Corpo dos artigos (Portable Text). A importação grava cada seção original como
 * um bloco `h2` seguido de parágrafos `normal` — mesmo formato de lib/content/local.ts.
 */
export const blockContent = defineType({
  name: "blockContent",
  title: "Texto",
  type: "array",
  of: [
    defineArrayMember({
      type: "block",
      styles: [
        { title: "Parágrafo", value: "normal" },
        { title: "Subtítulo (H2)", value: "h2" },
        { title: "Subtítulo menor (H3)", value: "h3" },
        { title: "Citação", value: "blockquote" },
      ],
      lists: [
        { title: "Lista com marcadores", value: "bullet" },
        { title: "Lista numerada", value: "number" },
      ],
      marks: {
        decorators: [
          { title: "Negrito", value: "strong" },
          { title: "Itálico", value: "em" },
        ],
        annotations: [
          defineArrayMember({
            name: "link",
            title: "Link",
            type: "object",
            fields: [
              defineField({
                name: "href",
                title: "Endereço",
                type: "url",
                description:
                  "Link interno: comece com / (ex.: /artigos/sono-oficina-do-corpo). Link externo: endereço completo com https://",
                validation: (rule) =>
                  rule
                    .required()
                    .uri({ allowRelative: true, scheme: ["http", "https", "mailto", "tel"] }),
              }),
            ],
          }),
        ],
      },
    }),
    defineArrayMember({
      type: "image",
      title: "Imagem",
      options: { hotspot: true },
      fields: [
        altField,
        defineField({
          name: "caption",
          title: "Legenda",
          type: "string",
          description: "Opcional. Texto pequeno exibido abaixo da imagem.",
        }),
      ],
    }),
  ],
});
