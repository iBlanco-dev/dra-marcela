/**
 * Importa content/seed/content.json (+ dados de lib/site.ts) para o Sanity.
 *
 * Uso:
 *   npm run sanity:import -- --dry-run     # só valida e mostra contagens (não precisa de credenciais)
 *   npm run sanity:import                  # grava no dataset (precisa de SANITY_API_WRITE_TOKEN)
 *   npm run sanity:import -- --dry-run --out=tmp/sanity.ndjson
 *                                          # dry-run + grava os documentos finais em NDJSON (inspeção/testes)
 *
 * Variáveis (lidas de .env.local / .env se existirem, ou do ambiente):
 *   NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET (padrão production),
 *   NEXT_PUBLIC_SANITY_API_VERSION, SANITY_API_WRITE_TOKEN (token com permissão Editor).
 *
 * Idempotente: todos os documentos têm _id determinístico (article.<slug>, area.<slug>,
 * cluster.<n>, author.marcela-verbena, siteSettings) e são gravados com createOrReplace.
 * Rodar de novo SOBRESCREVE edições feitas no Studio nesses documentos — use só na
 * migração inicial (ou de propósito para restaurar o conteúdo original).
 * Imagens: o Sanity deduplica assets pelo hash do arquivo, então reenviar não duplica.
 *
 * Duas fases, para que referências fortes nunca apontem para documentos inexistentes:
 *   1) author, siteSettings, areas, clusters e artigos (sem referências a artigos-pilar);
 *   2) patch das referências `pillar` (artigo → artigo-pilar e cluster → artigo-pilar).
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createClient, type SanityClient } from "@sanity/client";
import { clinic, doctor, site } from "../../lib/site";

// ---------------------------------------------------------------------------
// Configuração
// ---------------------------------------------------------------------------

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const DRY_RUN = process.argv.includes("--dry-run");
const OUT_FILE = process.argv.find((a) => a.startsWith("--out="))?.slice("--out=".length);
const BATCH_SIZE = 20;

for (const file of [".env.local", ".env"]) {
  const p = path.join(ROOT, file);
  if (existsSync(p)) process.loadEnvFile(p);
}

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-11-01";
const token = process.env.SANITY_API_WRITE_TOKEN ?? "";

/** Mesmo conjunto de lib/content/local.ts: áreas que existem mas não aparecem na home. */
const HOME_HIDDEN_AREAS = new Set(["saude-intestinal-e-inflamacao"]);

const AUTHOR_ID = "author.marcela-verbena";
const SITE_SETTINGS_ID = "siteSettings";

const IMAGES = {
  authorPhoto: { file: "public/images/marcela-portrait.jpg", alt: "Retrato da Dra. Marcela Verbena" },
  logo: { file: "public/images/relive-logo.jpg", alt: "Logo da Relive Med Clinic" },
  defaultOg: { file: "public/og/og-dra-marcela-verbena.png", alt: "Dra. Marcela Verbena — Metabolismo e Longevidade" },
} as const;

// ---------------------------------------------------------------------------
// Tipos do seed
// ---------------------------------------------------------------------------

type Section = { heading: string; body: string[] };
type SeedArticle = {
  slug: string;
  title: string;
  excerpt: string;
  cluster?: number | null;
  pillarSlug?: string | null;
  areaSlug?: string | null;
  areaLinkOverride?: string | null;
  medicalReviewStatus?: string;
  medicalReviewDate?: string | null;
  datePublished?: string | null;
  dateModified?: string | null;
  seoTitle?: string | null;
  metaDescription?: string | null;
  seoIntent?: string | null;
  medicalConditionName?: string | null;
  sections: Section[];
  faq?: { question: string; answer: string }[];
  references?: { label: string; url?: string | null }[];
};
type SeedArea = { slug: string; title: string; h1: string; short: string; paragraphs: string[] };
type Seed = { areas: SeedArea[]; articles: SeedArticle[] };

type Doc = { _id: string; _type: string; [key: string]: unknown };

// ---------------------------------------------------------------------------
// Conversão (mesma forma de sectionsToPortableText em lib/content/local.ts)
// ---------------------------------------------------------------------------

/**
 * Cópia da lógica de lib/content/local.ts#sectionsToPortableText (não dá para importar:
 * aquele módulo usa "server-only"). Cada seção → bloco `h2` + um bloco `normal` por
 * parágrafo, sem marks. Diferença única: as _keys são determinísticas por artigo
 * (k0, k1, …), para que reimportar gere exatamente o mesmo documento.
 */
