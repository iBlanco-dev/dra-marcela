import { createImageUrlBuilder, type SanityImageSource } from "@sanity/image-url";
import { dataset, projectId } from "./env";

/**
 * URLs de imagem do Sanity CDN. O Sanity guarda o arquivo original e o CDN converte na hora:
 * `auto=format` entrega AVIF/WebP aos navegadores que aceitam (todos os modernos) e
 * cai para o formato original só em navegadores antigos.
 *
 * Uso: urlFor(image).width(1200).height(630).fit("crop").url()
 * Com next/image o domínio cdn.sanity.io já está liberado em next.config.ts.
 */
const builder = createImageUrlBuilder({ projectId: projectId || "unconfigured", dataset });

export function urlFor(source: SanityImageSource) {
  return builder.image(source).auto("format");
}

export type { SanityImageSource };
