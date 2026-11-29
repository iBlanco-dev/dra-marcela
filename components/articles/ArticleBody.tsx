import Image from "next/image";
import Link from "next/link";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import type { TypedObject } from "@portabletext/types";
import { blockText, isH2, isQuickAnswer, sectionAnchors } from "./reading";

/**
 * Corpo do artigo em Portable Text.
 *
 * O original (artigos._slug-*.js) renderiza cada seção como
 *   <div class="space-y-4"><h2 …>{heading}</h2><p …>{parágrafo}</p>…</div>
 * Aqui os blocos são agrupados por `h2` para produzir exatamente o mesmo DOM.
 * Blocos antes do primeiro h2 (conteúdo futuro) formam um grupo sem título.
 *
 * Também suporta h3, listas, links, strong/em e imagens do Sanity para conteúdo novo.
 *
 * Redesign v3 (Relive): cada h2 ganha um `id` (âncora do sumário — ver reading.ts), a seção
 * "Resposta rápida" vira uma caixa preenchida linho e os h2 (Playfair) recebem um índice em caixa
 * alta via contador CSS (sem texto extra no HTML). Leitura: Jost 400, 18px, 68ch, entrelinha 1.8.
 * CSS no bloco "Agente Conteúdo v3" de app/v2.css.
 */

type Block = TypedObject & { style?: string };

const components: PortableTextComponents = {
  block: {
    h2: ({ children }) => <h2 className="article-h2">{children}</h2>,
    h3: ({ children }) => <h3 className="pt-2 text-[1.3rem] leading-tight text-carvao md:text-[1.5rem]">{children}</h3>,
    h4: ({ children }) => <h4 className="text-lg leading-tight text-carvao md:text-xl">{children}</h4>,
    normal: ({ children }) => <p className="article-p">{children}</p>,
    blockquote: ({ children }) => (
      <blockquote className="max-w-[68ch] border-l border-carvao/40 py-2 pl-7 font-accent text-2xl leading-snug text-carvao md:text-[1.75rem]">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="article-list list-disc space-y-2 pl-6 marker:text-taupe">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="article-list list-decimal space-y-2 pl-6 marker:text-cinza">{children}</ol>
    ),
  },
  listItem: ({ children }) => <li>{children}</li>,
  marks: {
    strong: ({ children }) => <strong className="font-semibold text-carvao">{children}</strong>,
    em: ({ children }) => <em>{children}</em>,
    link: ({ value, children }) => {
      const href: string = (value as { href?: string } | undefined)?.href ?? "#";
      if (href.startsWith("/") || href.startsWith("#")) {
        return (
          <Link href={href} className="article-link">
            {children}
          </Link>
        );
      }
      return (
        <a href={href} target="_blank" rel="noreferrer" className="article-link">
          {children}
        </a>
      );
    },
  },
  types: {
    image: ({ value }) => <SanityImage value={value as SanityImageValue} />,
  },
};

type SanityImageValue = TypedObject & {
  alt?: string;
  caption?: string;
  asset?: {
    _ref?: string;
    url?: string;
    metadata?: { dimensions?: { width: number; height: number } };
  };
};

/**
 * Resolve a URL do CDN do Sanity a partir do asset (dereferenciado via GROQ `asset->`
 * ou só a `_ref` "image-<id>-<w>x<h>-<ext>").
 */
function resolveSanityImage(value: SanityImageValue): { src: string; width: number; height: number } | null {
  const asset = value.asset;
  if (!asset) return null;
  const dims = asset.metadata?.dimensions;
  if (asset.url && dims) return { src: asset.url, width: dims.width, height: dims.height };
  const ref = asset._ref;
  const m = ref?.match(/^image-([a-zA-Z0-9]+)-(\d+)x(\d+)-([a-z0-9]+)$/);
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  if (!m || !projectId) return null;
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
  const [, id, w, h, ext] = m;
  return {
    src: `https://cdn.sanity.io/images/${projectId}/${dataset}/${id}-${w}x${h}.${ext}`,
    width: Number(w),
    height: Number(h),
  };
}

function SanityImage({ value }: { value: SanityImageValue }) {
  const img = resolveSanityImage(value);
  if (!img) return null;
  return (
    <figure>
      <Image
        src={img.src}
        width={img.width}
        height={img.height}
        alt={value.alt ?? ""}
        sizes="(min-width: 1024px) 66vw, 100vw"
        className="h-auto w-full rounded-2xl"
      />
      {value.caption && <figcaption className="mt-2 text-sm text-muted-foreground">{value.caption}</figcaption>}
    </figure>
  );
}

function groupByH2(blocks: Block[]): Block[][] {
  const groups: Block[][] = [];
  for (const b of blocks) {
    if (isH2(b) || groups.length === 0) groups.push([b]);
    else groups[groups.length - 1].push(b);
  }
  return groups;
}

/** Mesmos componentes, mas o h2 recebe a âncora da seção. */
function withAnchor(id: string, quick: boolean): PortableTextComponents {
  return {
    ...components,
    block: {
      ...(components.block as object),
      h2: ({ children }) =>
        quick ? (
          <h2 id={id} className="quick-answer__title scroll-mt-32">
            {children}
          </h2>
        ) : (
          <h2 id={id} className="article-h2 scroll-mt-32">
            {children}
          </h2>
        ),
    },
  };
}

export function ArticleBody({ value }: { value: TypedObject[] }) {
  const blocks = (value ?? []) as Block[];
  const groups = groupByH2(blocks);
  const anchors = sectionAnchors(blocks);

  // Metadados de cada grupo calculados antes do JSX (âncora, destaque).
  const sections: { group: Block[]; anchorId: string | null; cls: string; quick: boolean }[] = [];
  let h2Index = 0;
  for (const group of groups) {
    const head = group[0];
    const anchor = isH2(head) ? anchors[h2Index++] : null;
    const quick = Boolean(anchor && isQuickAnswer(blockText(head)));
    const cls = quick ? "quick-answer space-y-4" : `article-section space-y-5${anchor ? " is-numbered" : ""}`;
    sections.push({ group, anchorId: anchor?.id ?? null, cls, quick });
  }

  return (
    <div className="article-body space-y-14">
      {sections.map(({ group, anchorId, cls, quick }, i) => (
        <div key={group[0]._key ?? i} className={cls}>
          <PortableText value={group} components={anchorId ? withAnchor(anchorId, quick) : components} />
        </div>
      ))}
    </div>
  );
}
