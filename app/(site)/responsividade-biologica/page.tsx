import Link from "next/link";
import { ArrowUpRight, Info } from "lucide-react";
import { Breadcrumb, simpleCrumbs } from "@/components/layout/Breadcrumb";
import { PageHero } from "@/components/layout/PageHero";
import { BentoTiles, type Tile } from "@/components/institutional/BentoTiles";
import { pad2 } from "@/components/institutional/tones";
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
const pillars: Tile[] = [
  {
    title: "Metabolismo",
    body: "Como o corpo usa, armazena e disponibiliza energia.",
    href: "/areas/emagrecimento-e-saude-metabolica",
    tone: "moss",
    span: "md:col-span-3",
  },
  {
    title: "Recuperação",
    body: "A capacidade de se refazer depois de esforço, estresse ou adoecimento.",
    href: "/areas/fadiga",
    tone: "paper",
    span: "md:col-span-3",
  },
  { title: "Sono", body: "O período em que boa parte da reorganização do organismo acontece.", href: "/areas/sono", tone: "sage", span: "md:col-span-2" },
  {
    title: "Saúde hormonal",
    body: "Sinais que mudam com a fase de vida e precisam ser lidos em contexto.",
    href: "/areas/saude-hormonal",
    tone: "blush",
    span: "md:col-span-2",
  },
  {
    title: "Músculos",
    body: "Massa e função muscular como reserva para envelhecer com autonomia.",
    href: "/areas/massa-muscular",
    tone: "forest",
    span: "md:col-span-2",
  },
  { title: "Comportamento", body: "Rotina, alimentação, movimento e a forma de lidar com o estresse.", tone: "paper", span: "md:col-span-3" },
  { title: "Ambiente", body: "O contexto em que a vida acontece: trabalho, vínculos, exposições e ritmo.", tone: "clay", span: "md:col-span-3" },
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
      />

      {/* Introdução — bento texto + o que o corpo precisa saber */}
      <section aria-labelledby="rb-intro" className="container-editorial mt-16 md:mt-24">
        <div className="bento">
          <div data-reveal className="card-soft p-8 md:col-span-4 md:p-12">
            <span className="tag tag-dot">A curva de resposta</span>
            <h2 id="rb-intro" className="display-lg mt-6 text-balance text-forest">
              Saúde não é ficar parado: é conseguir <em className="text-clay">voltar</em>.
            </h2>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Um corpo saudável não permanece imóvel ou perfeitamente equilibrado o tempo inteiro. Ele precisa ser capaz de responder,
              adaptar-se, recuperar-se, reorganizar-se, retornar ao equilíbrio, aprender com os estímulos e preservar funcionalidade ao longo
              do tempo.
            </p>
          </div>
          <div data-reveal style={{ ["--d" as string]: "120ms" }} className="card-sage p-8 md:col-span-2 md:p-10">
            <p className="text-sm font-medium text-forest/75">O corpo precisa saber</p>
            <ul data-stagger className="mt-6 flex flex-wrap gap-2">
              {bodyNeeds.map((item, i) => (
                <li
                  key={item}
                  style={{ ["--i" as string]: i }}
                  className="rounded-full bg-paper px-4 py-2.5 text-base font-medium text-forest shadow-[0_8px_20px_-14px_rgba(10,30,20,0.4)]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* A curva como data-viz premium (decorativa, sem números) */}
      <section aria-labelledby="rb-curva" className="container-editorial mt-6 md:mt-8">
        <figure data-reveal="scale" className="section-dark relative overflow-hidden rounded-[2rem] p-6 md:rounded-[2.75rem] md:p-12">
          <span aria-hidden="true" className="orb orb-clay left-[30%] top-[30%] h-80 w-80 opacity-25" />
          <div className="relative flex flex-wrap items-center justify-between gap-4">
            <h2 id="rb-curva" className="display-md">
              Uma curva, quatro <em className="text-clay-soft">momentos</em>.
            </h2>
            <div aria-hidden="true" className="flex flex-wrap gap-2">
              <span className="tag tag-dark">
                <span className="h-0.5 w-5 rounded-full bg-clay" /> Resposta do organismo
              </span>
              <span className="tag tag-dark">
                <span className="h-0.5 w-5 rounded-full border-t border-dashed border-cream/50" /> Ponto de equilíbrio
              </span>
            </div>
          </div>
          <div aria-hidden="true" className="inst-dots relative mt-8 rounded-[1.5rem] bg-cream/[0.04] px-2 py-8 md:mt-10 md:px-8 md:py-12">
            <ResponseCurve className="w-full" />
          </div>
          <figcaption className="sr-only">
            Ilustração conceitual: uma linha que desce diante de um desafio, passa por adaptação e recuperação e retorna ao equilíbrio.
          </figcaption>
          <ol data-stagger className="relative mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {phases.map((p, i) => (
              <li key={p.t} style={{ ["--i" as string]: i }} className="glass-dark rounded-[1.5rem] p-6">
                <span aria-hidden="true" className="tag tag-dark">
                  Fase {pad2(i + 1)}
                </span>
                <h3 className="display-md mt-5">{p.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/75">{p.b}</p>
              </li>
            ))}
          </ol>
        </figure>
      </section>

      {/* Preservada × diminuída — sálvia vs terracota */}
      <section className="container-editorial mt-24 md:mt-32">
        <div className="bento">
          <div data-reveal="left" className="card-sage relative overflow-hidden p-8 md:col-span-3 md:p-12">
            <span className="tag">Responsividade preservada</span>
            <h2 className="display-md mt-6 text-forest">Quando a responsividade está preservada</h2>
            <p className="mt-5 text-lg leading-relaxed text-forest/85">
              Quando essa capacidade está preservada, o organismo tende a responder melhor à alimentação, ao exercício, ao sono, às mudanças de
              rotina, aos estímulos hormonais, aos tratamentos e ao próprio envelhecimento.
            </p>
            <ul data-stagger className="mt-8 flex flex-wrap gap-2">
              {preserved.map((item, i) => (
                <li key={item} style={{ ["--i" as string]: i }} className="rounded-full bg-paper px-4 py-2 text-sm font-medium text-forest">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal="right" className="inst-clay-deep relative overflow-hidden rounded-[1.75rem] p-8 md:col-span-3 md:p-12">
            <span aria-hidden="true" className="orb orb-blush -bottom-24 -right-24 h-72 w-72 opacity-40" />
            <span className="tag tag-dark relative">Responsividade diminuída</span>
            <h2 className="display-md relative mt-6">Quando ela diminui</h2>
            <ul data-stagger className="relative mt-8 grid gap-2 sm:grid-cols-2">
              {diminished.map((item, i) => (
                <li key={item} style={{ ["--i" as string]: i }} className="flex items-start gap-3 rounded-[1rem] bg-cream/10 px-4 py-3 text-cream">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-clay-soft" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Pilares — bento */}
      <section className="container-editorial mt-24 md:mt-32">
        <SectionHeading
          eyebrow="Uma lente, sete dimensões"
          title={
            <>
              O que a Responsividade Biológica™ observa em <em className="text-clay">conjunto</em>.
            </>
          }
          lead="Metabolismo, recuperação, sono, saúde hormonal, músculos, comportamento e ambiente não são lidos isoladamente: é a interação entre eles que interessa."
        />
        <div className="mt-12">
          <BentoTiles items={pillars} label="Dimensões observadas" />
        </div>
      </section>

      {/* Aviso conceitual e leitura ampliada */}
      <section className="container-editorial mt-24 md:mt-32">
        <div className="bento">
          <aside
            data-reveal
            aria-label="Aviso sobre o conceito"
            className="card-soft flex flex-col gap-6 border-2 border-clay/40 p-8 sm:flex-row md:col-span-4 md:p-12"
          >
            <span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-clay text-cream">
              <Info size={22} />
            </span>
            <div>
              <p className="tag tag-clay">Importante</p>
              <p className="mt-4 text-lg leading-relaxed text-forest md:text-xl">
                A Responsividade Biológica™ é uma estrutura conceitual autoral de organização clínica e educação em saúde. Não representa uma
                especialidade médica, um diagnóstico oficial, um exame validado ou garantia de resultado.
              </p>
            </div>
          </aside>
          <Link
            href="/artigos/seu-corpo-ainda-responde"
            data-reveal
            style={{ ["--d" as string]: "120ms" }}
            className="group card-moss lift flex flex-col justify-between gap-8 p-8 outline-none focus-visible:ring-2 focus-visible:ring-clay md:col-span-2 md:p-10"
          >
            <p className="text-cream/80">Para uma leitura ampliada do conceito, veja o artigo-pilar</p>
            <p className="display-md">Seu corpo ainda responde?</p>
            <span className="inline-flex items-center gap-3 font-medium">
              <span aria-hidden="true" className="arrow-dot bg-cream text-forest">
                <ArrowUpRight size={16} />
              </span>
              Ler o artigo
            </span>
          </Link>
        </div>
      </section>

      <CtaBand primaryLabel="Agendar avaliação" />
    </>
  );
}
