import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Badge, PageTitle } from "@/components/painel/ui";
import { requireUser } from "@/lib/painel/auth";
import { listAreas } from "@/lib/painel/areas";

export const metadata: Metadata = { title: "Áreas" };

export default async function AreasPage() {
  await requireUser();
  const areas = await listAreas();
  return (
    <>
      <PageTitle title="Áreas de atuação" description="Textos das páginas de área (/areas/…), na ordem em que aparecem no site." />
      <ul className="overflow-hidden rounded-[1.5rem] bg-paper ring-1 ring-forest/[0.07]">
        {areas.map((a, i) => (
          <li key={a.id} className="border-b border-forest/[0.06] last:border-0">
            <Link href={`/painel/areas/${a.id}`} className="group flex items-center gap-4 px-5 py-4 hover:bg-mist/60 md:px-6">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-mist text-xs tabular-nums text-forest/60">{i + 1}</span>
              <span className="min-w-0 flex-1">
                <span className="block font-medium text-forest">{a.title}</span>
                <span className="mt-0.5 block truncate text-sm text-forest/55">{a.short}</span>
              </span>
              <span className="hidden gap-1.5 sm:flex">
                <Badge>{a.articles} {a.articles === 1 ? "post" : "posts"}</Badge>
                {!a.showOnHome && <Badge tone="draft">Fora da home</Badge>}
              </span>
              <ChevronRight size={16} aria-hidden="true" className="shrink-0 text-forest/30" />
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
