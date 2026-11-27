import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";

/** Réplica do `notFoundComponent` da rota /artigos/$slug do original (artigos._slug-CUQv-Qrt.js). */
export default function ArticleNotFound() {
  return (
    <>
      <PageHero title="Artigo não encontrado" lead="Confira os artigos disponíveis." />
      <div className="container-editorial">
        <Link href="/artigos" className="text-foreground gold-underline">
          Ver todos os artigos
        </Link>
      </div>
    </>
  );
}