function sectionsToPortableText(sections: Section[]) {
  let seq = 0;
  const k = () => `k${(seq++).toString(36)}`;
  const blocks: Record<string, unknown>[] = [];
  for (const s of sections ?? []) {
    blocks.push({
      _type: "block",
      _key: k(),
      style: "h2",
      markDefs: [],
      children: [{ _type: "span", _key: k(), text: s.heading, marks: [] }],
    });
    for (const p of s.body ?? []) {
      blocks.push({
        _type: "block",
        _key: k(),
        style: "normal",
        markDefs: [],
        children: [{ _type: "span", _key: k(), text: p, marks: [] }],
      });
    }
  }
  return blocks;
}

const ref = (id: string) => ({ _type: "reference", _ref: id });
const slugField = (current: string) => ({ _type: "slug", current });
const articleId = (slug: string) => `article.${slug}`;
const areaId = (slug: string) => `area.${slug}`;
const clusterId = (n: number) => `cluster.${n}`;

/** Remove chaves undefined/null para não gravar campos vazios. */
function compact<T extends Record<string, unknown>>(obj: T): T {
  return Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined && v !== null && v !== "")) as T;
}

// ---------------------------------------------------------------------------
// Validação
// ---------------------------------------------------------------------------

function validate(seed: Seed): string[] {
  const errors: string[] = [];
  const areaSlugs = new Set<string>();
  for (const a of seed.areas) {
    if (!a.slug || !a.title || !a.h1) errors.push(`Área sem slug/título/h1: ${JSON.stringify(a.slug)}`);
    if (areaSlugs.has(a.slug)) errors.push(`Slug de área duplicado: ${a.slug}`);
    areaSlugs.add(a.slug);
  }
  const articleSlugs = new Set<string>();
  for (const a of seed.articles) {
    if (articleSlugs.has(a.slug)) errors.push(`Slug de artigo duplicado: ${a.slug}`);
    articleSlugs.add(a.slug);
  }
  for (const a of seed.articles) {
    if (!a.slug || !a.title || !a.excerpt) errors.push(`Artigo sem slug/título/resumo: ${a.slug}`);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(a.slug)) errors.push(`Slug inválido: ${a.slug}`);
    if (a.areaSlug && !areaSlugs.has(a.areaSlug)) errors.push(`${a.slug}: área inexistente ${a.areaSlug}`);
    if (a.pillarSlug && !articleSlugs.has(a.pillarSlug)) errors.push(`${a.slug}: pilar inexistente ${a.pillarSlug}`);
    if (a.cluster != null && (!Number.isInteger(a.cluster) || a.cluster < 1 || a.cluster > 10))
      errors.push(`${a.slug}: cluster fora de 1–10 (${a.cluster})`);
    if (a.medicalReviewStatus && !["revisado", "pendente"].includes(a.medicalReviewStatus))
      errors.push(`${a.slug}: medicalReviewStatus inválido (${a.medicalReviewStatus})`);
    for (const d of ["datePublished", "dateModified", "medicalReviewDate"] as const) {
      const v = a[d];
      if (v && !/^\d{4}-\d{2}-\d{2}$/.test(v)) errors.push(`${a.slug}: ${d} não é AAAA-MM-DD (${v})`);
    }
    if (!Array.isArray(a.sections) || a.sections.length === 0) errors.push(`${a.slug}: sem seções`);
  }
  for (const img of Object.values(IMAGES)) {
    if (!existsSync(path.join(ROOT, img.file))) errors.push(`Imagem não encontrada: ${img.file}`);
  }
  return errors;
}

// ---------------------------------------------------------------------------
// Montagem dos documentos
// ---------------------------------------------------------------------------

type ImageRefs = { authorPhoto?: string; logo?: string; defaultOg?: string };

function imageField(assetId: string | undefined, alt: string) {
  return assetId ? { _type: "imageWithAlt", asset: ref(assetId), alt } : undefined;
}

function buildAuthor(images: ImageRefs): Doc {
  return compact({
    _id: AUTHOR_ID,
    _type: "author",
    name: doctor.name,
    crm: doctor.crm,
    jobTitle: doctor.jobTitle,
    credentials: [...doctor.credentials],
    bio: doctor.reviewerBio,
    photo: imageField(images.authorPhoto, IMAGES.authorPhoto.alt),
    alumniOf: doctor.alumniOf,
    graduationYear: doctor.graduationYear,
    sameAs: [clinic.instagramUrl],
  });
}

