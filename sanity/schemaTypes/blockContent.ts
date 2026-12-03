import { defineArrayMember, defineField, defineType } from "sanity";
import { altField } from "./objects";

/**
 * Texto de um tópico do artigo (Portable Text). O título do tópico já vira o H2 no site,
 * por isso aqui só existem parágrafo, subtítulo menor (H3), citação, listas, links e imagens.
 * A importação grava cada parágrafo original como um bloco `normal`.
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
        { title: "Subtítulo menor (H3)", value: "h3" },
        { title: "Citação em destaque", value: "blockquote" },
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
