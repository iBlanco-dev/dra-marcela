import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";

/** Réplica do `notFoundComponent` da rota /areas/$slug do original (areas._slug-DObo-_UO.js). */
export default function AreaNotFound() {
  return (
    <>
      <PageHero title="Área não encontrada" lead="Confira as áreas disponíveis." />
      <div className="container-editorial">
        <Link href="/areas-de-atuacao" className="text-foreground gold-underline">
          Ver todas as áreas
        </Link>
      </div>
    </>
  );
}
