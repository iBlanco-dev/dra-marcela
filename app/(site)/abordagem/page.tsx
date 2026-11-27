import Link from "next/link";
import { Breadcrumb, simpleCrumbs } from "@/components/layout/Breadcrumb";
import { PageHero } from "@/components/layout/PageHero";
import { NumberedItem } from "@/components/institutional/NumberedItem";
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

const steps: [string, string][] = [
  [
    "Escuta clínica",
    "A história do paciente é o primeiro exame. Sintomas persistentes, mudanças recentes e tentativas anteriores compõem o mapa inicial.",
  ],
  [
    "Integração de dados",
    "Exames laboratoriais, composição corporal, marcadores metabólicos e hormonais são lidos em conjunto, dentro de uma história.",
  ],
  [
    "Metabolismo e recuperação",
    "Sono, energia, capacidade de recuperação e resposta ao treino informam tanto quanto qualquer resultado isolado.",
  ],
  [
    "Saúde hormonal",
    "Hormônios interpretados dentro da fase de vida, do contexto e dos objetivos — nunca como número isolado.",
  ],
  ["Composição corporal", "Massa muscular, gordura visceral, densidade e função importam mais do que o peso."],
  ["Comportamento e ambiente", "Rotina, sono, alimentação, estresse e vínculos são parte da equação clínica."],
  [
    "Plano individualizado",
    "Um plano construído com o paciente, com metas realistas, revisões periódicas e ajustes ao longo do tempo.",
  ],
  ["Acompanhamento contínuo", "A medicina que me interessa não termina na consulta — ela acompanha a mudança."],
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
      />
      <section className="container-editorial grid md:grid-cols-2 gap-x-16 gap-y-10">
        {steps.map(([title, body], i) => (
          <NumberedItem key={title} index={i} title={title} body={body} />
        ))}
      </section>
      <section className="container-editorial mt-24 flex flex-wrap gap-4">
        <Link
          href="/responsividade-biologica"
          className="rounded-full border border-graphite px-6 py-3 text-xs uppercase tracking-widest text-foreground"
        >
          Responsividade Biológica™
        </Link>
        <Link href="/agendar" className="rounded-full bg-graphite px-6 py-3 text-xs uppercase tracking-widest text-primary-foreground">
          Agendar consulta
        </Link>
      </section>
    </>
  );
}
