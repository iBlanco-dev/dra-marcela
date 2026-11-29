/**
 * Constantes do site. Valores copiados do site original (objeto `b` em PageShell).
 * Quando o Sanity estiver configurado, `siteSettings` pode sobrescrever estes dados,
 * mas estes continuam sendo o fallback.
 */

// Ordem: domínio explícito → domínio de produção que a Vercel injeta → localhost (dev).
// Evita canonical/sitemap apontando para localhost se alguém esquecer a env na Vercel.
const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "") ||
  "http://localhost:3000";

export const SITE_URL = rawSiteUrl.replace(/\/+$/, "");

export const site = {
  name: "Dra. Marcela Verbena",
  shortName: "Marcela Verbena",
  defaultTitle: "Dra. Marcela Verbena | Metabolismo e Longevidade",
  defaultDescription:
    "Dra. Marcela Verbena, médica CRM-SP 121036 e fundadora da Relive Med Clinic em Campinas. Metabolismo, menopausa, composição corporal, sono e longevidade.",
  tagline:
    "Uma medicina para compreender por que o corpo mudou — e construir sua próxima e melhor fase.",
  locale: "pt_BR",
  lang: "pt-BR",
  themeColor: "#f6f3ec",
  googleSiteVerification: "0fQb8xE455fq5jTqPqCnooqJZpCUuTBkCC-jNgiK8VA",
  defaultOgImage: "/og/og-dra-marcela-verbena.png",
} as const;

export const doctor = {
  name: "Dra. Marcela Verbena",
  crm: "CRM-SP 121036",
  jobTitle: "Médica",
  alumniOf: "Universidade Metropolitana de Santos — UNIMES",
  graduationYear: 2005,
  credentials: ["Pós-graduação em Endocrinologia", "Pós-graduação em Nutriendocrinologia Funcional"],
  reviewerBio:
    "Médica com atuação em metabolismo, composição corporal, saúde hormonal, menopausa e longevidade.",
  image: "/images/marcela-portrait.jpg",
} as const;

export const clinic = {
  name: "Relive Med Clinic",
  phone: "(19) 99966-2334",
  phoneE164: "+5519999662334",
  whatsappNumber: "5519999662334",
  address: {
    street: "Rua Sir Alexander Fleming, 686",
    neighborhood: "Nova Campinas",
    city: "Campinas",
    state: "SP",
    country: "BR",
  },
  instagram: "relivemedclinic",
  instagramUrl: "https://instagram.com/relivemedclinic",
  externalSiteUrl: "https://reliveclinic.com.br/",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Rua+Sir+Alexander+Fleming,+686,+Nova+Campinas,+Campinas+SP&output=embed",
} as const;

/** Link do WhatsApp. O original usa `wa.me/<n>` sem texto na maioria dos lugares. */
export function whatsappUrl(text?: string) {
  const base = `https://wa.me/${clinic.whatsappNumber}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function absoluteUrl(path = "/") {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export const mainNav = [
  { href: "/", label: "Início" },
  { href: "/sobre", label: "Sobre" },
  { href: "/abordagem", label: "Abordagem" },
  { href: "/responsividade-biologica", label: "Responsividade Biológica™" },
  { href: "/areas-de-atuacao", label: "Áreas" },
  { href: "/artigos", label: "Artigos" },
  { href: "/relive-med-clinic", label: "Relive" },
] as const;
