import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { site } from "@/lib/site";

/**
 * 404 global — réplica do `notFoundComponent` original (`gl`).
 *
 * Fica na raiz de `app/` para cobrir tanto URLs inexistentes quanto `notFound()` chamado em
 * `/areas/[slug]` e `/artigos/[slug]`. Como o root layout não tem Header/Footer (eles vivem em
 * `app/(site)/layout.tsx`), este arquivo replica a casca do PageShell por conta própria.
 * Next injeta `<meta name="robots" content="noindex">` e status 404; declaramos também aqui.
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
      <Header />
      <main className="flex-1">
        <div className="container-editorial py-20 md:py-28">
          <p className="eyebrow">Erro 404</p>
          <h1 className="mt-6 font-serif text-4xl md:text-6xl leading-[1.05] max-w-3xl">Esta página não foi encontrada.</h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
            O endereço acessado não existe, foi removido ou mudou de lugar. Abaixo estão os caminhos principais do site — ou
            você pode buscar diretamente na biblioteca de artigos.
          </p>
          <div className="hairline mt-12" />
          <div className="mt-12 grid md:grid-cols-2 gap-x-12 gap-y-8">
            {links.map((l) => (
              <Link key={l.to} href={l.to} className="group border-t border-border pt-5">
                <span className="font-serif text-2xl text-foreground group-hover:text-graphite">{l.label}</span>
                <span className="mt-2 block text-sm text-muted-foreground">{l.hint}</span>
              </Link>
            ))}
          </div>
          <div className="mt-16 flex flex-wrap gap-4">
            <Link
              href="/"
              className="rounded-full border border-graphite px-6 py-3 text-xs uppercase tracking-widest text-foreground"
            >
              Voltar ao início
            </Link>
            <Link
              href="/artigos"
              className="rounded-full bg-graphite px-6 py-3 text-xs uppercase tracking-widest text-primary-foreground"
            >
              Buscar nos artigos
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
