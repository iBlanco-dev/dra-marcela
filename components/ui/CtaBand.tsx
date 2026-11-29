import type { ReactNode } from "react";
import { ButtonLink } from "./Button";
import { ResponseCurve } from "./ResponseCurve";
import { whatsappUrl } from "@/lib/site";

/**
 * CTA final unificado (substitui os vários blocos de "agende" repetidos nas páginas).
 * Fundo grafite com grão e a curva de resposta desenhando.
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
    <section className="container-editorial mt-28 md:mt-40">
      <div className="grain grain-dark relative overflow-hidden rounded-sm bg-graphite px-8 py-16 text-primary-foreground md:px-20 md:py-24">
        <ResponseCurve tone="light" className="pointer-events-none absolute inset-x-0 bottom-0 w-full opacity-50" />
        <div className="relative z-[2] max-w-3xl">
          <p data-reveal="fade" className="eyebrow text-champagne/70">
            {eyebrow}
          </p>
          <h2 data-reveal className="mt-5 font-serif text-3xl md:text-5xl leading-[1.08] text-balance">
            {title}
          </h2>
          <p data-reveal style={{ ["--d" as string]: "120ms" }} className="mt-6 text-lg leading-relaxed text-primary-foreground/70">
            {lead}
          </p>
          <div data-reveal style={{ ["--d" as string]: "220ms" }} className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href={primaryHref} variant="light">
              {primaryLabel}
            </ButtonLink>
            {showWhatsapp && (
              <ButtonLink href={whatsappUrl()} variant="ghost-light" external>
                Conversar no WhatsApp
              </ButtonLink>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
