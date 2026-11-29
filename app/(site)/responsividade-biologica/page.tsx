import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { Breadcrumb, simpleCrumbs } from "@/components/layout/Breadcrumb";
import { PageHero } from "@/components/layout/PageHero";
import { PillarGrid, type Pillar } from "@/components/institutional/PillarGrid";
import { CtaBand } from "@/components/ui/CtaBand";
import { ResponseCurve } from "@/components/ui/ResponseCurve";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/seo/JsonLd";
import { graph, ids, physicianNode, webPageNode, websiteNode } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

const PATH = "/responsividade-biologica";

export const metadata = buildMetadata({
  title: "Responsividade Biológica™ | Dra. Marcela Verbena",
  description:
    "Entenda o conceito autoral de Responsividade Biológica™ — a capacidade do organismo de responder, adaptar-se e recuperar-se.",
  path: PATH,
  ogTitle: "Responsividade Biológica™",
  ogDescription: "Um corpo saudável é um corpo capaz de responder, adaptar-se, recuperar-se e retornar ao equilíbrio.",
});

const bodyNeeds = [
  "Responder",
  "Adaptar-se",
  "Recuperar-se",
  "Reorganizar-se",
  "Retornar ao equilíbrio",
  "Aprender com estímulos",
  "Preservar funcionalidade",
];

const preserved = [
  "Alimentação",
  "Exercício",
  "Sono",
  "Mudanças de rotina",
  "Estímulos hormonais",
  "Tratamentos clinicamente indicados",
  "Envelhecimento",
  "Desafios emocionais e ambientais",
];

const diminished = [
  "Sono que não restaura",
  "Energia que não volta",
  "Dificuldade para perder gordura",
  "Redução de massa muscular",
  "Menor capacidade de recuperação",
  "Queda de desempenho",
  "Pior adaptação à menopausa",
  "Alterações de humor",
  "Redução da libido",
  "Sensação de que o corpo deixou de responder",
];

/** As quatro fases da curva (texto novo — docs/redesign/copy-institucional.md). */
const phases = [
  { t: "Desafio", b: "Todo estímulo pede uma resposta: uma noite mal dormida, um treino, uma fase hormonal, um período de estresse." },
  { t: "Adaptação", b: "O organismo se reorganiza para lidar com o que mudou." },
  { t: "Recuperação", b: "Depois do esforço, o corpo precisa de condições para se refazer." },
  { t: "Equilíbrio", b: "Não a imobilidade, mas a capacidade de voltar a um ponto funcional." },
];

/** Dimensões observadas pela lente (texto novo; títulos vêm da biografia em /sobre). */
const pillars: Pillar[] = [
  { title: "Metabolismo", body: "Como o corpo usa, armazena e disponibiliza energia.", href: "/areas/emagrecimento-e-saude-metabolica" },
  { title: "Recuperação", body: "A capacidade de se refazer depois de esforço, estresse ou adoecimento.", href: "/areas/fadiga" },
  { title: "Sono", body: "O período em que boa parte da reorganização do organismo acontece.", href: "/areas/sono" },
  { title: "Saúde hormonal", body: "Sinais que mudam com a fase de vida e precisam ser lidos em contexto.", href: "/areas/saude-hormonal" },
  { title: "Músculos", body: "Massa e função muscular como reserva para envelhecer com autonomia.", href: "/areas/massa-muscular" },
  { title: "Comportamento", body: "Rotina, alimentação, movimento e a forma de lidar com o estresse." },
  { title: "Ambiente", body: "O contexto em que a vida acontece: trabalho, vínculos, exposições e ritmo." },
];

