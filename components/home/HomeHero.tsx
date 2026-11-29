import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { ResponseCurve } from "@/components/ui/ResponseCurve";

const d = (ms: number) => ({ ["--d" as string]: `${ms}ms` });

/**
 * Hero editorial: H1 tipográfico com entrada linha a linha, retrato em arco (LCP, sem data-reveal),
 * curva de resposta desenhando ao carregar por trás da composição, credenciais e indicação de rolagem.
 */
export function HomeHero() {
  return (
    <section className="home-hero relative overflow-hidden">
      {/* Curva-assinatura atravessando o hero (decorativa) */}
      <ResponseCurve
        mode="load"
        className="pointer-events-none absolute inset-x-0 bottom-[14%] w-[160%] max-w-none -translate-x-[18%] opacity-60 md:bottom-[10%] md:w-full md:translate-x-0"
      />

      <div className="container-editorial relative pt-10 pb-16 md:pt-16 md:pb-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="relative z-[2] order-2 min-w-0 lg:order-1 lg:col-span-7">
            <p className="eyebrow intro-fade flex items-center gap-3" style={d(0)}>
              <span aria-hidden="true" className="h-px w-10 bg-gold/70" />
              Dra. Marcela Verbena — Médica CRM-SP 121036
            </p>

            <h1 className="mt-8 font-serif text-[3.4rem] leading-[0.95] tracking-[-0.02em] text-foreground sm:text-7xl md:text-8xl xl:text-[7.5rem]">
              <span className="intro-line">
                <span style={d(80)}>Seu corpo</span>
              </span>{" "}
              <span className="intro-line pl-[0.6em]">
                <span style={d(200)}>
                  <em className="italic text-cocoa">ainda</em>
                </span>
              </span>{" "}
              <span className="intro-line">
                <span style={d(320)}>
                  responde<span className="text-gold">?</span>
                </span>
              </span>
            </h1>

            <div className="mt-10 grid gap-6 md:grid-cols-[auto_1fr] md:gap-8">
              <span aria-hidden="true" className="intro-fade hidden h-full w-px bg-gold/50 md:block" style={d(500)} />
              <div>
                <p className="intro-fade max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl" style={d(520)}>
                  Uma abordagem médica para compreender metabolismo, composição corporal, saúde hormonal, energia, sono
                  e envelhecimento.
                </p>
                <p className="intro-fade mt-4 max-w-xl text-base leading-relaxed text-muted-foreground/90" style={d(600)}>
                  Nem sempre o problema é falta de esforço. Muitas vezes, é preciso compreender o que mudou na forma
                  como o organismo responde.
                </p>
              </div>
            </div>

            <div className="intro-fade mt-10 flex flex-wrap gap-4" style={d(700)}>
              <ButtonLink href="/agendar">Agendar consulta</ButtonLink>
              <ButtonLink href="/abordagem" variant="outline" arrow={false}>
                Conheça minha abordagem
              </ButtonLink>
            </div>

            <ul
              aria-label="Credenciais"
              className="intro-fade mt-10 flex flex-wrap gap-2 text-[0.72rem] tracking-[0.08em] text-muted-foreground"
              style={d(820)}
            >
              <li className="hero-chip">CRM-SP 121036</li>
              <li className="hero-chip">Formada em Medicina em 2005 pela UNIMES</li>
              <li className="hero-chip">Fundadora da Relive Med Clinic</li>
            </ul>
          </div>

          {/* Retrato — elemento LCP: preload + fetchPriority, nenhuma animação de opacidade */}
          <div className="relative order-1 mx-auto w-full max-w-[420px] lg:order-2 lg:col-span-5 lg:max-w-none">
            <div aria-hidden="true" className="frame-arch absolute inset-0 translate-x-4 -translate-y-4 border border-gold/60 md:translate-x-6 md:-translate-y-6" />
            <div className="frame-arch relative aspect-[4/5] bg-sand shadow-[0_40px_80px_-40px_rgba(40,30,20,0.45)] lg:aspect-[3/4]">
              <Image
                src="/images/marcela-portrait.jpg"
                alt="Retrato editorial da Dra. Marcela Verbena, médica, de jaqueta branca em fundo neutro"
                width={1280}
                height={1920}
                preload
                fetchPriority="high"
                sizes="(min-width: 1240px) 460px, (min-width: 1024px) 38vw, 420px"
                className="h-full w-full object-cover object-[50%_18%]"
              />
            </div>

            {/* Selo flutuante do conceito autoral */}
            <Link
              href="/responsividade-biologica"
              className="intro-fade group absolute -bottom-6 left-0 z-[3] flex max-w-[15rem] items-center gap-4 rounded-sm border border-border bg-bone/95 px-5 py-4 shadow-[0_20px_40px_-24px_rgba(40,30,20,0.4)] backdrop-blur md:-left-10"
              style={d(1100)}
            >
              <span aria-hidden="true" className="hero-seal font-serif text-3xl italic text-gold">
                R
              </span>
              <span className="text-xs leading-snug text-muted-foreground">
                <span className="block font-serif text-base text-foreground">Responsividade Biológica™</span>
                <span className="link-grow">Conceito autoral</span>
                <ArrowRight size={12} aria-hidden="true" className="ml-1 inline transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        </div>

        <a
          href="#novo-olhar"
          className="intro-fade group mt-16 hidden items-center gap-3 text-[0.68rem] uppercase tracking-[0.24em] text-muted-foreground hover:text-foreground lg:inline-flex"
          style={d(1300)}
        >
          <span aria-hidden="true" className="scroll-cue relative block h-10 w-px overflow-hidden bg-border" />
          Role para descobrir
          <ArrowDown size={12} aria-hidden="true" className="transition-transform group-hover:translate-y-0.5" />
        </a>
      </div>
    </section>
  );
}
