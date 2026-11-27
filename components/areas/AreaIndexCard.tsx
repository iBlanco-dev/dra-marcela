import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Area } from "@/lib/content";

/** Card da grade de /areas-de-atuacao (areas-de-atuacao-*.js). */
export function AreaIndexCard({ area }: { area: Pick<Area, "slug" | "title" | "short"> }) {
  return (
    <Link href={`/areas/${area.slug}`} className="group bg-background p-8 hover:bg-secondary/40 transition-colors">
      <div className="flex items-start justify-between gap-6">
        <div>
          <h2 className="font-serif text-2xl md:text-3xl text-foreground">{area.title}</h2>
          <p className="mt-3 text-muted-foreground">{area.short}</p>
        </div>
        <ArrowRight
          size={18}
          className="mt-2 shrink-0 text-muted-foreground group-hover:translate-x-1 group-hover:text-foreground transition-all"
        />
      </div>
    </Link>
  );
}
