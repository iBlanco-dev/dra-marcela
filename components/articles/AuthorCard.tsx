import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { doctor } from "@/lib/site";

/** Assinatura do artigo: retrato real em oval, nome, CRM e formação (sem "especialista"). */
export function AuthorCard({ reviewed }: { reviewed: boolean }) {
  return (
    <section aria-labelledby="autoria" className="card-soft relative isolate overflow-hidden p-6 md:p-8">
      <div aria-hidden="true" className="orb orb-sage -right-20 -top-24 -z-10 size-64 opacity-40" />
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
        <div className="relative h-36 w-28 shrink-0 overflow-hidden rounded-[50%] bg-sage-soft">
          <Image
            src={doctor.image}
            alt={`Retrato da ${doctor.name}, médica`}
            width={1280}
            height={1920}
            sizes="112px"
            className="h-full w-full object-cover object-top"
          />
        </div>
        <div className="min-w-0">
          <p className="tag">{reviewed ? "Autoria e revisão médica" : "Autoria"}</p>
          <h2 id="autoria" className="mt-3 text-2xl text-forest md:text-3xl">
            {doctor.name}
          </h2>
          <p className="mt-1 text-sm font-medium text-forest/70">
            {doctor.jobTitle} · {doctor.crm}
          </p>
          <p className="mt-3 leading-relaxed text-muted-foreground">{doctor.reviewerBio}</p>
          <ul className="mt-4 flex flex-wrap gap-2 text-sm">
            {doctor.credentials.map((c) => (
              <li key={c} className="rounded-full bg-mist px-3 py-1.5 text-forest/80">
                {c}
              </li>
            ))}
          </ul>
          <Link href="/sobre" className="group mt-6 inline-flex items-center gap-3 text-sm font-medium text-forest">
            Conheça a trajetória da Dra. Marcela
            <span aria-hidden="true" className="arrow-dot size-9!">
              <ArrowUpRight size={15} />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
