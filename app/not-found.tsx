import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/lib/site";

/**
 * 404 global.
 *
 * Fica na raiz de `app/` para cobrir tanto URLs inexistentes quanto `notFound()` chamado em
 * `/areas/[slug]` e `/artigos/[slug]`. Como o root layout não tem Header/Footer (eles vivem em
 * `app/(site)/layout.tsx`), este arquivo replica a casca do site por conta própria.
 * Next injeta `<meta name="robots" content="noindex">` e status 404; declaramos também aqui.
 *
 * Redesign: a curva de resposta "se perde" num laço e reencontra o caminho de volta ao equilíbrio.
 */

export const metadata: Metadata = {
  title: site.defaultTitle,
  description:
    "Site oficial da Dra. Marcela Verbena, médica CRM-SP 121036 e fundadora da Relive Med Clinic, em Campinas. Metabolismo, menopausa, composição corporal e longevidade.",
  robots: { index: false, follow: true },
};

const links = [
  { to: "/artigos", label: "Artigos", hint: "Biblioteca da Responsividade Biológica™" },
  { to: "/areas-de-atuacao", label: "Áreas de atuação", hint: "Metabolismo, menopausa, sono, longevidade" },
  { to: "/responsividade-biologica", label: "Responsividade Biológica™", hint: "O conceito autoral" },
  { to: "/sobre", label: "Sobre Marcela", hint: "Trajetória e visão clínica" },
  { to: "/relive-med-clinic", label: "Relive Med Clinic", hint: "Onde a Dra. Marcela atende" },
  { to: "/agendar", label: "Agendar consulta", hint: "Atendimento presencial em Campinas" },
] as const;

/** Curva que desce, se enrola em dois laços (o "desvio") e volta à linha de base. */
function LostCurve() {
  return (
    <svg viewBox="0 0 1200 300" className="draw-now h-auto w-full" aria-hidden="true" fill="none">
      <line x1="0" y1="120" x2="1200" y2="120" stroke="var(--gold)" strokeOpacity="0.25" strokeDasharray="2 8" />
      <path
        className="draw-path"
        style={{ ["--len" as string]: 2600 }}
        d="M0 120 C 140 120, 200 122, 260 160 S 360 250, 420 230 C 470 215, 540 150, 500 115 C 460 80, 410 130, 450 165 C 500 210, 600 200, 650 150 C 690 110, 700 60, 665 55 C 630 50, 630 100, 680 110 C 760 125, 820 70, 900 85 S 1080 122, 1200 118"
        stroke="var(--gold)"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="476" cy="140" r="4" fill="var(--gold)" className="pulse-dot" />
      <circle cx="1200" cy="118" r="3.5" fill="var(--gold)" />
      <g className="fill-muted-foreground text-[13px] uppercase tracking-[0.2em]" style={{ fontFamily: "var(--font-sans)" }}>
        <text x="410" y="285">Desvio</text>
        <text x="960" y="70">De volta ao caminho</text>
      </g>
    </svg>
  );
}

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo" tabIndex={-1} className="flex-1 outline-none">
        <section className="relative isolate overflow-hidden">
          <span
            aria-hidden="true"
            className="numeral-outline intro-fade pointer-events-none absolute -top-6 right-0 z-0 select-none font-serif text-[9rem] leading-none md:-top-10 md:text-[18rem]"
            style={{ ["--d" as string]: "200ms" }}
          >
            404
          </span>
          <div className="container-editorial relative z-[2] pt-20 md:pt-28">
            <p className="eyebrow flex items-center gap-3 intro-fade">
              <span aria-hidden="true" className="h-px w-8 bg-gold/60" />
              Erro 404
            </p>
            <h1 className="mt-6 font-serif text-4xl md:text-6xl leading-[1.05] max-w-3xl text-balance">
              <span className="intro-line">
                <span style={{ ["--d" as string]: "60ms" }}>Esta página não foi encontrada.</span>
              </span>
            </h1>
            <p
              className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed intro-fade"
              style={{ ["--d" as string]: "180ms" }}
            >
              O endereço acessado não existe, foi removido ou mudou de lugar. Abaixo estão os caminhos principais do site — ou
              você pode buscar diretamente na biblioteca de artigos.
            </p>
          </div>
          <div className="relative z-[1] mt-10 md:mt-6">
            <LostCurve />
          </div>
          <p className="container-editorial relative z-[2] -mt-2 font-serif text-xl italic text-muted-foreground md:text-2xl">
            Todo percurso admite desvios. Daqui, há bons caminhos de volta.
          </p>
        </section>

        <section aria-label="Caminhos principais do site" className="container-editorial mt-16 pb-8">
          <ol data-stagger className="grid border-t border-border md:grid-cols-2 md:gap-x-12">
            {links.map((l, i) => (
              <li key={l.to} style={{ ["--i" as string]: i }} className="border-b border-border">
                <Link href={l.to} className="group flex items-start gap-5 py-6">
                  <span aria-hidden="true" className="pt-2 text-[0.7rem] tabular-nums tracking-[0.2em] text-gold">
                    {String(i + 1).padStart(2, "0")} —
                  </span>
                  <span className="flex-1">
                    <span className="link-grow font-serif text-2xl text-foreground">{l.label}</span>
                    <span className="mt-2 block text-sm text-muted-foreground">{l.hint}</span>
                  </span>
                  <ArrowRight
                    size={18}
                    aria-hidden="true"
                    className="mt-2 shrink-0 text-muted-foreground transition-transform duration-500 group-hover:translate-x-1 group-hover:text-foreground"
                  />
                </Link>
              </li>
            ))}
          </ol>
          <div className="mt-14 flex flex-wrap gap-4">
            <ButtonLink href="/" variant="outline" arrow={false}>
              Voltar ao início
            </ButtonLink>
            <ButtonLink href="/artigos" variant="primary">
              Buscar nos artigos
            </ButtonLink>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
