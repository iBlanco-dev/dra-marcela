import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, type Crumb } from "@/lib/seo/jsonld";

/**
 * Trilha de navegação v2 (pílula discreta) + JSON-LD BreadcrumbList.
 * Mantém o wrapper `<div>` com respiro superior usado por todas as páginas.
 */
export function Breadcrumb({ items, withJsonLd = true }: { items: Crumb[]; withJsonLd?: boolean }) {
  return (
    <div className="crumbs-root pt-6 md:pt-8">
      <nav aria-label="Trilha de navegação" className="container-editorial intro-fade">
        <ol className="inline-flex max-w-full flex-wrap items-center gap-x-1.5 gap-y-1 rounded-full bg-moss/[0.06] px-2 py-1.5 text-[0.8rem] text-muted-foreground">
          {items.map((item, i) => (
            <li key={item.path} className="flex min-w-0 items-center gap-x-1.5">
              {i === items.length - 1 ? (
                <span
                  aria-current="page"
                  className="block max-w-[26ch] truncate rounded-full bg-paper px-3 py-2 font-medium text-forest shadow-[0_1px_0_oklch(21%_0.014_75/0.05)] sm:max-w-[48ch]"
                >
                  {item.name}
                </span>
              ) : (
                <>
                  <Link href={item.path} className="inline-block rounded-full px-2.5 py-2 transition-colors hover:bg-moss/10 hover:text-forest">
                    {item.name}
                  </Link>
                  <ChevronRight size={13} aria-hidden="true" className="shrink-0 text-clay" />
                </>
              )}
            </li>
          ))}
        </ol>
      </nav>
      {withJsonLd && <JsonLd data={breadcrumbJsonLd(items)} />}
    </div>
  );
}

/** Atalho igual ao `Cl` original: Início › página. */
export function simpleCrumbs(name: string, path: string): Crumb[] {
  return [
    { name: "Início", path: "/" },
    { name, path },
  ];
}
