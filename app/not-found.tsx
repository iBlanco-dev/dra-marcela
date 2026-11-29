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
 * v3 (família Relive): hero carvão com vinheta + grão, "404" gigante em Playfair (romano + itálico)
 * como marca d'água, título centralizado e, abaixo, os caminhos principais em cards creme de contorno fino.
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

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo" tabIndex={-1} className="flex-1 outline-none">
        <section
          data-hero="dark"
          className="dark-vignette grain grain-dark relative isolate overflow-hidden bg-carvao text-creme"
        >
          {/* "404" gigante como marca d'água (decorativo). */}
          <div aria-hidden="true" className="nf-digits pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none">
            40<em>4</em>
          </div>

          <div className="container-editorial relative z-[2] flex min-h-[min(74svh,46rem)] flex-col items-center justify-center py-20 text-center md:py-28">
            <p className="eyebrow eyebrow--both intro-fade text-taupe-claro">Erro 404</p>
            <h1 className="display-xl mt-8 max-w-[16ch] text-balance text-creme">
              <span className="intro-line">
                <span style={{ ["--d" as string]: "60ms" }}>Esta página não foi encontrada.</span>
              </span>
            </h1>
            <p
              className="lead mx-auto mt-8 max-w-xl text-pretty text-creme/75 intro-fade"
              style={{ ["--d" as string]: "180ms" }}
            >
              O endereço acessado não existe, foi removido ou mudou de lugar. Abaixo estão os caminhos principais do site
              — ou você pode buscar diretamente na biblioteca de artigos.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-3 intro-fade" style={{ ["--d" as string]: "280ms" }}>
              <ButtonLink href="/artigos" variant="light">
                Buscar nos artigos
              </ButtonLink>
              <ButtonLink href="/" variant="ghost-light" arrow={false}>
                Voltar ao início
              </ButtonLink>
            </div>
            <p
              className="mt-12 max-w-md font-accent text-xl italic leading-snug text-taupe-claro intro-fade md:text-2xl"
              style={{ ["--d" as string]: "360ms" }}
            >
              Todo percurso admite desvios. Daqui, há bons caminhos de volta.
            </p>
          </div>
        </section>

        <section aria-label="Caminhos principais do site" className="container-editorial mt-16 pb-8 md:mt-24">
          <ol data-stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {links.map((l, i) => (
              <li key={l.to} style={{ ["--i" as string]: i }}>
                <Link
                  href={l.to}
                  className="lift group flex h-full min-h-[11rem] flex-col justify-between gap-8 rounded-2xl border border-[#d9cfc2] bg-papel p-7 md:p-8"
                >
                  <span className="flex items-center justify-between gap-4">
                    <span
                      aria-hidden="true"
                      className="text-[0.66rem] font-medium uppercase tracking-[0.26em] text-[#5e574e] tabular-nums"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-carvao/25 text-carvao transition-colors duration-500 group-hover:border-carvao group-hover:bg-carvao group-hover:text-creme"
                    >
                      <ArrowRight size={16} strokeWidth={1.5} />
                    </span>
                  </span>
                  <span>
                    <span className="block font-display text-[1.7rem] font-semibold leading-[1.1] tracking-[-0.01em] text-carvao">
                      {l.label}
                    </span>
                    <span className="mt-2 block text-sm text-muted-foreground">{l.hint}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
