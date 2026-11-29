import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, type Crumb } from "@/lib/seo/jsonld";

/**
 * Trilha de navegação v3 (Relive): linha discreta em caixa alta espaçada, separada por fios curtos,
 * + JSON-LD BreadcrumbList.
 * Quando vem logo antes de um hero escuro (`.page-hero--dark` ou qualquer elemento com
 * `data-hero="dark"`), o CSS (`.crumbs:has(+ …)` em app/v2.css) pinta a faixa de carvão para que
 * header + trilha + hero formem um bloco escuro contínuo.
 */
export function Breadcrumb({ items, withJsonLd = true }: { items: Crumb[]; withJsonLd?: boolean }) {
  return (
    <div className="crumbs pt-6 md:pt-8">
      <nav aria-label="Trilha de navegação" className="container-editorial intro-fade">
        <ol className="crumbs__list flex max-w-full flex-wrap items-center gap-x-3 gap-y-1 text-[0.66rem] font-medium uppercase tracking-[0.22em]">
          {items.map((item, i) => (
            <li key={item.path} className="flex min-w-0 items-center gap-x-3">
              {i === items.length - 1 ? (
                <span aria-current="page" className="crumbs__current block max-w-[28ch] truncate sm:max-w-[56ch]">
                  {item.name}
                </span>
              ) : (
                <>
                  <Link href={item.path} className="crumbs__link transition-colors">
                    {item.name}
                  </Link>
                  <span aria-hidden="true" className="crumbs__sep h-px w-5 shrink-0" />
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
