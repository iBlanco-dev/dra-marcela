import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { doctor } from "@/lib/site";

/**
 * Assinatura do artigo (v3 — cartão Relive): retrato real em moldura arredondada, rótulo em caixa
 * alta, nome em Playfair, CRM e formação em pílulas contornadas (sem "especialista").
 */
export function AuthorCard({ reviewed }: { reviewed: boolean }) {
  return (
    <section aria-labelledby="autoria" className="rcard p-5 md:p-7">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center md:gap-8">
        <div className="relative aspect-[4/5] w-32 shrink-0 overflow-hidden rounded-2xl bg-linho shadow-[0_18px_40px_-24px_rgb(34_33_30/0.6)] md:w-36">
          <Image
            src={doctor.image}
            alt={`Retrato da ${doctor.name}, médica`}
            width={1280}
            height={1920}
            sizes="144px"
            className="h-full w-full object-cover object-top"
          />
        </div>
        <div className="min-w-0">
          <p className="caps-label">{reviewed ? "Autoria e revisão médica" : "Autoria"}</p>
          <h2 id="autoria" className="mt-3 text-2xl font-bold text-carvao md:text-3xl">
            {doctor.name}
          </h2>
          <p className="mt-1 text-sm font-medium text-cinza">
            {doctor.jobTitle} · {doctor.crm}
          </p>
          <p className="mt-3 leading-relaxed text-cinza">{doctor.reviewerBio}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {doctor.credentials.map((c) => (
              <li key={c} className="pill-outline">
                {c}
              </li>
            ))}
          </ul>
          <Link href="/sobre" className="btn btn-outline mt-6">
            Conheça a trajetória da Dra. Marcela
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