function buildSiteSettings(images: ImageRefs): Doc {
  return compact({
    _id: SITE_SETTINGS_ID,
    _type: "siteSettings",
    clinicName: clinic.name,
    clinicUrl: clinic.externalSiteUrl,
    whatsapp: clinic.whatsappNumber,
    phone: clinic.phone,
    phoneE164: clinic.phoneE164,
    address: compact({
      street: clinic.address.street,
      district: clinic.address.neighborhood,
      city: clinic.address.city,
      state: clinic.address.state,
      country: clinic.address.country,
    }),
    instagram: clinic.instagram,
    instagramUrl: clinic.instagramUrl,
    mapEmbedUrl: clinic.mapEmbedUrl,
    // Texto do rodapé original (components/layout/Footer.tsx).
    footerTagline: `Fundadora e diretora médica da Relive Med Clinic. ${site.tagline}`,
    disclaimer:
      "O conteúdo deste site possui finalidade informativa e educativa. Não substitui consulta médica, diagnóstico, prescrição ou tratamento individualizado.",
    logo: imageField(images.logo, IMAGES.logo.alt),
    defaultOgImage: imageField(images.defaultOg, IMAGES.defaultOg.alt),
  });
}

function buildAreas(seed: Seed): Doc[] {
  return seed.areas.map((a, i) => ({
    _id: areaId(a.slug),
    _type: "area",
    title: a.title,
    slug: slugField(a.slug),
    h1: a.h1,
    short: a.short,
    paragraphs: a.paragraphs,
    order: i,
    showOnHome: !HOME_HIDDEN_AREAS.has(a.slug),
  }));
}

/** Pilar de cada cluster = pillarSlug mais frequente entre os artigos do cluster. */
function clusterPillars(seed: Seed): Map<number, string | null> {
  const counts = new Map<number, Map<string, number>>();
  for (const a of seed.articles) {
    if (a.cluster == null) continue;
    const m = counts.get(a.cluster) ?? new Map<string, number>();
    if (a.pillarSlug) m.set(a.pillarSlug, (m.get(a.pillarSlug) ?? 0) + 1);
    counts.set(a.cluster, m);
  }
  const result = new Map<number, string | null>();
  for (const [n, m] of [...counts].sort(([x], [y]) => x - y)) {
    const best = [...m].sort((x, y) => y[1] - x[1])[0];
    result.set(n, best ? best[0] : null);
  }
  return result;
}

/** Clusters 1–10 (o 9 não tem artigos no seed, mas fica criado para uso futuro). */
function buildClusters(pillars: Map<number, string | null>): Doc[] {
  const numbers = [...new Set([...Array.from({ length: 10 }, (_, i) => i + 1), ...pillars.keys()])].sort((a, b) => a - b);
  return numbers.map((n) => ({
    _id: clusterId(n),
    _type: "cluster",
    number: n,
    name: `Cluster ${n}`,
  }));
}

function buildArticles(seed: Seed): Doc[] {
  const pillarSlugs = new Set(seed.articles.map((a) => a.pillarSlug).filter(Boolean));
  return seed.articles.map((a, i) => {
    const reviewed = a.medicalReviewStatus === "revisado";
    const seo = compact({ seoTitle: a.seoTitle, metaDescription: a.metaDescription });
    return compact({
      _id: articleId(a.slug),
      _type: "article",
      title: a.title,
      slug: slugField(a.slug),
      excerpt: a.excerpt,
      body: sectionsToPortableText(a.sections),
      faq: (a.faq ?? []).map((f, j) => ({ _type: "faqItem", _key: `faq${j}`, question: f.question, answer: f.answer })),
      references: (a.references ?? []).map((r, j) =>
        compact({ _type: "referenceItem", _key: `ref${j}`, label: r.label, url: r.url }),
      ),
      area: a.areaSlug ? ref(areaId(a.areaSlug)) : undefined,
      areaLinkOverride: a.areaLinkOverride,
      cluster: a.cluster != null ? ref(clusterId(a.cluster)) : undefined,
      isPillar: pillarSlugs.has(a.slug),
      // `pillar` é gravado na fase 2.
      order: i,
      medicalReviewStatus: reviewed ? "revisado" : "pendente",
      medicalReviewDate: a.medicalReviewDate,
      reviewedBy: reviewed ? ref(AUTHOR_ID) : undefined,
      datePublished: a.datePublished,
      dateModified: a.dateModified,
      seo: Object.keys(seo).length ? { _type: "seo", ...seo } : undefined,
      seoIntent: a.seoIntent,
      medicalConditionName: a.medicalConditionName,
    });
  });
}

// ---------------------------------------------------------------------------
// Escrita
// ---------------------------------------------------------------------------

async function uploadImages(client: SanityClient): Promise<ImageRefs> {
  const out: ImageRefs = {};
  for (const [key, img] of Object.entries(IMAGES) as [keyof ImageRefs, (typeof IMAGES)[keyof typeof IMAGES]][]) {
    const buffer = readFileSync(path.join(ROOT, img.file));
    const asset = await client.assets.upload("image", buffer, { filename: path.basename(img.file) });
    out[key] = asset._id;
    console.log(`  imagem ${img.file} → ${asset._id}`);
  }
  return out;
}

