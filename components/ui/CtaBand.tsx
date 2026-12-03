import { WhatsAppGlyph } from "@/components/layout/WhatsAppGlyph";
import type { ReactNode } from "react";
import { ButtonLink } from "./Button";
import { whatsappUrl } from "@/lib/site";

/**
 * CTA final unificado (v2): painel compacto verde-musgo quase sangrando na tela, com orbes,
 * anéis decorativos (sem dados), título e botões terracota + vidro.
 */
export function CtaBand({
  eyebrow = "Solicite uma avaliação",
  title = "Você não precisa aceitar como normal um corpo que deixou de responder.",
  lead = "Uma avaliação médica individualizada pode ajudar a compreender seus sintomas, sua história e os fatores que precisam ser priorizados.",
  primaryLabel = "Solicitar agendamento",
  primaryHref = "/agendar",
  showWhatsapp = true,
}: {
  eyebrow?: ReactNode;
  title?: ReactNode;
  lead?: ReactNode;
  primaryLabel?: string;
  primaryHref?: string;
  showWhatsapp?: boolean;
}) {
  return (
    <section className="mt-20 md:mt-28">
      <div className="cta-band panel-bleed section-moss relative isolate">
        <div aria-hidden="true" className="orb orb-clay -bottom-40 -right-24 h-[32rem] w-[32rem] opacity-50" />
        <div aria-hidden="true" className="orb orb-sage -left-40 -top-40 h-[28rem] w-[28rem] opacity-25" />

        {/* Anéis decorativos ("biomarcador" abstrato — nunca com números). */}
        <div aria-hidden="true" className="cta-band__rings pointer-events-none absolute z-0">
          <span className="ring absolute inset-0" style={{ ["--p" as string]: 74, ["--w" as string]: "2px" }} />
          <span className="ring absolute inset-[12%]" style={{ ["--p" as string]: 48, ["--w" as string]: "12px" }} />
          <span className="ring absolute inset-[26%]" style={{ ["--p" as string]: 86, ["--w" as string]: "2px" }} />
          <span className="absolute inset-[36%] rounded-full bg-cream/[0.05]" />
        </div>

        <div className="container-editorial relative z-[2] py-14 md:py-16 lg:py-20">
          <div className="max-w-3xl">
            <p data-reveal="fade" className="tag tag-dark tag-dot">
              {eyebrow}
            </p>
            <h2 data-reveal className="display-lg mt-5 text-balance text-cream">
              {title}
            </h2>
            <p
              data-reveal
              style={{ ["--d" as string]: "120ms" }}
              className="mt-5 max-w-2xl text-pretty leading-relaxed text-cream/75 md:text-lg"
            >
              {lead}
            </p>
            <div data-reveal style={{ ["--d" as string]: "220ms" }} className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href={primaryHref} variant="clay">
                {primaryLabel}
              </ButtonLink>
              {showWhatsapp && (
                <ButtonLink href={whatsappUrl()} variant="ghost-light" external className="btn-glass">
                  <WhatsAppGlyph size={17} />
                  Conversar no WhatsApp
                </ButtonLink>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
