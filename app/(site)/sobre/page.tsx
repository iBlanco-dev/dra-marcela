import Image from "next/image";
import Link from "next/link";
import { Breadcrumb, simpleCrumbs } from "@/components/layout/Breadcrumb";
import { PageHero } from "@/components/layout/PageHero";
import { NumberedItem } from "@/components/institutional/NumberedItem";
import { JsonLd } from "@/components/seo/JsonLd";
import { clinicNode, graph, ids, physicianNode, webPageNode, websiteNode } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

const PATH = "/sobre";

export const metadata = buildMetadata({
  title: "Dra. Marcela Verbena | Médica e Fundadora da Relive",
  description:
    "Conheça a trajetória, a visão médica e os conceitos desenvolvidos pela Dra. Marcela Verbena, fundadora da Relive Med Clinic.",
  path: PATH,
  ogTitle: "Sobre a Dra. Marcela Verbena",
  ogDescription: "Formada em Medicina em 2005 pela UNIMES. Fundadora da Relive Med Clinic.",
  // O original usa marcela-stool.png declarando 1200×630; aqui as dimensões reais.
  image: { url: "/images/marcela-stool.png", width: 1086, height: 1448, alt: "Retrato da Dra. Marcela Verbena" },
});

const chapters = [
  {
    t: "Formação médica",
    b: "Formada em Medicina em 2005 pela Universidade Metropolitana de Santos — UNIMES. Inscrita no CRM-SP sob o número 121036.",
  },
  {
    t: "Início da carreira",
    b: "Os primeiros anos foram marcados pela escuta de pacientes com sintomas persistentes, dificuldade de emagrecimento, perda de energia e queda de vitalidade — sinais que não se explicavam por um único exame.",
  },
  {
    t: "Evolução da visão clínica",
    b: "A prática clínica levou Marcela a integrar áreas antes tratadas de forma isolada: metabolismo, hormônios, sono, composição corporal, recuperação, comportamento e ambiente.",
  },
  {
    t: "Fundação da Relive",
    b: "A Relive Med Clinic nasceu como o lugar onde essa forma de olhar para o paciente pôde ganhar estrutura, tecnologia e continuidade.",
  },
  {
    t: "Construção da Responsividade Biológica™",
    b: "A pergunta que orientou toda a trajetória — o que determina a capacidade do organismo de responder? — deu origem a uma estrutura conceitual autoral que hoje organiza sua leitura clínica.",
  },
  {
    t: "Atuação atual",
    b: "Realiza atendimentos presenciais na Relive Med Clinic, em Campinas, com foco em avaliação médica individualizada, saúde metabólica, composição corporal, saúde hormonal e longevidade.",
  },
  {
    t: "Visão de futuro",
    b: "Ampliar a Responsividade Biológica™ como referência de linguagem em saúde, longevidade e recuperação funcional.",
  },
  {
    t: "Compromisso com ciência e individualização",
    b: "Cada paciente é uma história. Nenhum protocolo substitui a escuta, o raciocínio clínico e o acompanhamento contínuo.",
  },
];

export default function SobrePage() {
  return (
    <>
      <JsonLd
        data={graph(
          physicianNode(),
          webPageNode({
            path: PATH,
            name: "Sobre a Dra. Marcela Verbena",
            type: "ProfilePage",
            extra: { about: { "@id": ids.doctor }, mainEntity: { "@id": ids.doctor } },
          }),
          websiteNode(),
          clinicNode(),
        )}
      />
      <Breadcrumb items={simpleCrumbs("Sobre", PATH)} />
      <PageHero
        eyebrow="Sobre Marcela Verbena"
        title={
          <>
            Mais do que tratar doenças, quero <em>compreender</em> como o corpo responde.
          </>
        }
        lead="Médica — CRM-SP 121036 · Fundadora e diretora médica da Relive Med Clinic."
      />
      <section className="container-editorial grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <Image
            src="/images/marcela-stool.png"
            alt="Retrato da Dra. Marcela Verbena"
            width={1086}
            height={1448}
            sizes="(min-width: 1024px) 460px, 100vw"
            className="w-full h-auto object-cover rounded-sm"
            loading="eager"
            fetchPriority="high"
          />
        </div>
        <div className="lg:col-span-7 space-y-5 text-lg text-muted-foreground leading-relaxed">
          <p>
            A Dra. Marcela Verbena é médica, formada em Medicina em 2005 pela Universidade Metropolitana de Santos — UNIMES, inscrita no
            CRM-SP sob o número 121036.
          </p>
          <p>É fundadora e diretora médica da Relive Med Clinic, localizada em Campinas.</p>
          <p>
            Sua trajetória clínica foi marcada pelo acompanhamento de pacientes que apresentavam sintomas persistentes, dificuldade de
            emagrecimento, perda de energia, alterações hormonais e redução de qualidade de vida, mesmo após diferentes tentativas de
            tratamento.
          </p>
          <p className="text-foreground font-serif italic text-2xl">
            Essa experiência a levou a formular uma pergunta: o que determina a capacidade do organismo de responder?
          </p>
          <p>
            A partir dessa investigação, desenvolveu o conceito de Responsividade Biológica™, utilizado como uma lente para observar a
            interação entre metabolismo, recuperação, sono, saúde hormonal, músculos, comportamento e ambiente.
          </p>
        </div>
      </section>
      <section className="container-editorial mt-24">
        <p className="eyebrow">Trajetória</p>
        <h2 className="mt-4 font-serif text-3xl md:text-4xl">Capítulos que constroem uma médica.</h2>
        <div className="mt-12 grid md:grid-cols-2 gap-x-12 gap-y-10">
          {chapters.map((c, i) => (
            <NumberedItem key={c.t} index={i} title={c.t} body={c.b} />
          ))}
        </div>
      </section>
      <section className="container-editorial mt-24">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <Image
              src="/images/marcela-office.jpg"
              alt="Dra. Marcela em atividade clínica"
              width={1080}
              height={1920}
              sizes="(min-width: 1024px) 570px, 100vw"
              className="w-full h-auto rounded-sm"
            />
          </div>
          <div className="lg:col-span-6">
            <p className="eyebrow">Próximo passo</p>
            <h2 className="mt-4 font-serif text-3xl md:text-4xl">Uma consulta pensada para escutar sua história — não apenas seus exames.</h2>
            <Link
              href="/agendar"
              className="mt-8 inline-flex rounded-full bg-graphite px-7 py-4 text-xs uppercase tracking-[0.2em] text-primary-foreground"
            >
              Agendar consulta
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
