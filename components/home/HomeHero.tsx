import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck, MapPin } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { marqueeThemes } from "./data";

const d = (ms: number) => ({ ["--d" as string]: `${ms}ms` });

/**
 * Hero v2: painel escuro (forest) quase sangrando na tela, H1 gigante em Bricolage,
 * retrato em card de cantos grandes com chips de vidro flutuando (LCP: preload + fetchPriority,
 * sem data-reveal), orbes de luz e anel decorativo atrás.
 */
export function HomeHero() {
  return (
    <section aria-labelledby="home-title" data-hero-top="" className="home-hero panel-bleed bleed-full section-dark relative isolate">
      {/* Atmosfera (decorativa, sempre atrás do conteúdo) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <span className="orb orb-clay -right-[10%] -top-[15%] h-[34rem] w-[34rem]" />
        <span className="orb orb-sage -bottom-[25%] -left-[12%] h-[30rem] w-[30rem]" style={{ animationDelay: "-6s" }} />
      </div>

      <div className="container-editorial relative pb-10 pt-10 md:pb-14 md:pt-14 lg:pt-16">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-7">
            <p className="tag tag-dark tag-dot intro-fade" style={d(0)}>
              Dra. Marcela Verbena — Médica CRM-SP 121036
            </p>

            <h1 id="home-title" className="display-2xl mt-8 text-balance text-cream">
              <span className="intro-line">
                <span style={d(80)}>Seu corpo</span>
              </span>{" "}
              <span className="intro-line">
                <span style={d(200)}>
                  <em className="text-clay">ainda</em> responde?
                </span>
              </span>
            </h1>

            <div className="mt-10 max-w-xl space-y-4">
              <p className="intro-fade text-lg leading-relaxed text-cream/85 md:text-xl" style={d(420)}>
                Uma abordagem médica para compreender metabolismo, composição corporal, saúde hormonal, energia, sono
                e envelhecimento.
              </p>
              <p className="intro-fade text-base leading-relaxed text-cream/65" style={d(500)}>
                Nem sempre o problema é falta de esforço. Muitas vezes, é preciso compreender o que mudou na forma
                como o organismo responde.
              </p>
            </div>

            <div className="intro-fade mt-10 flex flex-wrap gap-3" style={d(600)}>
              <ButtonLink href="/agendar" variant="clay">
                Agendar consulta
              </ButtonLink>
              <ButtonLink href="/abordagem" variant="ghost-light" className="home-hero__ghost" arrow={false}>
                Conheça minha abordagem
              </ButtonLink>
            </div>

            <p className="intro-fade mt-8 flex items-center gap-2 text-sm text-cream/60" style={d(700)}>
              <BadgeCheck size={16} aria-hidden="true" className="shrink-0 text-sage" />
              Formada em Medicina em 2005 pela UNIMES · Fundadora da Relive Med Clinic
            </p>
          </div>

          {/* Retrato — elemento LCP */}
          <div className="relative mx-auto w-full max-w-[440px] lg:col-span-5 lg:max-w-none">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[118%] -translate-x-1/2 -translate-y-1/2"
            >
              <span
                className="ring home-hero__ring absolute inset-0"
                style={{ ["--p" as string]: 68, ["--w" as string]: "2px" }}
              />
            </span>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2.25rem] bg-moss shadow-[0_50px_100px_-50px_rgba(0,0,0,0.7)]">
              <Image
                src="/images/marcela-portrait.jpg"
                alt="Retrato editorial da Dra. Marcela Verbena, médica, de jaqueta branca em fundo neutro"
                width={1280}
                height={1920}
                preload
                fetchPriority="high"
                sizes="(min-width: 1320px) 500px, (min-width: 1024px) 38vw, 440px"
                className="h-full w-full object-cover object-[50%_18%]"
              />
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-forest/70 to-transparent"
              />

              <span className="glass intro-fade absolute left-4 top-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-forest" style={d(800)}>
                <BadgeCheck size={14} aria-hidden="true" className="text-moss" />
                CRM-SP 121036
              </span>
              <span className="glass-dark intro-fade absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium" style={d(900)}>
                <MapPin size={14} aria-hidden="true" className="text-clay-soft" />
                Relive Med Clinic · Campinas
              </span>
            </div>

            <Link
              href="/responsividade-biologica"
              className="glass intro-fade group absolute -right-2 top-[58%] flex items-center gap-3 rounded-2xl py-3 pl-4 pr-3 text-forest shadow-[0_24px_50px_-24px_rgba(0,0,0,0.6)] md:-right-6"
              style={d(1000)}
            >
              <span className="text-sm font-medium leading-tight">
                Responsividade
                <br />
                Biológica™
              </span>
              <span aria-hidden="true" className="arrow-dot !h-9 !w-9">
                <ArrowUpRight size={15} />
              </span>
            </Link>
          </div>
        </div>

        <ul aria-label="Temas" className="intro-fade mt-14 flex flex-wrap gap-2 md:mt-20" style={d(1100)}>
          {marqueeThemes.map((t) => (
            <li key={t} className="tag tag-dark">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
