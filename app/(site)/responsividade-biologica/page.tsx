import { Info } from "lucide-react";
import { Breadcrumb, simpleCrumbs } from "@/components/layout/Breadcrumb";
import { PageHero } from "@/components/layout/PageHero";
import { InstHeading } from "@/components/institutional/InstHeading";
import { OutlineCta } from "@/components/institutional/OutlineCta";
import { InnerBox, ReliveCard } from "@/components/institutional/ReliveCard";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { ResponseCurve } from "@/components/ui/ResponseCurve";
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
const pillars: { title: string; body: string; href?: string }[] = [
  { title: "Metabolismo", body: "Como o corpo usa, armazena e disponibiliza energia.", href: "/areas/emagrecimento-e-saude-metabolica" },
  { title: "Recuperação", body: "A capacidade de se refazer depois de esforço, estresse ou adoecimento.", href: "/areas/fadiga" },
  { title: "Sono", body: "O período em que boa parte da reorganização do organismo acontece.", href: "/areas/sono" },
  { title: "Saúde hormonal", body: "Sinais que mudam com a fase de vida e precisam ser lidos em contexto.", href: "/areas/saude-hormonal" },
  { title: "Músculos", body: "Massa e função muscular como reserva para envelhecer com autonomia.", href: "/areas/massa-muscular" },
  { title: "Comportamento", body: "Rotina, alimentação, movimento e a forma de lidar com o estresse." },
  { title: "Ambiente", body: "O contexto em que a vida acontece: trabalho, vínculos, exposições e ritmo." },
];

