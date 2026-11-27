import Link from "next/link";
import type { Area } from "@/lib/content";

/** "Outras áreas": todas as áreas (inclusive as ocultas na home) exceto a atual, na ordem original. */
export function OtherAreas({ areas, currentSlug }: { areas: Pick<Area, "slug" | "title">[]; currentSlug: string }) {
  return (
    <section className="container-editorial mt-24">
      <p className="eyebrow">Outras áreas</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {areas
          .filter((a) => a.slug !== currentSlug)
          .map((a) => (
            <Link
              key={a.slug}
              href={`/areas/${a.slug}`}
              className="rounded-full border border-border px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:border-foreground"
            >
              {a.title}
            </Link>
          ))}
      </div>
    </section>
  );
}
