import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, type Crumb } from "@/lib/seo/jsonld";

/**
 * Réplica do componente `Sl` original (trilha de navegação) + JSON-LD BreadcrumbList.
 * O wrapper `<div className="pt-8">` faz parte do markup original de cada página.
 */
export function Breadcrumb({ items, withJsonLd = true }: { items: Crumb[]; withJsonLd?: boolean }) {
  return (
    <div className="pt-8">
      <nav aria-label="Trilha de navegação" className="container-editorial intro-fade">
        <ol className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.68rem] uppercase tracking-[0.2em] text-muted-foreground">
          {items.map((item, i) => (
            <li key={item.path} className="flex items-center gap-x-3">
              {i === items.length - 1 ? (
                <span
                  aria-current="page"
                  className="max-w-[28ch] truncate text-foreground/80 normal-case tracking-normal text-sm sm:max-w-none"
                >
                  {item.name}
                </span>
              ) : (
                <>
                  <Link href={item.path} className="link-grow transition-colors hover:text-foreground">
                    {item.name}
                  </Link>
                  <span aria-hidden="true" className="h-px w-4 bg-gold/60" />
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