const pad2 = (n: number) => String(n).padStart(2, "0");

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
        align="center"
        eyebrow="Conceito autoral"
        title={
          <>
            Responsividade <em>Biológica</em>™
          </>
        }
        lead="A capacidade do organismo de responder aos desafios da vida, adaptar-se a eles, recuperar-se após eles e encontrar o caminho de volta ao equilíbrio."
      >
        <div className="w-full">
          <ResponseCurve mode="load" className="mx-auto w-full max-w-4xl opacity-90" />
        </div>
      </PageHero>

      <div className="inst-page pb-4">
        {/* Introdução + o que o corpo precisa saber */}
        <section aria-labelledby="rb-intro" className="container-editorial pt-20 md:pt-28">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <InstHeading
                id="rb-intro"
                eyebrow="A curva de resposta"
                title={
                  <>
                    Saúde não é ficar parado: <em>é conseguir voltar.</em>
                  </>
                }
              />
              <p data-reveal className="inst-body mt-8 max-w-2xl text-lg">
                Um corpo saudável não permanece imóvel ou perfeitamente equilibrado o tempo inteiro. Ele precisa ser capaz de responder,
                adaptar-se, recuperar-se, reorganizar-se, retornar ao equilíbrio, aprender com os estímulos e preservar funcionalidade ao
                longo do tempo.
              </p>
            </div>
            <div data-reveal style={{ ["--d" as string]: "120ms" }} className="lg:col-span-5 lg:pt-4">
              <div className="inst-card p-6 md:p-8">
                <p className="inst-italic text-[1.5rem] text-carvao">O corpo precisa saber.</p>
                <ol className="inst-numlist mt-4 text-[1.02rem] font-light text-cinza">
                  {bodyNeeds.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* A curva — bloco escuro, taupe sobre carvão (decorativa, sem números) */}
        <section aria-labelledby="rb-curva" className="inst-dark mt-24 md:mt-32">
          <figure className="container-editorial py-20 md:py-28">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p data-reveal="fade" className="eyebrow !text-taupe-claro">
                  Uma lente conceitual
                </p>
                <h2 id="rb-curva" data-reveal className="inst-title inst-title--md mt-7">
                  Uma curva, <em>quatro momentos.</em>
                </h2>
              </div>
              <div aria-hidden="true" className="flex flex-wrap gap-2 lg:col-span-5 lg:justify-end">
                <span className="inst-tag">
                  <span className="h-px w-5 bg-taupe-claro" /> Resposta do organismo
                </span>
                <span className="inst-tag">
                  <span className="w-5 border-t border-dashed border-taupe-claro/70" /> Ponto de equilíbrio
                </span>
              </div>
            </div>
            <div aria-hidden="true" className="mt-12 border-y border-creme/10 py-10 md:py-14">
              <ResponseCurve labels className="w-full [&_g]:fill-taupe-claro/80" />
            </div>
            <figcaption className="sr-only">
              Ilustração conceitual: uma linha que desce diante de um desafio, passa por adaptação e recuperação e retorna ao equilíbrio.
            </figcaption>
            <ol data-stagger className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {phases.map((p, i) => (
                <li key={p.t} style={{ ["--i" as string]: i }} className={`inst-box ${i % 2 === 1 ? "inst-box--fill" : ""} p-6`}>
                  <span aria-hidden="true" className="inst-label">
                    Fase {pad2(i + 1)}
                  </span>
                  <h3 className="mt-4 font-display text-[1.45rem] font-bold leading-tight text-creme">{p.t}</h3>
                  <p className="mt-2 text-[0.95rem] font-light leading-relaxed text-creme/75">{p.b}</p>
                </li>
              ))}
            </ol>
          </figure>
        </section>

        {/* Preservada × diminuída */}
        <section aria-label="Responsividade preservada e diminuída" className="container-editorial mt-24 md:mt-32">
          <div className="grid gap-5 lg:grid-cols-2">
            <div data-reveal="left">
              <ReliveCard
                label="Responsividade preservada"
                tag="Equilíbrio"
                titleAs="h2"
                title="Quando a responsividade está preservada"
                boxes={
                  <InnerBox label="O organismo tende a responder melhor a">
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {preserved.map((item) => (
                        <li key={item} className="inst-tag inst-tag--lg">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </InnerBox>
                }
              >
                <p className="text-[1.05rem]">
                  Quando essa capacidade está preservada, o organismo tende a responder melhor à alimentação, ao exercício, ao sono, às
                  mudanças de rotina, aos estímulos hormonais, aos tratamentos e ao próprio envelhecimento.
                </p>
              </ReliveCard>
            </div>
            <div data-reveal="right">
              <ReliveCard
                label="Responsividade diminuída"
                tag="Sinais"
                titleAs="h2"
                title="Quando ela diminui"
                boxes={
                  <InnerBox label="Sinais frequentes" fill>
                    <ul className="mt-2 grid gap-x-6 sm:grid-cols-2">
                      {diminished.map((item) => (
                        <li key={item} className="flex items-start gap-3 border-b border-[#d9cfc2] py-2.5 last:border-b-0 sm:[&:nth-last-child(2)]:border-b-0">
                          <span aria-hidden="true" className="mt-[0.6rem] h-px w-3 shrink-0 bg-taupe" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </InnerBox>
                }
              />
            </div>
          </div>
        </section>

        {/* Pilares — cards Relive */}
        <section aria-labelledby="rb-pilares" className="container-editorial mt-24 md:mt-32">
          <InstHeading
            id="rb-pilares"
            eyebrow="Uma lente, sete dimensões"
            title={
              <>
                O que a Responsividade Biológica™ observa <em>em conjunto.</em>
              </>
            }
            lead="Metabolismo, recuperação, sono, saúde hormonal, músculos, comportamento e ambiente não são lidos isoladamente: é a interação entre eles que interessa."
          />
          <ul data-stagger className="mt-14 grid gap-4 border-t border-[#d9cfc2] pt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5" aria-label="Dimensões observadas">
            {pillars.map((p, i) => (
              <li key={p.title} style={{ ["--i" as string]: i }} className={i === pillars.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""}>
                <ReliveCard
                  label={`Dimensão ${pad2(i + 1)}`}
                  tag={p.href ? "Área de atuação" : undefined}
                  title={p.title}
                  boxes={<InnerBox label="O que observa">{p.body}</InnerBox>}
                  footer={
                    p.href ? (
                      <ButtonLink href={p.href} variant="primary" className="w-full">
                        Ver a área
                      </ButtonLink>
                    ) : undefined
                  }
                />
              </li>
            ))}
            <li className="hidden lg:block" aria-hidden="true">
              <div className="inst-box grid h-full min-h-56 place-items-center p-6">
                <ResponseCurve className="w-full" />
              </div>
            </li>
          </ul>
        </section>

        {/* Aviso conceitual e leitura ampliada */}
        <section aria-label="Aviso e leitura ampliada" className="container-editorial mt-24 md:mt-32">
          <aside data-reveal aria-label="Aviso sobre o conceito" className="inst-box inst-box--fill flex flex-col gap-5 p-6 sm:flex-row md:p-10">
            <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-carvao/30 text-carvao">
              <Info size={18} />
            </span>
            <div>
              <p className="inst-label">Importante</p>
              <p className="mt-3 text-lg font-light leading-relaxed text-carvao-2 md:text-xl">
                A Responsividade Biológica™ é uma estrutura conceitual autoral de organização clínica e educação em saúde. Não representa
                uma especialidade médica, um diagnóstico oficial, um exame validado ou garantia de resultado.
              </p>
            </div>
          </aside>
          <OutlineCta
            className="mt-6"
            title="Seu corpo ainda responde?"
            action={
              <ButtonLink href="/artigos/seu-corpo-ainda-responde" variant="primary">
                Ler o artigo
              </ButtonLink>
            }
          >
            <p>Para uma leitura ampliada do conceito, veja o artigo-pilar</p>
          </OutlineCta>
        </section>

        <CtaBand primaryLabel="Agendar avaliação" />
      </div>
    </>
  );
}
