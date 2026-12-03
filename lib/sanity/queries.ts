/**
 * Consultas GROQ do site. As projeções devolvem exatamente os campos de
 * lib/content/types.ts (Area, ArticleSummary, Article); a normalização final
 * (null em vez de campo ausente) é feita em lib/sanity/source.ts.
 *
 * Ordem dos artigos: `order` crescente (a importação grava o índice do array original,
 * 0–63, preservando a ordem editorial do site antigo). Artigos sem `order` (criados no
 * Studio sem preencher o campo) vão para o FIM, do mais recente para o mais antigo
 * (datePublished desc, depois data de criação). Para colocar um artigo novo no topo,
 * basta dar a ele um número menor que 0 (ex.: -1).
 */

/** Valor usado para empurrar documentos sem `order` para o fim. */
const LAST = 1000000;

const articleFilter = `_type == "article" && defined(slug.current)`;

const articleOrder = `order(coalesce(order, ${LAST}) asc, coalesce(datePublished, "0000-00-00") desc, _createdAt desc)`;

const summaryProjection = /* groq */ `
  "slug": slug.current,
  title,
  excerpt,
  "areaSlug": area->slug.current,
  "cluster": cluster->number,
  "pillarSlug": pillar->slug.current,
  datePublished,
  dateModified,
  medicalReviewStatus,
  "noindex": coalesce(seo.noindex, false)
`;

/** Texto rico (tópicos e corpo antigo): imagens com URL e dimensões do asset. */
const richText = /* groq */ `{
  ...,
  _type == "image" => {
    ...,
    "asset": asset->{ _id, url, "metadata": { "dimensions": metadata.dimensions, "lqip": metadata.lqip } }
  }
}`;

export const articleSummariesQuery = /* groq */ `
  *[${articleFilter}] | ${articleOrder} {
    ${summaryProjection}
  }
`;

/** Campos completos de um artigo (página do artigo e prévia do painel). */
const articleProjection = /* groq */ `{
    ${summaryProjection},
    medicalReviewDate,
    areaLinkOverride,
    "seoTitle": seo.seoTitle,
    "metaDescription": seo.metaDescription,
    seoIntent,
    medicalConditionName,
    "ogImage": seo.ogImage { alt, asset, crop, hotspot },
    // Tópicos do Studio (heading + content). O site os achata em h2 + blocos (lib/sanity/source.ts).
    "sections": coalesce(sections[] { _key, heading, "content": coalesce(content[] ${richText}, []) }, []),
    // Formato antigo (corpo único em Portable Text), usado só se não houver tópicos.
    "body": coalesce(body[] ${richText}, []),
    "faq": coalesce(faq[] { question, answer }, []),
    "references": coalesce(references[] { label, url }, [])
  }`;

export const articleBySlugQuery = /* groq */ `
  *[${articleFilter} && slug.current == $slug][0] ${articleProjection}
`;

/**
 * Prévia do painel: um artigo pelo _id. Com perspective "drafts" o rascunho aparece no lugar do
 * publicado (sem exigir endereço preenchido).
 */
export const articleByIdQuery = /* groq */ `
  *[_type == "article" && _id == $id][0] ${articleProjection}
`;

export const areasQuery = /* groq */ `
  *[_type == "area" && defined(slug.current)] | order(coalesce(order, ${LAST}) asc, title asc) {
    "slug": slug.current,
    title,
    h1,
    short,
    "paragraphs": coalesce(paragraphs, []),
    order,
    showOnHome,
    "seoTitle": seo.seoTitle,
    "metaDescription": seo.metaDescription
  }
`;

/** Configurações gerais (singleton). Ainda não faz parte do contrato de lib/content. */
export const siteSettingsQuery = /* groq */ `
  *[_type == "siteSettings" && _id == "siteSettings"][0] {
    clinicName,
    clinicUrl,
    whatsapp,
    phone,
    phoneE164,
    address,
    instagram,
    instagramUrl,
    mapEmbedUrl,
    footerTagline,
    disclaimer,
    defaultOgImage,
    logo
  }
`;

/** Slugs (para generateStaticParams / sitemap, se necessário). */
export const articleSlugsQuery = /* groq */ `*[${articleFilter}] | ${articleOrder}.slug.current`;