async function commitInBatches(client: SanityClient, label: string, docs: Doc[]) {
  for (let i = 0; i < docs.length; i += BATCH_SIZE) {
    const tx = client.transaction();
    for (const doc of docs.slice(i, i + BATCH_SIZE)) tx.createOrReplace(doc);
    await tx.commit({ visibility: "async" });
    console.log(`  ${label}: ${Math.min(i + BATCH_SIZE, docs.length)}/${docs.length}`);
  }
}

async function main() {
  const seed = JSON.parse(readFileSync(path.join(ROOT, "content/seed/content.json"), "utf8")) as Seed;

  const errors = validate(seed);
  if (errors.length) {
    console.error(`✖ ${errors.length} problema(s) no seed:\n - ${errors.join("\n - ")}`);
    process.exit(1);
  }

  const pillars = clusterPillars(seed);
  const placeholderImages: ImageRefs = DRY_RUN
    ? { authorPhoto: "image-dryrun", logo: "image-dryrun", defaultOg: "image-dryrun" }
    : {};

  const areas = buildAreas(seed);
  const clusters = buildClusters(pillars);
  const articles = buildArticles(seed);
  const articlePillarPatches = seed.articles
    .filter((a) => a.pillarSlug)
    .map((a) => ({ id: articleId(a.slug), pillar: articleId(a.pillarSlug as string) }));
  const clusterPillarPatches = [...pillars]
    .filter(([, slug]) => slug)
    .map(([n, slug]) => ({ id: clusterId(n), pillar: articleId(slug as string) }));

  const blocks = articles.reduce((sum, a) => sum + ((a.body as unknown[])?.length ?? 0), 0);
  const counts = {
    artigos: articles.length,
    áreas: areas.length,
    clusters: clusters.length,
    autoras: 1,
    configurações: 1,
    imagens: Object.keys(IMAGES).length,
    "blocos Portable Text": blocks,
    "artigos revisados": articles.filter((a) => a.medicalReviewStatus === "revisado").length,
    "artigos pendentes": articles.filter((a) => a.medicalReviewStatus === "pendente").length,
    "refs artigo→pilar": articlePillarPatches.length,
    "refs cluster→pilar": clusterPillarPatches.length,
  };

  if (DRY_RUN) {
    // Monta também author/siteSettings para validar a forma, sem gravar nada no Sanity.
    const all = [buildAuthor(placeholderImages), buildSiteSettings(placeholderImages), ...areas, ...clusters, ...articles];
    if (OUT_FILE) {
      // Estado final (com as refs de pilar da fase 2 já aplicadas).
      const pillarById = new Map([...articlePillarPatches, ...clusterPillarPatches].map((p) => [p.id, p.pillar]));
      const finalDocs = all.map((d) => (pillarById.has(d._id) ? { ...d, pillar: ref(pillarById.get(d._id)!) } : d));
      writeFileSync(path.resolve(OUT_FILE), finalDocs.map((d) => JSON.stringify(d)).join("\n") + "\n");
      console.log(`  ${finalDocs.length} documentos gravados em ${OUT_FILE}`);
    }
    console.log("✔ Dry-run: seed válido. Nada foi gravado.");
    console.table(counts);
    console.log(
      "Clusters (nº → pilar):",
      Object.fromEntries([...pillars].map(([n, s]) => [n, s ?? "(sem pilar)"])),
    );
    return;
  }

  if (!projectId || !token) {
    console.error(
      "✖ Defina NEXT_PUBLIC_SANITY_PROJECT_ID e SANITY_API_WRITE_TOKEN (ver docs/SANITY.md) ou use --dry-run.",
    );
    process.exit(1);
  }

  const client = createClient({ projectId, dataset, apiVersion, token, useCdn: false, perspective: "raw" });
  console.log(`Importando para ${projectId}/${dataset}…`);

  console.log("1/4 Imagens");
  const images = await uploadImages(client);

  console.log("2/4 Autora, configurações, áreas e clusters");
  await commitInBatches(client, "base", [buildAuthor(images), buildSiteSettings(images), ...areas, ...clusters]);

  console.log("3/4 Artigos");
  await commitInBatches(client, "artigos", articles);

  console.log("4/4 Referências de artigo-pilar");
  const patches = [...articlePillarPatches, ...clusterPillarPatches];
  for (let i = 0; i < patches.length; i += BATCH_SIZE) {
    const tx = client.transaction();
    for (const p of patches.slice(i, i + BATCH_SIZE)) tx.patch(p.id, (patch) => patch.set({ pillar: ref(p.pillar) }));
    await tx.commit({ visibility: "async" });
  }

  console.log("✔ Importação concluída.");
  console.table(counts);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
