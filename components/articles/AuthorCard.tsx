import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { doctor } from "@/lib/site";

/** Assinatura do artigo: retrato real em oval, nome, CRM e formação (sem "especialista"). */
export function AuthorCard({ reviewed }: { reviewed: boolean }) {
  return (
    <section aria-labelledby="autoria" className="grain relative overflow-hidden rounded-sm bg-sand/70 p-6 md:p-8">
      <div className="relative z-[2] flex flex-col gap-6 sm:flex-row sm:items-center">
        <div className="frame-oval relative h-32 w-24 shrink-0 ring-1 ring-gold/40 ring-offset-4 ring-offset-sand">
          <Image
            src={doctor.image}
            alt={`Retrato da ${doctor.name}, médica`}
            width={1280}
            height={1920}
            sizes="96px"
            className="h-full w-full object-cover object-top"
          />
        </div>
        <div className="min-w-0">
          <p className="eyebrow">{reviewed ? "Autoria e revisão médica" : "Autoria"}</p>
          <h2 id="autoria" className="mt-2 font-serif text-2xl md:text-3xl text-foreground">
            {doctor.name}
          </h2>
          <p className="mt-1 text-sm uppercase tracking-[0.16em] text-cocoa">
            {doctor.jobTitle} · {doctor.crm}
          </p>
          <p className="mt-3 text-muted-foreground leading-relaxed">{doctor.reviewerBio}</p>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
            {doctor.credentials.map((c) => (
              <li key={c} className="flex items-center gap-2">
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-gold" />
                {c}
              </li>
            ))}
          </ul>
          <Link href="/sobre" className="group mt-5 inline-flex items-center gap-2 text-sm text-foreground">
            <span className="link-grow">Conheça a trajetória da Dra. Marcela</span>
            <ArrowRight size={14} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
