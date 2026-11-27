import Link from "next/link";
import type { Area } from "@/lib/content";

/** Parágrafos da área + aside "Próximo passo" (areas._slug-*.js). */
export function AreaBody({ area }: { area: Pick<Area, "paragraphs"> }) {
  return (
    <section className="container-editorial grid lg:grid-cols-12 gap-12">
      <div className="lg:col-span-8 space-y-6 text-lg text-muted-foreground leading-relaxed">
        {area.paragraphs.map((p, i) => (
          <p key={i} className={i === 0 ? "text-foreground" : ""}>
            {p}
          </p>
        ))}
      </div>
      <aside className="lg:col-span-4">
        <div className="rounded-sm border border-border p-6 bg-secondary/40">
          <p className="eyebrow">Próximo passo</p>
          <p className="mt-3 font-serif text-2xl text-foreground">Uma avaliação individualizada.</p>
          <Link
            href="/agendar"
            className="mt-6 inline-flex rounded-full bg-graphite px-5 py-3 text-xs uppercase tracking-widest text-primary-foreground"
          >
            Agendar consulta
          </Link>
        </div>
      </aside>
    </section>
  );
}
