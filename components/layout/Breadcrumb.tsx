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
      <nav aria-label="Trilha de navegação" className="container-editorial">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">
          {items.map((item, i) => (
            <li key={item.path} className="flex items-center gap-x-2">
              {i === items.length - 1 ? (
                <span aria-current="page" className="text-foreground/80 normal-case tracking-normal text-sm">
                  {item.name}
                </span>
              ) : (
                <>
                  <Link href={item.path} className="hover:text-foreground transition-colors">
                    {item.name}
                  </Link>
                  <span aria-hidden="true" className="text-border">
                    /
                  </span>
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
