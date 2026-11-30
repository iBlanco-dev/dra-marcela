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
 * v2: painel verde-floresta com um "4 ◯ 4" gigante — o zero é um anel que gira e não fecha
 * (o desvio), e um ponto terracota que encontra o caminho de volta.
 */

export const metadata: Metadata = {
  title: site.defaultTitle,
  description:
    "Site oficial da Dra. Marcela Verbena, médica CRM-SP 121036 e fundadora da Relive Med Clinic, em Campinas. Metabolismo, menopausa, composição corporal e longevidade.",
  robots: { index: false, follow: true },
};

const links = [
  { to: "/artigos", label: "Artigos", hint: "Biblioteca da Responsividade Biológica™", tone: "card-moss", span: "md:col-span-3 lg:col-span-2" },
  { to: "/areas-de-atuacao", label: "Áreas de atuação", hint: "Metabolismo, menopausa, sono, longevidade", tone: "card-sage", span: "md:col-span-3 lg:col-span-2" },
  { to: "/responsividade-biologica", label: "Responsividade Biológica™", hint: "O conceito autoral", tone: "card-soft", span: "md:col-span-6 lg:col-span-2" },
  { to: "/sobre", label: "Sobre Marcela", hint: "Trajetória e visão clínica", tone: "card-blush", span: "md:col-span-2" },
  { to: "/relive-med-clinic", label: "Relive Med Clinic", hint: "Onde a Dra. Marcela atende", tone: "card-soft", span: "md:col-span-2" },
  { to: "/agendar", label: "Agendar consulta", hint: "Atendimento presencial em Campinas", tone: "card-clay", span: "md:col-span-2" },
] as const;

const darkTones = new Set<string>(["card-moss"]);

/** "4 ◯ 4": o zero é um anel aberto que gira devagar; decorativo. */
function LostRing() {
  return (
    <div aria-hidden="true" className="nf-digits select-none font-display text-cream">
      <span>4</span>
      <span className="nf-zero relative inline-block">
        <span className="ring nf-ring absolute inset-0" style={{ ["--p" as string]: 78, ["--w" as string]: "clamp(10px, 1.6vw, 22px)" }} />
        <span className="ring nf-ring-inner absolute inset-[22%]" style={{ ["--p" as string]: 35, ["--w" as string]: "2px" }} />
        <span className="glass-dark absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full px-3 py-1.5 font-sans text-[0.7rem] font-medium tracking-normal md:text-xs">
          Desvio
        </span>
      </span>
      <span>4</span>
    </div>
  );
}

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo" tabIndex={-1} className="relative flex-1 outline-none">
        <section>
          <div data-hero-top="" className="panel-bleed bleed-full section-dark relative isolate">
            <div aria-hidden="true" className="orb orb-clay -right-32 -top-32 h-[34rem] w-[34rem] opacity-45" />
            <div aria-hidden="true" className="orb orb-sage -bottom-48 -left-40 h-[30rem] w-[30rem] opacity-25" />

            <div className="container-editorial relative z-[2] grid gap-14 py-16 md:py-24 lg:grid-cols-12 lg:items-center lg:py-28">
              <div className="lg:col-span-6">
                <p className="tag tag-dark tag-dot intro-fade">Erro 404</p>
                <h1 className="display-xl mt-7 max-w-[14ch] text-balance text-cream">
                  <span className="intro-line">
                    <span style={{ ["--d" as string]: "60ms" }}>Esta página não foi encontrada.</span>
                  </span>
                </h1>
                <p className="lead mt-7 max-w-xl text-pretty text-cream/70 intro-fade" style={{ ["--d" as string]: "180ms" }}>
                  O endereço acessado não existe, foi removido ou mudou de lugar. Abaixo estão os caminhos principais do site
                  — ou você pode buscar diretamente na biblioteca de artigos.
                </p>
                <div className="mt-10 flex flex-wrap gap-3 intro-fade" style={{ ["--d" as string]: "280ms" }}>
                  <ButtonLink href="/artigos" variant="clay">
                    Buscar nos artigos
                  </ButtonLink>
                  <ButtonLink href="/" variant="ghost-light" arrow={false}>
                    Voltar ao início
                  </ButtonLink>
                </div>
              </div>
              <div className="intro-fade lg:col-span-6" style={{ ["--d" as string]: "200ms" }}>
                <LostRing />
                <p className="mt-6 max-w-md font-accent text-2xl italic leading-snug text-cream/80 md:text-3xl lg:ml-auto lg:text-right">
                  Todo percurso admite desvios. Daqui, há bons caminhos de volta.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section aria-label="Caminhos principais do site" className="container-editorial mt-6 pb-8">
          <ol data-stagger className="bento">
            {links.map((l, i) => {
              const onDark = darkTones.has(l.tone);
              return (
                <li key={l.to} style={{ ["--i" as string]: i }} className={l.span}>
                  <Link
                    href={l.to}
                    className={`${l.tone} lift group flex h-full min-h-[11rem] flex-col justify-between gap-8 p-7 md:p-8`}
                  >
                    <span className="flex items-start justify-between gap-4">
                      <span
                        aria-hidden="true"
                        className={`tag ${onDark ? "tag-dark" : ""} tabular-nums`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span aria-hidden="true" className={`arrow-dot ${onDark ? "!bg-cream !text-forest group-hover:!bg-clay group-hover:!text-cream" : ""}`}>
                        <ArrowRight size={18} />
                      </span>
                    </span>
                    <span>
                      <span className={`block font-display text-[1.75rem] font-medium leading-[1.05] tracking-[-0.04em] ${onDark ? "text-cream" : "text-forest"}`}>
                        {l.label}
                      </span>
                      <span className={`mt-2 block text-sm ${onDark ? "text-cream/75" : "text-muted-foreground"}`}>{l.hint}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
