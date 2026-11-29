import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumb, simpleCrumbs } from "@/components/layout/Breadcrumb";
import { PageHero } from "@/components/layout/PageHero";
import { PortraitFrame } from "@/components/institutional/PortraitFrame";
import { ProcessSteps, type ProcessStep } from "@/components/institutional/ProcessSteps";
import { CtaBand } from "@/components/ui/CtaBand";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { Marquee } from "@/components/ui/Marquee";
import { ResponseCurve } from "@/components/ui/ResponseCurve";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/seo/JsonLd";
import { graph, ids, physicianNode, webPageNode, websiteNode } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

const PATH = "/abordagem";
const DESCRIPTION =
  "Uma avaliação médica que integra história, sintomas, exames, composição corporal, sono, hormônios, comportamento e objetivos.";

export const metadata = buildMetadata({
  title: "Minha Abordagem | Dra. Marcela Verbena",
  description: DESCRIPTION,
  path: PATH,
  ogTitle: "Minha Abordagem — Dra. Marcela Verbena",
  ogDescription: "Uma consulta pensada para compreender como seu corpo responde.",
});

const steps: ProcessStep[] = [
  {
    title: "Escuta clínica",
    body: "A história do paciente é o primeiro exame. Sintomas persistentes, mudanças recentes e tentativas anteriores compõem o mapa inicial.",
  },
  {
    title: "Integração de dados",
    body: "Exames laboratoriais, composição corporal, marcadores metabólicos e hormonais são lidos em conjunto, dentro de uma história.",
  },
  {
    title: "Metabolismo e recuperação",
    body: "Sono, energia, capacidade de recuperação e resposta ao treino informam tanto quanto qualquer resultado isolado.",
  },
  {
    title: "Saúde hormonal",
    body: "Hormônios interpretados dentro da fase de vida, do contexto e dos objetivos — nunca como número isolado.",
  },
  { title: "Composição corporal", body: "Massa muscular, gordura visceral, densidade e função importam mais do que o peso." },
  { title: "Comportamento e ambiente", body: "Rotina, sono, alimentação, estresse e vínculos são parte da equação clínica." },
  {
    title: "Plano individualizado",
    body: "Um plano construído com o paciente, com metas realistas, revisões periódicas e ajustes ao longo do tempo.",
  },
  { title: "Acompanhamento contínuo", body: "A medicina que me interessa não termina na consulta — ela acompanha a mudança." },
];

/** "O que avaliamos" — desdobra a descrição da página em oito dimensões (texto novo, ver docs/redesign/copy-institucional.md). */
const dimensions = [
  { t: "História", b: "Linha do tempo dos sintomas, fases de vida e o que mudou." },
  { t: "Sintomas", b: "O que incomoda hoje, com que frequência e em que contexto." },
  { t: "Exames", b: "Resultados lidos em conjunto e comparados ao longo do tempo." },
  { t: "Composição corporal", b: "Músculo, gordura e distribuição — além do número da balança." },
  { t: "Sono", b: "Qualidade, regularidade e a sensação ao acordar." },
  { t: "Hormônios", b: "Interpretados dentro da fase de vida e do contexto clínico." },
  { t: "Comportamento", b: "Rotina, alimentação, movimento, estresse e vínculos." },
  { t: "Objetivos", b: "O que é importante para você — e o que é realista construir." },
];

