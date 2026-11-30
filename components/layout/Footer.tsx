import Link from "next/link";
import { ArrowUp, ArrowUpRight, MapPin } from "lucide-react";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { BrandMark } from "@/components/layout/BrandMark";
import { WhatsAppGlyph } from "@/components/layout/WhatsAppGlyph";
import { ButtonLink } from "@/components/ui/Button";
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
 * Rodapé v2: grande painel verde-floresta com orbes, chamada gigante, cartões de contato,
 * colunas de navegação, aviso médico, documentos e assinatura gigante (via CSS, fora do texto).
 * Mantém todo o texto e links do rodapé anterior.
 */
export function Footer() {
  return (
    <footer className="mt-24 md:mt-36">
      <div className="panel-bleed bleed-full section-dark footer-panel relative isolate">
        <div aria-hidden="true" className="orb orb-clay -right-40 -top-40 h-[34rem] w-[34rem] opacity-35" />
        <div aria-hidden="true" className="orb orb-sage -left-48 top-1/3 h-[30rem] w-[30rem] opacity-20" />

        <div className="container-editorial relative z-[2] pt-20 md:pt-28">
          {/* Chamada principal */}
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p data-reveal="fade" className="tag tag-dark tag-dot">
                Próximo passo
              </p>
              <p data-reveal className="display-xl mt-7 max-w-[14ch] text-balance text-cream">
                Vamos conversar sobre o seu <em className="font-accent text-clay-soft">corpo</em>?
              </p>
              <p
                data-reveal
                style={{ ["--d" as string]: "120ms" }}
                className="mt-7 max-w-md text-base leading-relaxed text-cream/70"
              >
                Atendimento presencial na {clinic.name}, em Campinas. O agendamento é feito pela equipe da clínica, via
                WhatsApp.
              </p>
            </div>
            <div
              data-reveal
              style={{ ["--d" as string]: "200ms" }}
              className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end"
            >
              <ButtonLink href="/agendar" variant="clay">
                Agende sua avaliação
              </ButtonLink>
              <ButtonLink href={whatsappUrl()} variant="ghost-light" external>
                WhatsApp
              </ButtonLink>
            </div>
          </div>

          {/* Bento: marca + navegação + atendimento + contato */}
          <div className="bento mt-16 md:mt-24">
            <div className="glass-dark rounded-[1.75rem] p-7 md:col-span-6 md:p-9 lg:col-span-2">
              <div className="flex items-center gap-3">
                <BrandMark tone="light" />
                <span className="font-display text-2xl font-medium tracking-[-0.04em]">Marcela Verbena</span>
              </div>
              <p className="mt-4 text-sm font-medium text-clay-soft">Médica — CRM-SP 121036</p>
              <p className="mt-4 text-sm leading-relaxed text-cream/70">
                Fundadora e diretora médica da Relive Med Clinic. Uma medicina para compreender por que o corpo mudou — e
                construir sua próxima e melhor fase.
              </p>
            </div>

            <div className="rounded-[1.75rem] bg-cream/[0.04] p-7 md:col-span-2 md:p-9 lg:col-span-1">
              <h2 className="footer-heading">
                Navegar
              </h2>
              <ul className="mt-5 space-y-3 text-[0.95rem]">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="footer-link text-cream/85 transition-colors hover:text-cream">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Atendimento + Contato no mesmo card */}
            <div className="grid gap-8 rounded-[1.75rem] bg-cream/[0.04] p-7 sm:grid-cols-2 sm:gap-0 md:col-span-4 md:p-9 lg:col-span-3">
              <div className="sm:pr-8">
                <h2 className="footer-heading">Atendimento</h2>
                <address className="mt-5 not-italic text-[0.95rem] leading-relaxed text-cream/85">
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
                  className="group mt-6 inline-flex items-center gap-2 rounded-full bg-cream/10 py-2 pl-3 pr-4 text-sm text-cream transition-colors hover:bg-cream hover:text-forest"
                >
                  <MapPin size={15} aria-hidden="true" />
                  Ver no mapa
                  <ArrowUpRight
                    size={14}
                    aria-hidden="true"
                    className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                  <span className="sr-only">(abre o Google Maps em nova aba)</span>
                </a>
              </div>

              <div className="border-t border-cream/10 pt-8 sm:border-l sm:border-t-0 sm:pl-8 sm:pt-0">
                <h2 className="footer-heading">Contato</h2>
                <p className="mt-5 text-[0.95rem]">
                  <a href={whatsappUrl()} className="inline-flex items-center gap-2.5 py-2 text-cream">
                    <WhatsAppGlyph size={18} className="shrink-0 text-clay-soft" />
                    <span className="footer-link">WhatsApp {clinic.phone}</span>
                  </a>
                </p>
                <p className="mt-1 text-[0.95rem]">
                  <a
                    href={clinic.instagramUrl}
                    className="inline-flex items-center gap-2.5 py-2 text-cream/85 transition-colors hover:text-cream"
                  >
                    <InstagramIcon size={16} className="shrink-0 text-clay-soft" />
                    <span className="footer-link">@{clinic.instagram}</span>
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Barra inferior */}
          <div className="mt-6 flex flex-col justify-between gap-6 rounded-[1.75rem] bg-cream/[0.04] px-7 py-6 text-xs text-cream/60 md:flex-row md:items-center md:px-9">
            <p className="max-w-2xl leading-relaxed">
              O conteúdo deste site possui finalidade informativa e educativa. Não substitui consulta médica, diagnóstico,
              prescrição ou tratamento individualizado.
            </p>
            <div className="flex flex-col gap-3 md:items-end">
              <nav aria-label="Documentos institucionais" className="flex flex-wrap gap-x-5">
                {legalLinks.map((l) => (
                  <Link key={l.href} href={l.href} className="footer-link inline-block py-2.5 transition-colors hover:text-cream">
                    {l.label}
                  </Link>
                ))}
              </nav>
              <div className="flex items-center gap-5">
                <p>© 2026 Dra. Marcela Verbena</p>
                <a href="#top" className="group inline-flex items-center gap-2 font-medium text-cream">
                  Voltar ao topo
                  <span
                    aria-hidden="true"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-cream/10 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:bg-clay"
                  >
                    <ArrowUp size={13} />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Assinatura gigante, cortada na base — decorativa e via CSS (::before/::after), fora do texto da página. */}
        <div aria-hidden="true" className="footer-wordmark pointer-events-none relative z-[1] select-none" />
      </div>
    </footer>
  );
}