export default function ResponsividadeBiologicaPage() {
  return (
    <>
      <JsonLd
        data={graph(
          physicianNode(),
          websiteNode(),
          webPageNode({ path: PATH, name: "Responsividade Biológica™", extra: { about: { "@id": ids.doctor } } }),
        )}
      />
      <Breadcrumb items={simpleCrumbs("Responsividade Biológica™", PATH)} />
      <PageHero
        variant="dark"
        eyebrow="Conceito autoral"
        title={
          <>
            Responsividade <em>Biológica</em>™
          </>
        }
        lead="A capacidade do organismo de responder aos desafios da vida, adaptar-se a eles, recuperar-se após eles e encontrar o caminho de volta ao equilíbrio."
      >
        <ResponseCurve mode="load" tone="light" className="pointer-events-none -mx-6 mt-4 w-[calc(100%+3rem)] max-w-none md:mx-0 md:w-full" />
      </PageHero>

      {/* A curva como protagonista */}
      <section className="container-editorial mt-20 md:mt-28">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading index="01" eyebrow="A curva de resposta" title="Saúde não é ficar parado: é conseguir voltar." />
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-muted-foreground lg:col-span-6 lg:col-start-7">
            <p data-reveal>
              Um corpo saudável não permanece imóvel ou perfeitamente equilibrado o tempo inteiro. Ele precisa ser capaz de responder,
              adaptar-se, recuperar-se, reorganizar-se, retornar ao equilíbrio, aprender com os estímulos e preservar funcionalidade ao longo
              do tempo.
            </p>
          </div>
        </div>

        <figure className="mt-16 md:mt-20">
          <div className="relative overflow-hidden rounded-sm border border-border bg-sand/60 px-2 pb-4 pt-10 md:px-10 md:pt-16">
            <ResponseCurve labels className="w-full" />
          </div>
          <figcaption className="sr-only">
            Ilustração conceitual: uma linha que desce diante de um desafio, passa por adaptação e recuperação e retorna ao equilíbrio.
          </figcaption>
          <ol data-stagger className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {phases.map((p, i) => (
              <li key={p.t} style={{ ["--i" as string]: i }} className="border-t border-gold/60 pt-5">
                <span aria-hidden="true" className="eyebrow text-[0.65rem] text-gold">
                  Fase {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-serif text-2xl text-foreground">{p.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.b}</p>
              </li>
            ))}
          </ol>
        </figure>
      </section>

      {/* O corpo precisa saber — lista tipográfica */}
      <section className="container-editorial mt-28 md:mt-40">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p data-reveal="fade" className="eyebrow flex items-center gap-3 lg:sticky lg:top-28">
              <span className="text-gold">02</span>
              <span aria-hidden="true" className="h-px w-8 bg-gold/60" />O corpo precisa saber
            </p>
          </div>
          <ul data-stagger className="lg:col-span-8">
            {bodyNeeds.map((item, i) => (
              <li
                key={item}
                style={{ ["--i" as string]: i }}
                className="group flex items-baseline gap-6 border-b border-border py-4 font-serif text-4xl leading-tight text-foreground md:text-6xl"
              >
                <span aria-hidden="true" className="w-10 shrink-0 font-sans text-xs tracking-[0.2em] text-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3 group-hover:italic">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Preservada × diminuída */}
      <section className="container-editorial mt-28 md:mt-40">
        <div className="grid overflow-hidden rounded-sm lg:grid-cols-2">
          <div className="grain bg-champagne/70 p-8 md:p-14">
            <div className="relative z-[2]">
              <p className="eyebrow text-cocoa/80">Responsividade preservada</p>
              <h2 data-reveal className="mt-4 font-serif text-3xl text-foreground md:text-4xl">
                Quando a responsividade está preservada
              </h2>
              <p data-reveal className="mt-5 leading-relaxed text-foreground">
                Quando essa capacidade está preservada, o organismo tende a responder melhor à alimentação, ao exercício, ao sono, às mudanças
                de rotina, aos estímulos hormonais, aos tratamentos e ao próprio envelhecimento.
              </p>
              <ul data-stagger className="mt-8 flex flex-wrap gap-2">
                {preserved.map((item, i) => (
                  <li
                    key={item}
                    style={{ ["--i" as string]: i }}
                    className="rounded-full border border-cocoa/25 bg-bone/70 px-4 py-2 text-sm text-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="grain grain-dark bg-graphite p-8 text-primary-foreground md:p-14">
            <div className="relative z-[2]">
              <p className="eyebrow text-champagne/70">Responsividade diminuída</p>
              <h2 data-reveal className="mt-4 font-serif text-3xl md:text-4xl">
                Quando ela diminui
              </h2>
              <ul data-stagger className="mt-8 grid gap-x-8 sm:grid-cols-2">
                {diminished.map((item, i) => (
                  <li
                    key={item}
                    style={{ ["--i" as string]: i }}
                    className="flex gap-3 border-b border-champagne/15 py-3 text-primary-foreground/80"
                  >
                    <span aria-hidden="true" className="mt-2.5 h-px w-4 shrink-0 bg-gold-soft" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pilares */}
      <section className="container-editorial mt-28 md:mt-40">
        <SectionHeading
          index="03"
          eyebrow="Uma lente, sete dimensões"
          title="O que a Responsividade Biológica™ observa em conjunto."
          lead="Metabolismo, recuperação, sono, saúde hormonal, músculos, comportamento e ambiente não são lidos isoladamente: é a interação entre eles que interessa."
        />
        <div className="mt-14">
          <PillarGrid pillars={pillars} />
        </div>
      </section>

      {/* Aviso conceitual (destacado) e leitura ampliada */}
      <section className="container-editorial mt-24 md:mt-32">
        <div className="grid gap-6 lg:grid-cols-12">
          <aside
            data-reveal
            aria-label="Aviso sobre o conceito"
            className="flex gap-5 rounded-sm border-2 border-gold/60 bg-bone p-8 md:p-10 lg:col-span-7"
          >
            <Info size={22} aria-hidden="true" className="mt-1 shrink-0 text-gold" />
            <div>
              <p className="eyebrow text-cocoa">Importante</p>
              <p className="mt-3 text-lg leading-relaxed text-foreground">
                A Responsividade Biológica™ é uma estrutura conceitual autoral de organização clínica e educação em saúde. Não representa uma
                especialidade médica, um diagnóstico oficial, um exame validado ou garantia de resultado.
              </p>
            </div>
          </aside>
          <Link
            href="/artigos/seu-corpo-ainda-responde"
            data-reveal
            style={{ ["--d" as string]: "120ms" }}
            className="group flex flex-col justify-between gap-8 rounded-sm bg-sand p-8 transition-colors duration-500 hover:bg-champagne md:p-10 lg:col-span-5"
          >
            <p className="text-muted-foreground">Para uma leitura ampliada do conceito, veja o artigo-pilar</p>
            <p className="font-serif text-3xl leading-tight text-foreground md:text-4xl">
              <span className="link-grow">Seu corpo ainda responde?</span>
            </p>
            <span className="eyebrow inline-flex items-center gap-2 text-foreground">
              Ler o artigo <ArrowRight size={14} aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </section>

      <CtaBand primaryLabel="Agendar avaliação" />
    </>
  );
}
