import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumb, simpleCrumbs } from "@/components/layout/Breadcrumb";
import { PageHero } from "@/components/layout/PageHero";
import { GlassChip } from "@/components/institutional/GlassChip";
import { PortraitCard } from "@/components/institutional/PortraitCard";
import { StackSteps, type Step } from "@/components/institutional/StackSteps";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { ImageSlot } from "@/components/ui/ImageSlot";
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

const steps: Step[] = [
  {
    title: "Escuta clínica",
    tone: "forest",
    body: "A história do paciente é o primeiro exame. Sintomas persistentes, mudanças recentes e tentativas anteriores compõem o mapa inicial.",
  },
  {
    title: "Integração de dados",
    tone: "sage",
    body: "Exames laboratoriais, composição corporal, marcadores metabólicos e hormonais são lidos em conjunto, dentro de uma história.",
  },
  {
    title: "Metabolismo e recuperação",
    tone: "paper",
    body: "Sono, energia, capacidade de recuperação e resposta ao treino informam tanto quanto qualquer resultado isolado.",
  },
  {
    title: "Saúde hormonal",
    tone: "clay",
    body: "Hormônios interpretados dentro da fase de vida, do contexto e dos objetivos — nunca como número isolado.",
  },
  { title: "Composição corporal", tone: "blush", body: "Massa muscular, gordura visceral, densidade e função importam mais do que o peso." },
  { title: "Comportamento e ambiente", tone: "moss", body: "Rotina, sono, alimentação, estresse e vínculos são parte da equação clínica." },
  {
    title: "Plano individualizado",
    tone: "paper",
    body: "Um plano construído com o paciente, com metas realistas, revisões periódicas e ajustes ao longo do tempo.",
  },
  { title: "Acompanhamento contínuo", tone: "forest", body: "A medicina que me interessa não termina na consulta — ela acompanha a mudança." },
];

