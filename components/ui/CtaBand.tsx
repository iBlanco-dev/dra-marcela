import type { ReactNode } from "react";
import { ButtonLink } from "./Button";
import { whatsappUrl } from "@/lib/site";

/**
 * CTA final unificado (v3, família Relive — caixa "Não encontrou a oportunidade que deseja?"
 * de docs/redesign/ref/relive-black-3-unidades.jpg): caixa de contorno fino e cantos arredondados
 * sobre o creme, título Playfair, texto Jost light e botões carvão (preenchido) + contorno.
 * Fica claro de propósito: o rodapé logo abaixo é carvão.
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
    <section className="container-editorial mt-24 md:mt-36">
      <div className="cta-box relative rounded-[1.25rem] border border-[#cbbfb0] px-7 py-12 md:px-14 md:py-16 lg:px-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-14">
          <div className="lg:col-span-8">
            <p data-reveal="fade" className="eyebrow text-[#5e574e]">
              {eyebrow}
            </p>
            <h2
              data-reveal
              className="mt-7 max-w-[24ch] text-balance font-display text-[clamp(2rem,3.9vw,3.3rem)] font-semibold leading-[1.06] tracking-[-0.015em] text-carvao"
            >
              {title}
            </h2>
            <p
              data-reveal
              style={{ ["--d" as string]: "120ms" }}
              className="mt-6 max-w-2xl text-pretty text-[1.05rem] leading-relaxed text-[#5e574e] md:text-lg"
            >
              {lead}
            </p>
          </div>
          <div
            data-reveal
            style={{ ["--d" as string]: "220ms" }}
            className="flex flex-wrap gap-3 lg:col-span-4 lg:flex-col lg:items-end"
          >
            <ButtonLink href={primaryHref} variant="primary">
              {primaryLabel}
            </ButtonLink>
            {showWhatsapp && (
              <ButtonLink href={whatsappUrl()} variant="outline" external>
                Conversar no WhatsApp
              </ButtonLink>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
