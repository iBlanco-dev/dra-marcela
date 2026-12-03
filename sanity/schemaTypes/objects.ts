import { defineField, defineType, type StringRule } from "sanity";
import { withCharCount } from "../components/CharCountInput";
import { META_DESCRIPTION_MAX, SEO_TITLE_MAX, topicText } from "../lib/text";

export { META_DESCRIPTION_MAX, SEO_TITLE_MAX, topicText };

/** Alt obrigatório quando há imagem. */
export const requiredAlt = (rule: StringRule) =>
  rule.custom((alt, context) => {
    const parent = context.parent as { asset?: unknown } | undefined;
    if (!parent?.asset) return true;
    return typeof alt === "string" && alt.trim().length > 0
      ? true
      : "Descreva a imagem (texto alternativo) — obrigatório para acessibilidade e Google.";
  });

/** Campo `alt` reutilizável para imagens. */
export const altField = defineField({
  name: "alt",
  title: "Texto alternativo (alt)",
  type: "string",
  description:
    "Descreva o que aparece na imagem, como se explicasse para quem não pode vê-la. Ex.: “Dra. Marcela Verbena sentada no consultório”.",
  validation: requiredAlt,
});

/** Imagem com alt obrigatório (usada em fotos, logo e imagem de compartilhamento). */
export const imageWithAlt = defineType({
  name: "imageWithAlt",
  title: "Imagem",
  type: "image",
  options: { hotspot: true },
  fields: [altField],
});

/** Bloco de SEO compartilhado por artigos e áreas. */
export const seo = defineType({
  name: "seo",
  title: "SEO (Google e redes sociais)",
  type: "object",
  options: { collapsible: true, collapsed: false },
  fields: [
    defineField({
      name: "seoTitle",
      title: "Título para o Google",
      type: "string",
      description: `Aparece na aba do navegador e no resultado do Google. Ideal: até ${SEO_TITLE_MAX} caracteres. Se ficar vazio, usamos o título da página.`,
      components: { input: withCharCount(SEO_TITLE_MAX) },
      validation: (rule) =>
        rule.max(SEO_TITLE_MAX).warning(`Acima de ${SEO_TITLE_MAX} caracteres o Google costuma cortar o título.`),
    }),
    defineField({
      name: "metaDescription",
      title: "Descrição para o Google",
      type: "text",
      rows: 3,
      description: `Resumo exibido abaixo do título no Google. Ideal: até ${META_DESCRIPTION_MAX} caracteres. Se ficar vazio, usamos o resumo da página.`,
      components: { input: withCharCount(META_DESCRIPTION_MAX) },
      validation: (rule) =>
        rule
          .max(META_DESCRIPTION_MAX)
          .warning(`Acima de ${META_DESCRIPTION_MAX} caracteres o Google costuma cortar a descrição.`),
    }),
    defineField({
      name: "ogImage",
      title: "Imagem de compartilhamento",
      type: "imageWithAlt",
      description:
        "Imagem exibida quando o link é compartilhado no WhatsApp, Instagram, Facebook etc. Tamanho ideal: 1200 × 630 px. Se ficar vazia, usamos a imagem padrão do site.",
    }),
    defineField({
      name: "noindex",
      title: "Esconder do Google",
      type: "boolean",
      description: "Ative só se esta página NÃO deve aparecer no Google. Normalmente fica desligado.",
      initialValue: false,
    }),
  ],
});

/** Pergunta frequente (vira FAQPage no Google). */
export const faqItem = defineType({
  name: "faqItem",
  title: "Pergunta frequente",
  type: "object",
  fields: [
    defineField({
      name: "question",
      title: "Pergunta",
      type: "string",
      description: "Escreva como a paciente perguntaria. Ex.: “Menopausa engorda?”",
      validation: (rule) => [
        rule.required().error("Escreva a pergunta."),
        rule
          .custom((q?: string) => (!q || q.trim().endsWith("?") ? true : "Termine a pergunta com “?”."))
          .warning(),
      ],
    }),
    defineField({
      name: "answer",
      title: "Resposta",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required(),
    }),
  ],
  preview: { select: { title: "question", subtitle: "answer" } },
});

/** Referência bibliográfica. */
export const referenceItem = defineType({
  name: "referenceItem",
  title: "Referência bibliográfica",
  type: "object",
  fields: [
    defineField({
      name: "label",
      title: "Citação",
      type: "text",
      rows: 3,
      description: "Ex.: Autor A, Autor B. Título do estudo. Revista. Ano;Volume(Número):páginas.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "url",
      title: "Link (PubMed, DOI…)",
      type: "url",
      description: "Opcional. Endereço completo começando com https://",
      validation: (rule) => rule.uri({ scheme: ["http", "https"] }),
    }),
  ],
  preview: { select: { title: "label", subtitle: "url" } },
});

type PortableBlock = { _type?: string; children?: { text?: string }[] };

/**
 * Tópico do artigo: título (vira H2 e item do sumário no site) + texto.
 * Um tópico chamado “Resposta rápida” vira um card de destaque no topo do artigo.
 */
export const articleSection = defineType({
  name: "articleSection",
  title: "Tópico",
  type: "object",
  fields: [
    defineField({
      name: "heading",
      title: "Título do tópico",
      type: "string",
      description:
        "Vira um subtítulo (H2) no site e um item do sumário “Neste artigo”. Dica: um primeiro tópico chamado “Resposta rápida” aparece como resumo em destaque — e ajuda o Google a exibir o artigo como resposta direta.",
      validation: (rule) => rule.required().error("Dê um título ao tópico."),
    }),
    defineField({
      name: "content",
      title: "Texto do tópico",
      type: "blockContent",
      description: "Parágrafos, listas, subtítulos menores (H3), citações, links e imagens.",
      validation: (rule) => rule.required().min(1).error("Escreva o texto do tópico."),
    }),
  ],
  preview: {
    select: { title: "heading", content: "content" },
    prepare({ title, content }: { title?: string; content?: PortableBlock[] }) {
      const text = topicText(content);
      const words = text ? text.split(/\s+/).length : 0;
      const excerpt = text.length > 90 ? `${text.slice(0, 90).trimEnd()}…` : text;
      return {
        title: title || "Tópico sem título",
        subtitle: words ? `${words} palavras · ${excerpt}` : "Sem texto ainda",
      };
    },
  },
});
