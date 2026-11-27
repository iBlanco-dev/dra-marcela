import Link from "next/link";
import { Breadcrumb, simpleCrumbs } from "@/components/layout/Breadcrumb";
import { PageHero } from "@/components/layout/PageHero";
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
        eyebrow="Conceito autoral"
        title={
          <>
            Responsividade <em>Biológica</em>™
          </>
        }
        lead="A capacidade do organismo de responder aos desafios da vida, adaptar-se a eles, recuperar-se após eles e encontrar o caminho de volta ao equilíbrio."
      />
      <section className="container-editorial grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7 space-y-6 text-lg text-muted-foreground leading-relaxed">
          <p>
            Um corpo saudável não permanece imóvel ou perfeitamente equilibrado o tempo inteiro. Ele precisa ser capaz de responder,
            adaptar-se, recuperar-se, reorganizar-se, retornar ao equilíbrio, aprender com os estímulos e preservar funcionalidade ao longo
            do tempo.
          </p>
          <p className="text-foreground">
            Quando essa capacidade está preservada, o organismo tende a responder melhor à alimentação, ao exercício, ao sono, às mudanças
            de rotina, aos estímulos hormonais, aos tratamentos e ao próprio envelhecimento.
          </p>
        </div>
        <aside className="lg:col-span-5">
          <div className="border border-border rounded-sm p-6 bg-secondary/40">
            <p className="eyebrow">O corpo precisa saber</p>
            <ul className="mt-4 space-y-2 font-serif text-xl text-foreground">
              {bodyNeeds.map((item) => (
                <li key={item} className="border-b border-border last:border-0 pb-2">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </section>
      <section className="container-editorial mt-20 grid md:grid-cols-2 gap-x-16 gap-y-10">
        <div>
          <h2 className="font-serif text-3xl">Quando a responsividade está preservada</h2>
          <ul className="mt-6 space-y-2 text-muted-foreground">
            {preserved.map((item) => (
              <li key={item} className="border-l-2 border-gold pl-3 text-foreground">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-serif text-3xl">Quando ela diminui</h2>
          <ul className="mt-6 space-y-2 text-muted-foreground">
            {diminished.map((item) => (
              <li key={item} className="border-l-2 border-cocoa pl-3">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="container-editorial mt-24">
        <div className="border border-border rounded-sm p-8 bg-secondary/40 text-sm text-muted-foreground italic max-w-4xl">
          A Responsividade Biológica™ é uma estrutura conceitual autoral de organização clínica e educação em saúde. Não representa uma
          especialidade médica, um diagnóstico oficial, um exame validado ou garantia de resultado.
        </div>
        <p className="mt-10 max-w-4xl text-muted-foreground">
          Para uma leitura ampliada do conceito, veja o artigo-pilar{" "}
          <Link href="/artigos/seu-corpo-ainda-responde" className="text-foreground gold-underline">
            Seu corpo ainda responde?
          </Link>
          .
        </p>
        <Link
          href="/agendar"
          className="mt-10 inline-flex rounded-full bg-graphite px-7 py-4 text-xs uppercase tracking-[0.2em] text-primary-foreground"
        >
          Agendar avaliação
        </Link>
      </section>
    </>
  );
}