/** "O que avaliamos" — desdobra a descrição da página em oito dimensões (texto novo, ver docs/redesign/copy-institucional.md). */
const dimensions = [
  { t: "História", b: "Linha do tempo dos sintomas, fases de vida e o que mudou.", span: "md:col-span-4" },
  { t: "Sintomas", b: "O que incomoda hoje, com que frequência e em que contexto.", span: "md:col-span-2" },
  { t: "Exames", b: "Resultados lidos em conjunto e comparados ao longo do tempo.", span: "md:col-span-2" },
  { t: "Composição corporal", b: "Músculo, gordura e distribuição — além do número da balança.", span: "md:col-span-2" },
  { t: "Sono", b: "Qualidade, regularidade e a sensação ao acordar.", span: "md:col-span-2" },
  { t: "Hormônios", b: "Interpretados dentro da fase de vida e do contexto clínico.", span: "md:col-span-2" },
  { t: "Comportamento", b: "Rotina, alimentação, movimento, estresse e vínculos.", span: "md:col-span-2" },
  { t: "Objetivos", b: "O que é importante para você — e o que é realista construir.", span: "md:col-span-2" },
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
        title={
          <>
            Compreender antes de <em>prescrever</em>.
          </>
        }
        lead="Cada avaliação começa pela pergunta que orienta toda a minha prática: como seu corpo está respondendo hoje?"
        asideCard={false}
        aside={
          <PortraitCard
            src="/images/marcela-portrait.jpg"
            alt="Retrato editorial da Dra. Marcela Verbena"
            width={1280}
            height={1920}
            preload
            aspect="5/6"
            objectPosition="50% 18%"
            topChip={<GlassChip dot>Avaliação individualizada</GlassChip>}
            chips={<GlassChip dark>Atendimento presencial · Campinas</GlassChip>}
          />
        }
      >
        <ButtonLink href="#metodo" variant="primary">
          Conheça as oito etapas
        </ButtonLink>
      </PageHero>

      {/* O método — cards empilhados ao rolar */}
      <section id="metodo" className="container-editorial mt-16 scroll-mt-28 md:mt-24">
        <div className="bento items-end">
          <div className="md:col-span-4">
            <SectionHeading
              eyebrow="O método"
              title={
                <>
                  Oito movimentos de uma mesma <em className="text-clay">consulta</em>.
                </>
              }
              lead="Não é uma sequência rígida nem um protocolo pronto: são as camadas que, juntas, permitem entender como o seu corpo está respondendo agora."
            />
          </div>
          <div data-reveal="scale" className="hidden md:col-span-2 md:block">
            <ImageSlot
              id="abordagem-mesa-consulta"
              suggestion="Mesa do consultório vista de cima: prontuário aberto, exames impressos marcados a lápis, caneta e xícara de chá; luz natural da manhã, tons claros, lente 35 mm."
              alt="Mesa de consultório com prontuário e exames organizados para uma avaliação médica individualizada"
              aspect="4/3"
              tone="sage"
              sizes="(min-width: 768px) 33vw, 100vw"
            />
          </div>
        </div>
        <div className="mx-auto mt-14 max-w-5xl">
          <StackSteps steps={steps} />
        </div>
      </section>

      {/* O que avaliamos — bento de chips num painel escuro */}
      <section className="panel-bleed section-dark relative mt-24 md:mt-32">
        <span aria-hidden="true" className="orb orb-clay right-[-8%] top-[-15%] h-[26rem] w-[26rem] opacity-35" />
        <span aria-hidden="true" className="orb orb-sage bottom-[-20%] left-[-10%] h-[24rem] w-[24rem] opacity-25" />
        <div className="container-editorial relative py-20 md:py-28">
          <SectionHeading
            dark
            eyebrow="O que avaliamos"
            title={
              <>
                Uma leitura em conjunto, nunca um número <em className="text-clay-soft">isolado</em>.
              </>
            }
            lead={DESCRIPTION}
          />
          <ul data-stagger className="bento mt-14">
            {dimensions.map((d, i) => (
              <li
                key={d.t}
                style={{ ["--i" as string]: i }}
                className={`glass-dark relative flex min-h-44 flex-col overflow-hidden rounded-[1.5rem] p-6 md:p-8 ${d.span}`}
              >
                {i === 0 && (
                  <span
                    aria-hidden="true"
                    className="ring absolute -bottom-16 -right-16 hidden h-56 w-56 opacity-60 md:block"
                    style={{ ["--p" as string]: 64, ["--w" as string]: "5px" }}
                  />
                )}
                <span aria-hidden="true" className="h-3 w-3 rounded-full bg-clay" />
                <div className="relative mt-auto pt-8">
                  <h3 className={i === 0 ? "display-lg" : "display-md"}>{d.t}</h3>
                  <p className="mt-2 max-w-sm leading-relaxed text-cream/75">{d.b}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Ponte para o conceito */}
      <section className="container-editorial mt-24 md:mt-32">
        <Link
          href="/responsividade-biologica"
          className="group card-sage lift relative grid gap-10 overflow-hidden p-8 outline-none focus-visible:ring-2 focus-visible:ring-clay md:grid-cols-12 md:items-center md:p-14"
        >
          <div className="relative md:col-span-6">
            <span className="tag tag-clay">A lente por trás do método</span>
            <h2 className="display-lg mt-6 text-forest">Responsividade Biológica™</h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-forest/80">
              A estrutura conceitual autoral que organiza essa leitura clínica: a capacidade do organismo de responder, adaptar-se e
              recuperar-se.
            </p>
            <span className="mt-8 inline-flex items-center gap-3 font-medium text-forest">
              <span aria-hidden="true" className="arrow-dot">
                <ArrowUpRight size={16} />
              </span>
              Entenda o conceito
            </span>
          </div>
          <div className="relative rounded-[1.5rem] bg-paper/70 p-6 md:col-span-6 md:p-8">
            <ResponseCurve labels className="w-full" />
          </div>
        </Link>
      </section>

      <CtaBand primaryLabel="Agendar consulta" />
    </>
  );
}
