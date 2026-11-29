import { Breadcrumb, simpleCrumbs } from "@/components/layout/Breadcrumb";
import { PageHero } from "@/components/layout/PageHero";
import { InstHeading } from "@/components/institutional/InstHeading";
import { OutlineCta } from "@/components/institutional/OutlineCta";
import { InnerBox, ReliveCard } from "@/components/institutional/ReliveCard";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { ResponseCurve } from "@/components/ui/ResponseCurve";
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

/** Etapas (texto original) + rótulo curto da tag (texto novo — docs/redesign/copy-institucional.md). */
const steps: { title: string; body: string; tag: string }[] = [
  {
    title: "Escuta clínica",
    tag: "História",
    body: "A história do paciente é o primeiro exame. Sintomas persistentes, mudanças recentes e tentativas anteriores compõem o mapa inicial.",
  },
  {
    title: "Integração de dados",
    tag: "Exames",
    body: "Exames laboratoriais, composição corporal, marcadores metabólicos e hormonais são lidos em conjunto, dentro de uma história.",
  },
  {
    title: "Metabolismo e recuperação",
    tag: "Energia",
    body: "Sono, energia, capacidade de recuperação e resposta ao treino informam tanto quanto qualquer resultado isolado.",
  },
  {
    title: "Saúde hormonal",
    tag: "Hormônios",
    body: "Hormônios interpretados dentro da fase de vida, do contexto e dos objetivos — nunca como número isolado.",
  },
  { title: "Composição corporal", tag: "Corpo", body: "Massa muscular, gordura visceral, densidade e função importam mais do que o peso." },
  { title: "Comportamento e ambiente", tag: "Rotina", body: "Rotina, sono, alimentação, estresse e vínculos são parte da equação clínica." },
  {
    title: "Plano individualizado",
    tag: "Plano",
    body: "Um plano construído com o paciente, com metas realistas, revisões periódicas e ajustes ao longo do tempo.",
  },
  { title: "Acompanhamento contínuo", tag: "Continuidade", body: "A medicina que me interessa não termina na consulta — ela acompanha a mudança." },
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

const pad2 = (n: number) => String(n).padStart(2, "0");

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
        variant="dark"
        image={{ src: "/images/marcela-portrait.jpg", alt: "Retrato editorial da Dra. Marcela Verbena" }}
        eyebrow="Minha abordagem"
        title={
          <>
            Compreender antes <em>de prescrever.</em>
          </>
        }
        lead="Cada avaliação começa pela pergunta que orienta toda a minha prática: como seu corpo está respondendo hoje?"
      >
        <ButtonLink href="#metodo" variant="light">
          Conheça as oito etapas
        </ButtonLink>
        <ButtonLink href="/agendar" variant="ghost-light" arrow={false}>
          Agendar consulta
        </ButtonLink>
      </PageHero>

      <div className="inst-page pb-4">
        {/* O método — cards Relive */}
        <section id="metodo" aria-labelledby="abordagem-metodo" className="container-editorial scroll-mt-28 pt-20 md:pt-28">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
            <div className="lg:col-span-7">
              <InstHeading
                id="abordagem-metodo"
                eyebrow="O método"
                title={
                  <>
                    Oito movimentos <em>de uma mesma consulta.</em>
                  </>
                }
                lead="Não é uma sequência rígida nem um protocolo pronto: são as camadas que, juntas, permitem entender como o seu corpo está respondendo agora."
              />
            </div>
            <div data-reveal="scale" className="hidden lg:col-span-5 lg:block">
              <ImageSlot
                id="abordagem-mesa-consulta"
                suggestion="Mesa do consultório vista de cima: prontuário aberto, exames impressos marcados a lápis, caneta e xícara de chá; luz natural da manhã, tons claros, lente 35 mm."
                alt="Mesa de consultório com prontuário e exames organizados para uma avaliação médica individualizada"
                aspect="4/3"
                tone="cream"
                sizes="(min-width: 1024px) 38vw, 100vw"
                frameClassName="inst-photo"
              />
            </div>
          </div>

          <ol data-stagger className="mt-14 grid gap-4 border-t border-[#d9cfc2] pt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {steps.map((s, i) => (
              <li key={s.title} style={{ ["--i" as string]: i }}>
                <ReliveCard label={`Etapa ${pad2(i + 1)}`} tag={s.tag} title={s.title}>
                  <p>{s.body}</p>
                </ReliveCard>
              </li>
            ))}
          </ol>
        </section>

        {/* O que avaliamos — bloco escuro */}
        <section aria-labelledby="abordagem-avaliamos" className="inst-dark mt-24 md:mt-32">
          <div className="container-editorial py-20 md:py-28">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <p data-reveal="fade" className="eyebrow !text-taupe-claro">
                  O que avaliamos
                </p>
                <h2
                  id="abordagem-avaliamos"
                  data-reveal
                  className="mt-8 font-sans text-[clamp(1.9rem,3.4vw,3rem)] font-light leading-[1.15] tracking-[-0.01em] text-creme"
                >
                  Uma leitura em conjunto, nunca um número isolado.
                </h2>
                <p data-reveal style={{ ["--d" as string]: "120ms" }} className="inst-italic mt-6 max-w-md text-[clamp(1.2rem,1.7vw,1.45rem)] leading-snug text-taupe-claro">
                  {DESCRIPTION}
                </p>
              </div>
              <ul data-stagger className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
                {dimensions.map((d, i) => (
                  <li key={d.t} style={{ ["--i" as string]: i }} className={`inst-box ${i % 3 === 0 ? "inst-box--fill" : ""} p-5 md:p-6`}>
                    <p className="inst-label">{pad2(i + 1)}</p>
                    <h3 className="mt-3 font-display text-[1.3rem] font-bold leading-tight text-creme">{d.t}</h3>
                    <p className="mt-2 text-[0.95rem] font-light leading-relaxed text-creme/75">{d.b}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Ponte para o conceito */}
        <section aria-label="A lente por trás do método" className="container-editorial mt-24 md:mt-32">
          <OutlineCta
            title="Responsividade Biológica™"
            action={
              <ButtonLink href="/responsividade-biologica" variant="primary">
                Entenda o conceito
              </ButtonLink>
            }
          >
            <p className="inst-label mb-4">A lente por trás do método</p>
            <p>
              A estrutura conceitual autoral que organiza essa leitura clínica: a capacidade do organismo de responder, adaptar-se e
              recuperar-se.
            </p>
            <div aria-hidden="true" className="mt-6 max-w-xl">
              <InnerBox label="A curva de resposta" fill>
                <ResponseCurve labels className="mt-2 w-full" />
              </InnerBox>
            </div>
          </OutlineCta>
        </section>

        <CtaBand primaryLabel="Agendar consulta" />
      </div>
    </>
  );
}
