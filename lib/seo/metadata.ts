/**
 * Builder único de metadados. TODA página usa `buildMetadata` para garantir canonical,
 * Open Graph e Twitter consistentes (sempre no domínio de NEXT_PUBLIC_SITE_URL).
 *
 * O root layout define `title.template = "%s"`: o `title` passado aqui é o título final,
 * exatamente como no site original (ex.: "Tireoide | Dra. Marcela Verbena").
 */
import type { Metadata } from "next";
import { absoluteUrl, site } from "@/lib/site";

export type SeoInput = {
  /** Título final da aba (<title>). */
  title: string;
  description: string;
  /** Caminho canônico, ex.: "/artigos/o-que-e-sarcopenia". */
  path: string;
  /** og:title / og:description, quando diferentes do <title>/description (como no original). */
  ogTitle?: string;
  ogDescription?: string;
  /** Imagem OG 1200×630 (caminho local ou URL absoluta). */
  image?: { url: string; width?: number; height?: number; alt?: string };
  type?: "website" | "article" | "profile";
  publishedTime?: string | null;
  modifiedTime?: string | null;
  section?: string | null;
  noindex?: boolean;
};

export function buildMetadata(input: SeoInput): Metadata {
  const url = absoluteUrl(input.path);
  const image = input.image ?? { url: site.defaultOgImage, width: 1200, height: 630 };
  const images = [
    {
      url: absoluteUrl(image.url),
      width: image.width ?? 1200,
      height: image.height ?? 630,
      alt: image.alt ?? site.name,
    },
  ];
  const ogTitle = input.ogTitle ?? input.title;
  const ogDescription = input.ogDescription ?? input.description;

  return {
    title: input.title,
    description: input.description,
    alternates: { canonical: url },
    robots: input.noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      type: input.type ?? "website",
      url,
      title: ogTitle,
      description: ogDescription,
      siteName: site.name,
      locale: site.locale,
      images,
      ...(input.type === "article"
        ? {
            publishedTime: input.publishedTime ?? undefined,
            modifiedTime: input.modifiedTime ?? undefined,
            section: input.section ?? undefined,
            authors: [absoluteUrl("/sobre")],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      images: images.map((i) => i.url),
    },
  };
}
