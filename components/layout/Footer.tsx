import Link from "next/link";
import { ArrowRight, ArrowUp, ArrowUpRight } from "lucide-react";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { WhatsAppGlyph } from "@/components/layout/WhatsAppGlyph";
import { ResponseCurve } from "@/components/ui/ResponseCurve";
import { clinic, whatsappUrl } from "@/lib/site";

const navLinks = [
  { href: "/sobre", label: "Sobre Marcela" },
  { href: "/abordagem", label: "Abordagem" },
  { href: "/responsividade-biologica", label: "Responsividade Biológica™" },
  { href: "/areas-de-atuacao", label: "Áreas de atuação" },
  { href: "/artigos", label: "Artigos" },
  { href: "/relive-med-clinic", label: "Relive Med Clinic" },
];

const legalLinks = [
  { href: "/politica-de-privacidade", label: "Política de Privacidade" },
  { href: "/termos-de-uso", label: "Termos de Uso" },
  { href: "/aviso-medico", label: "Aviso Médico" },
];

const fullAddress = `${clinic.address.street}, ${clinic.address.neighborhood}, ${clinic.address.city} - ${clinic.address.state}`;
const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${clinic.name}, ${fullAddress}`)}`;

/**
 * Rodapé editorial: curva de resposta como divisor, chamada grande para agendamento,
 * colunas de navegação/atendimento/contato, aviso médico, documentos e "voltar ao topo".
 * Mantém todo o texto e links do rodapé original.
 */
export function Footer() {
  return (
    <footer className="footer-shell grain relative mt-28 overflow-hidden bg-sand text-foreground md:mt-40">
      {/* Divisor: a curva desce, vira e volta ao equilíbrio. */}
      <ResponseCurve className="pointer-events-none relative z-0 -mt-px block h-auto w-full opacity-80" />

      <div className="container-editorial relative z-[2] pt-4">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p data-reveal="fade" className="eyebrow flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-gold/60" />
              Próximo passo
            </p>
            <Link
              href="/agendar"
              data-reveal
              className="footer-cta group mt-6 inline-flex items-end gap-4 font-serif text-5xl leading-[0.98] text-balance md:text-7xl"
            >
              <span className="link-grow">
                Agende sua <em>avaliação</em>
              </span>
              <span
                aria-hidden="true"
                className="mb-2 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-graphite/30 transition-all duration-700 group-hover:-rotate-45 group-hover:border-graphite group-hover:bg-graphite group-hover:text-bone md:mb-3 md:h-14 md:w-14"
              >
                <ArrowRight size={20} />
              </span>
            </Link>
            <p data-reveal style={{ ["--d" as string]: "120ms" }} className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
              Atendimento presencial na {clinic.name}, em Campinas. O agendamento é feito pela equipe da clínica, via
              WhatsApp.
            </p>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-graphite/10 lg:pl-12">
            <div className="font-serif text-3xl text-foreground">
              Marcela <span className="italic">Verbena</span>
            </div>
            <p className="mt-2 eyebrow">Médica — CRM-SP 121036</p>
            <p className="mt-6 max-w-md text-sm text-muted-foreground leading-relaxed">
              Fundadora e diretora médica da Relive Med Clinic. Uma medicina para compreender por que o corpo mudou — e
              construir sua próxima e melhor fase.
            </p>
          </div>
        </div>

        <div className="hairline mt-16 md:mt-20" />

        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="eyebrow mb-5">Navegar</h2>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-grow text-muted-foreground transition-colors hover:text-foreground">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h2 className="eyebrow mb-5">Atendimento</h2>
            <address className="not-italic text-sm text-muted-foreground leading-relaxed">
              {clinic.name}
              <br />
              {clinic.address.street}
              <br />
              {clinic.address.neighborhood} — {clinic.address.city}/{clinic.address.state}
            </address>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-4 inline-flex items-center gap-1.5 text-sm text-foreground"
            >
              <span className="link-grow">Ver no mapa</span>
              <ArrowUpRight
                size={14}
                aria-hidden="true"
                className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
              <span className="sr-only">(abre o Google Maps em nova aba)</span>
            </a>
          </div>

          <div className="lg:col-span-4">
            <h2 className="eyebrow mb-5">Contato</h2>
            <p className="text-sm">
              <a href={whatsappUrl()} className="inline-flex items-center gap-2 text-foreground">
                <WhatsAppGlyph size={16} className="text-cocoa" />
                <span className="gold-underline">WhatsApp {clinic.phone}</span>
              </a>
            </p>
            <p className="mt-3 text-sm">
              <a
                href={clinic.instagramUrl}
                className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
              >
                <InstagramIcon size={15} className="text-cocoa" />@{clinic.instagram}
              </a>
            </p>
          </div>
        </div>
      </div>

      <div className="relative z-[2] border-t border-graphite/10">
        <div className="container-editorial py-6 flex flex-col md:flex-row justify-between gap-6 text-xs text-muted-foreground">
          <p className="max-w-2xl leading-relaxed">
            O conteúdo deste site possui finalidade informativa e educativa. Não substitui consulta médica, diagnóstico,
            prescrição ou tratamento individualizado.
          </p>
          <div className="flex flex-col gap-3 md:items-end">
            <nav aria-label="Documentos institucionais" className="flex flex-wrap gap-x-4 gap-y-2">
              {legalLinks.map((l) => (
                <Link key={l.href} href={l.href} className="link-grow transition-colors hover:text-foreground">
                  {l.label}
                </Link>
              ))}
            </nav>
            <div className="flex items-center gap-5">
              <p>© 2026 Dra. Marcela Verbena</p>
              <a
                href="#top"
                className="group inline-flex items-center gap-2 uppercase tracking-[0.2em] text-[0.65rem] text-foreground"
              >
                Voltar ao topo
                <span
                  aria-hidden="true"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-graphite/25 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:border-graphite"
                >
                  <ArrowUp size={12} />
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Assinatura gigante, cortada na base — decorativa e via CSS (::before/::after), fora do texto da página. */}
      <div aria-hidden="true" className="footer-wordmark pointer-events-none relative z-[1] select-none" />
    </footer>
  );
}
