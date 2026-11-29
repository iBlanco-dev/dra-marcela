import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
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
 * Rodapé v3 (família Relive): bloco carvão em largura total com vinheta e grão; chamada grande em
 * Playfair "romano + *itálico*"; colunas com títulos Jost em caixa alta; bloco da clínica no estilo do
 * card "Relive *Med Clinic.*" (endereço sublinhado, "Ver no mapa ↗" contorno + "Agendar aqui" preenchido);
 * logo Relive creme como assinatura "Fundadora da Relive Med Clinic"; aviso médico e documentos.
 * Mantém todo o texto e links do rodapé anterior.
 */
export function Footer() {
  return (
    <footer className="site-footer dark-vignette grain grain-dark relative isolate mt-24 overflow-hidden bg-carvao text-creme md:mt-36">
      <div className="container-editorial relative z-[2] pt-20 md:pt-28">
        {/* Chamada principal */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p data-reveal="fade" className="eyebrow text-taupe-claro">
              Próximo passo
            </p>
            <p
              data-reveal
              className="mt-8 max-w-[16ch] text-balance font-display text-[clamp(2.4rem,5.4vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.015em] text-creme"
            >
              Vamos conversar sobre o seu <em className="font-accent font-normal">corpo</em>?
            </p>
            <p
              data-reveal
              style={{ ["--d" as string]: "120ms" }}
              className="mt-7 max-w-md text-base leading-relaxed text-creme/70 md:text-[1.05rem]"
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
            <ButtonLink href="/agendar" variant="light">
              Agende sua avaliação
            </ButtonLink>
            <ButtonLink href={whatsappUrl()} variant="ghost-light" external>
              WhatsApp
            </ButtonLink>
          </div>
        </div>

        {/* Colunas */}
        <div className="mt-16 grid gap-12 border-t border-creme/10 pt-14 md:mt-24 md:grid-cols-2 md:pt-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block rounded-sm">
              <BrandMark tone="light" size="lg" caption={false} />
            </Link>
            <p className="mt-3 text-[0.66rem] font-medium uppercase tracking-[0.26em] text-taupe-claro">
              Médica — CRM-SP 121036
            </p>
            <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-creme/70">
              Fundadora e diretora médica da Relive Med Clinic. Uma medicina para compreender por que o corpo mudou — e
              construir sua próxima e melhor fase.
            </p>
            <div className="mt-8 flex items-center gap-5">
              <Image
                src="/images/relive-logo-creme.png"
                alt="Logotipo da Relive Med Clinic"
                width={480}
                height={311}
                sizes="120px"
                className="h-auto w-[104px] opacity-90"
              />
              <span className="h-10 w-px bg-creme/15" aria-hidden="true" />
              <span className="font-accent text-[1.05rem] italic leading-snug text-creme/70">
                Fundadora da
                <br />
                Relive Med Clinic
              </span>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="footer-heading">Navegar</h2>
            <ul className="mt-6 space-y-3 text-[0.95rem]">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="footer-link text-creme/80 transition-colors hover:text-creme">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h2 className="footer-heading">Atendimento</h2>
            <p className="mt-6 font-display text-[1.9rem] font-normal leading-none tracking-[-0.01em] text-creme">
              Relive <em className="font-accent">Med Clinic.</em>
            </p>
            <address className="mt-5 not-italic text-[0.95rem] leading-[1.9] text-creme/80">
              <span className="sr-only">{clinic.name}, </span>
              <span className="footer-address">{clinic.address.street}</span>
              <br />
              <span className="footer-address">
                {clinic.address.neighborhood} — {clinic.address.city}/{clinic.address.state}
              </span>
            </address>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light btn-sm">
                Ver no mapa
                <ArrowUpRight size={13} aria-hidden="true" />
                <span className="sr-only">(abre o Google Maps em nova aba)</span>
              </a>
              <Link href="/agendar" className="btn btn-light btn-sm">
                Agendar aqui
              </Link>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="footer-heading">Contato</h2>
            <p className="mt-6 text-[0.95rem]">
              <a href={whatsappUrl()} className="inline-flex items-center gap-2 text-creme">
                <WhatsAppGlyph size={16} className="text-taupe-claro" />
                <span className="footer-link">WhatsApp {clinic.phone}</span>
              </a>
            </p>
            <p className="mt-3 text-[0.95rem]">
              <a
                href={clinic.instagramUrl}
                className="inline-flex items-center gap-2 text-creme/80 transition-colors hover:text-creme"
              >
                <InstagramIcon size={15} className="text-taupe-claro" />
                <span className="footer-link">@{clinic.instagram}</span>
              </a>
            </p>
          </div>
        </div>

        {/* Barra inferior */}
        <div className="mt-16 flex flex-col justify-between gap-6 border-t border-creme/10 py-8 text-xs text-creme/60 md:mt-20 md:flex-row md:items-center">
          <p className="max-w-2xl leading-relaxed">
            O conteúdo deste site possui finalidade informativa e educativa. Não substitui consulta médica, diagnóstico,
            prescrição ou tratamento individualizado.
          </p>
          <div className="flex flex-col gap-3 md:items-end">
            <nav
              aria-label="Documentos institucionais"
              className="flex flex-wrap gap-x-5 gap-y-2 uppercase tracking-[0.18em] text-[0.64rem]"
            >
              {legalLinks.map((l) => (
                <Link key={l.href} href={l.href} className="footer-link transition-colors hover:text-creme">
                  {l.label}
                </Link>
              ))}
            </nav>
            <div className="flex items-center gap-5">
              <p>© 2026 Dra. Marcela Verbena</p>
              <a href="#top" className="group inline-flex items-center gap-2 font-medium text-creme">
                Voltar ao topo
                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-creme/25 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:border-creme group-hover:bg-creme group-hover:text-carvao"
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
    </footer>
  );
}
