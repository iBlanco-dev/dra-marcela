import Image from "next/image";
import { CalendarDays } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

const d = (ms: number) => ({ ["--d" as string]: `${ms}ms` });

/**
 * Hero v3 (família Relive — "Black November"): seção carvão em tela cheia, retrato da médica
 * dessaturado e escurecido ao fundo com vinheta e grão; rótulo com fios "—— TEXTO ——", H1 gigante
 * em Playfair (romano forte + itálico), lead em Jost light, botão creme preenchido + contorno.
 * LCP = foto de fundo (`preload` + `fetchPriority="high"`, sem data-reveal).
 */
export function HomeHero() {
  return (
    <section aria-labelledby="home-title" className="home-hero grain grain-dark relative isolate overflow-hidden bg-carvao text-creme">
      {/* Fundo: retrato à direita, tratado como foto P&B quente */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Image
          src="/images/marcela-portrait.jpg"
          alt=""
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="home-hero__photo object-cover object-[62%_18%] lg:object-[85%_22%]"
        />
        <span className="home-hero__shade absolute inset-0" />
        <span className="home-hero__vignette absolute inset-0" />
      </div>

      <div className="container-editorial relative z-[2] flex min-h-[calc(100svh-5rem)] flex-col justify-end pb-16 pt-40 md:pb-24 lg:min-h-[min(54rem,calc(100svh-5rem))] lg:justify-center lg:py-28">
        <div className="max-w-3xl">
          <p className="home-rule intro-fade text-taupe-claro" style={d(0)}>
            Dra. Marcela Verbena — Médica CRM-SP 121036
          </p>

          <h1 id="home-title" className="home-hero__title mt-8 text-creme">
            <span className="intro-line">
              <span style={d(80)}>Seu corpo</span>
            </span>{" "}
            <span className="intro-line">
              <span style={d(200)}>
                <em>ainda responde?</em>
              </span>
            </span>
          </h1>

          <div className="mt-9 max-w-xl space-y-4">
            <p className="intro-fade text-lg font-light leading-relaxed text-creme/90 md:text-xl" style={d(420)}>
              Uma abordagem médica para compreender metabolismo, composição corporal, saúde hormonal, energia, sono e
              envelhecimento.
            </p>
            <p className="intro-fade text-base font-light leading-relaxed text-creme/70" style={d(500)}>
              Nem sempre o problema é falta de esforço. Muitas vezes, é preciso compreender o que mudou na forma como o
              organismo responde.
            </p>
          </div>

          <div className="intro-fade mt-11 flex flex-wrap gap-3" style={d(600)}>
            <ButtonLink href="/agendar" variant="light">
              <CalendarDays size={15} aria-hidden="true" />
              Agendar consulta
            </ButtonLink>
            <ButtonLink href="/abordagem" variant="ghost-light" arrow={false}>
              Conheça minha abordagem
            </ButtonLink>
          </div>

          <p
            className="intro-fade mt-12 max-w-xl border-t border-creme/15 pt-6 text-[0.72rem] font-normal uppercase leading-relaxed tracking-[0.22em] text-creme/65"
            style={d(700)}
          >
            Formada em Medicina em 2005 pela UNIMES · Fundadora da Relive Med Clinic
          </p>
        </div>
      </div>
    </section>
  );
}
