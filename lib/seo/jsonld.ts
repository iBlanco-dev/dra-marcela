/**
 * Builders de JSON-LD (schema.org). Replicam a estrutura do site original
 * (ver migration/source/html/*.html) e acrescentam melhorias (MedicalClinic completo,
 * FAQPage, Person com sameAs, BreadcrumbList em todas as páginas internas).
 *
 * Cada página monta um `@graph` com `graph(...nodes)`.
 */
import { SITE_URL, absoluteUrl, clinic, doctor, site } from "@/lib/site";

export const ids = {
  website: `${SITE_URL}/#website`,
  doctor: `${SITE_URL}/#dra-marcela-verbena`,
  clinic: `${SITE_URL}/#relive-med-clinic`,
};

export type Crumb = { name: string; path: string };
type Node = Record<string, unknown>;

export function graph(...nodes: (Node | null | undefined | false)[]) {
  return { "@context": "https://schema.org", "@graph": nodes.filter(Boolean) };
}

export function websiteNode(): Node {
  return {
    "@type": "WebSite",
    "@id": ids.website,
    name: site.name,
    url: `${SITE_URL}/`,
    inLanguage: site.lang,
    publisher: { "@id": ids.doctor },
  };
}

export function physicianNode(): Node {
  return {
    "@type": "Physician",
    "@id": ids.doctor,
    name: doctor.name,
    identifier: doctor.crm,
    jobTitle: doctor.jobTitle,
    url: `${SITE_URL}/`,
    image: absoluteUrl(doctor.image),
    alumniOf: { "@type": "CollegeOrUniversity", name: doctor.alumniOf },
    hasCredential: doctor.credentials.map((name) => ({
      "@type": "EducationalOccupationalCredential",
      name,
      credentialCategory: "postgraduate certificate",
    })),
    worksFor: { "@id": ids.clinic },
    sameAs: [clinic.instagramUrl],
  };
}

export function clinicNode(): Node {
  return {
    "@type": "MedicalClinic",
    "@id": ids.clinic,
    name: clinic.name,
    url: clinic.externalSiteUrl,
    telephone: clinic.phoneE164,
    image: absoluteUrl("/images/relive-logo.jpg"),
    address: {
      "@type": "PostalAddress",
      streetAddress: clinic.address.street,
      addressLocality: clinic.address.city,
      addressRegion: clinic.address.state,
      addressCountry: clinic.address.country,
      // TODO(cliente): acrescentar postalCode e geo quando confirmados.
    },
    sameAs: [clinic.instagramUrl],
  };
}

export function reviewerPerson(): Node {
  return { "@type": "Person", name: doctor.name, honorificSuffix: doctor.crm };
}

export function webPageNode(opts: {
  path: string;
  name: string;
  description?: string;
  type?: "WebPage" | "AboutPage" | "ProfilePage" | "ContactPage" | "CollectionPage" | "MedicalWebPage";
  extra?: Node;
}): Node {
  return {
    "@type": opts.type ?? "WebPage",
    url: absoluteUrl(opts.path),
    name: opts.name,
    ...(opts.description ? { description: opts.description } : {}),
    isPartOf: { "@id": ids.website },
    inLanguage: site.lang,
    ...opts.extra,
  };
}

export function breadcrumbNode(items: Crumb[]): Node {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

/** Usado pelo componente <Breadcrumb/> (script separado, sem @graph). */
export function breadcrumbJsonLd(items: Crumb[]) {
  return { "@context": "https://schema.org", ...breadcrumbNode(items) };
}

export function itemListNode(items: { name: string; path: string }[]): Node {
  return {
    "@type": "ItemList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      url: absoluteUrl(it.path),
    })),
  };
}

export function articleNodes(a: {
  path: string;
  title: string;
  description: string;
  datePublished?: string | null;
  dateModified?: string | null;
  reviewed: boolean;
  reviewDate?: string | null;
  conditionName?: string | null;
  image?: string;
  section?: string | null;
}): Node[] {
  const url = absoluteUrl(a.path);
  const medicalPage: Node = {
    "@type": "MedicalWebPage",
    "@id": `${url}#webpage`,
    url,
    name: a.title,
    description: a.description,
    isPartOf: { "@id": ids.website },
    inLanguage: site.lang,
    about: a.conditionName
      ? { "@type": "MedicalCondition", name: a.conditionName }
      : { "@id": ids.doctor },
    ...(a.reviewed && a.reviewDate ? { lastReviewed: a.reviewDate, reviewedBy: reviewerPerson() } : {}),
  };
  const article: Node = {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: a.title,
    description: a.description,
    author: { "@id": ids.doctor },
    publisher: { "@id": ids.doctor },
    mainEntityOfPage: { "@id": `${url}#webpage` },
    url,
    inLanguage: site.lang,
    image: absoluteUrl(a.image ?? site.defaultOgImage),
    ...(a.datePublished ? { datePublished: a.datePublished } : {}),
    ...(a.dateModified ? { dateModified: a.dateModified } : {}),
    ...(a.section ? { articleSection: a.section } : {}),
    ...(a.conditionName ? { about: { "@type": "MedicalCondition", name: a.conditionName } } : {}),
    ...(a.reviewed ? { reviewedBy: reviewerPerson() } : {}),
  };
  return [medicalPage, article];
}

export function faqNode(faq: { question: string; answer: string }[]): Node | null {
  if (!faq?.length) return null;
  return {
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}