export default function AbordagemPage() {
  return (
    <>
      <JsonLd
        data={graph(
          physicianNode(),
          websiteNode(),
          webPageNode({
            path: PATH,
            name: "Minha Abordagem — Dra. Marcela Verbena",
            description: DESCRIPTION,
            extra: { about: { "@id": ids.doctor } },
          }),
        )}
      />
      <Breadcrumb items={simpleCrumbs("Abordagem", PATH)} />
      <PageHero
        eyebrow="Minha abordagem"
        title={<>Compreender antes de prescrever.</>}
        lead="Cada avaliação começa pela pergunta que orienta toda a minha prática: como seu corpo está respondendo hoje?"
        aside={
          <PortraitFrame
            src="/images/marcela-portrait.jpg"
            alt="Retrato editorial da Dra. Marcela Verbena"
            width={1280}
            height={1920}
            preload
            aspect="5/6"
            objectPosition="50% 18%"
            className="max-w-sm"
          />
        }
      >
        <a href="#metodo" className="intro-fade link-grow eyebrow inline-flex items-center gap-2 text-foreground" style={{ ["--d" as string]: "260ms" }}>
          Conheça as oito etapas <ArrowRight size={14} aria-hidden="true" />
        </a>
      </PageHero>

      {/* O método — etapas com imagem fixa ao lado */}
      <section id="metodo" className="container-editorial mt-12 scroll-mt-28 md:mt-20">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeading index="01" eyebrow="O método" title="Oito movimentos de uma mesma consulta." />
              <p data-reveal className="mt-6 max-w-md leading-relaxed text-muted-foreground">
                Não é uma sequência rígida nem um protocolo pronto: são as camadas que, juntas, permitem entender como o seu corpo está
                respondendo agora.
              </p>
              <div data-reveal="mask" className="mt-10 hidden lg:block">
                <ImageSlot
                  id="abordagem-mesa-consulta"
                  suggestion="Mesa do consultório vista de cima: prontuário aberto, exames impressos marcados a lápis, caneta e xícara de chá; luz natural da manhã, tons bege e dourado, lente 35 mm."
                  alt="Mesa de consultório com prontuário e exames organizados para uma avaliação médica individualizada"
                  aspect="4/3"
                  tone="champagne"
                  frameClassName="rounded-sm"
                />
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <ProcessSteps steps={steps} />
          </div>
        </div>
      </section>

      <div aria-hidden="true" className="mt-24 border-y border-border py-6 md:mt-32">
        <Marquee
          items={dimensions.map((d) => (
            <span key={d.t} className="font-serif text-3xl italic text-foreground/80 md:text-5xl">
              {d.t}
            </span>
          ))}
        />
      </div>

      {/* O que avaliamos */}
      <section className="mt-24 md:mt-32">
        <div className="grain grain-dark bg-graphite text-primary-foreground">
          <div className="container-editorial relative z-[2] py-20 md:py-28">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <SectionHeading dark index="02" eyebrow="O que avaliamos" title="Uma leitura em conjunto, nunca um número isolado." lead={DESCRIPTION} />
              </div>
              <div className="lg:col-span-5">
                <ResponseCurve tone="light" className="w-full opacity-80" />
              </div>
            </div>
            <ul data-stagger className="mt-16 grid gap-px overflow-hidden rounded-sm bg-champagne/15 sm:grid-cols-2 lg:grid-cols-4">
              {dimensions.map((d, i) => (
                <li key={d.t} style={{ ["--i" as string]: i }} className="group bg-graphite p-7 transition-colors duration-500 hover:bg-cocoa">
                  <span aria-hidden="true" className="eyebrow text-[0.65rem] text-gold-soft">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-6 font-serif text-2xl">{d.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-primary-foreground/70">{d.b}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Ponte para o conceito */}
      <section className="container-editorial mt-24 md:mt-32">
        <Link
          href="/responsividade-biologica"
          className="group grid gap-10 overflow-hidden rounded-sm border border-border p-8 transition-colors duration-500 hover:border-gold md:grid-cols-12 md:items-center md:p-14"
        >
          <div className="md:col-span-7">
            <p className="eyebrow flex items-center gap-3">
              <span className="text-gold">03</span>
              <span aria-hidden="true" className="h-px w-8 bg-gold/60" />A lente por trás do método
            </p>
            <h2 className="mt-5 font-serif text-3xl leading-tight text-foreground md:text-5xl">
              <span className="link-grow">Responsividade Biológica™</span>
            </h2>
            <p className="mt-5 max-w-lg leading-relaxed text-muted-foreground">
              A estrutura conceitual autoral que organiza essa leitura clínica: a capacidade do organismo de responder, adaptar-se e
              recuperar-se.
            </p>
            <span className="eyebrow mt-8 inline-flex items-center gap-2 text-foreground">
              Entenda o conceito <ArrowRight size={14} aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1" />
            </span>
          </div>
          <div className="md:col-span-5">
            <ResponseCurve labels className="w-full" />
          </div>
        </Link>
      </section>

      <CtaBand primaryLabel="Agendar consulta" />
    </>
  );
}
