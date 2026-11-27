import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Area } from "@/lib/content";
import { evaluationItems, pad2, responsivenessVerbs, symptoms, thoughts } from "./data";

export function NewLookSection() {
  return (
    <section className="container-editorial mt-28 md:mt-40">
      <div className="grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5">
          <p className="eyebrow">Um novo olhar</p>
          <h2 className="mt-5 font-serif text-3xl md:text-5xl leading-tight">
            Talvez você não esteja fazendo tudo errado.
          </h2>
        </div>
        <div className="lg:col-span-7 lg:pt-4 space-y-6 text-lg text-muted-foreground leading-relaxed">
          <p>
            Você pode estar seguindo a dieta, treinando, usando medicamentos e tentando melhorar seu sono. Ainda assim,
            o peso não muda, a energia não volta e o corpo parece cada vez menos responsivo.
          </p>
          <p className="text-foreground">
            Meu trabalho começa pela investigação daquilo que pode estar interferindo nessa resposta.
          </p>
        </div>
      </div>
    </section>
  );
}

export function SymptomsSection() {
  return (
    <section className="mt-28 md:mt-40 bg-secondary/50 border-y border-border">
      <div className="container-editorial py-20 md:py-28">
        <div className="max-w-3xl">
          <p className="eyebrow">Sintomas que se acumulam</p>
          <h2 className="mt-5 font-serif text-3xl md:text-5xl leading-tight">O que mudou no seu corpo?</h2>
        </div>
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
          {symptoms.map((s) => (
            <div
              key={s}
              className="bg-secondary/30 hover:bg-background transition-colors p-6 min-h-[120px] flex items-end"
            >
              <span className="text-base md:text-lg text-foreground font-serif">{s}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ConceptSection() {
  return (
    <section className="container-editorial mt-28 md:mt-40">
      <div className="grid lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-6">
          <Image
            src="/images/marcela-stool.png"
            alt="Dra. Marcela Verbena em ensaio editorial"
            width={1086}
            height={1448}
            sizes="(min-width: 1240px) 572px, (min-width: 1024px) 46vw, 100vw"
            className="w-full h-auto object-cover rounded-sm"
          />
        </div>
        <div className="lg:col-span-6 lg:sticky lg:top-28">
          <p className="eyebrow">Conceito autoral</p>
          <h2 className="mt-5 font-serif text-3xl md:text-5xl leading-tight">
            Um corpo saudável é um corpo capaz de <em>responder</em>.
          </h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            A <strong className="text-foreground">Responsividade Biológica™</strong> é a capacidade do organismo de
            responder aos desafios da vida, adaptar-se a eles, recuperar-se após eles e encontrar o caminho de volta ao
            equilíbrio.
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-3 text-sm">
            {responsivenessVerbs.map((v) => (
              <li key={v} className="border-l-2 border-gold pl-3 text-foreground">
                {v}
              </li>
            ))}
          </ul>
          <Link
            href="/responsividade-biologica"
            className="mt-10 inline-flex items-center gap-2 text-sm text-foreground gold-underline"
          >
            Entenda o conceito completo <ArrowRight size={14} />
          </Link>
          <p className="mt-8 text-xs text-muted-foreground italic max-w-md">
            A Responsividade Biológica™ é uma estrutura conceitual autoral de organização clínica e educação em saúde.
            Não representa uma especialidade médica, um diagnóstico oficial, um exame validado ou garantia de resultado.
          </p>
        </div>
      </div>
    </section>
  );
}

export function EvaluationSection() {
  return (
    <section className="container-editorial mt-28 md:mt-40">
      <div className="max-w-4xl">
        <p className="eyebrow">Avaliação</p>
        <h2 className="mt-5 font-serif text-3xl md:text-5xl leading-tight">
          A medicina não deve olhar apenas para o que você tem.
        </h2>
        <p className="mt-4 font-serif italic text-2xl md:text-3xl text-cocoa">
          Ela também precisa compreender como seu corpo responde.
        </p>
      </div>
      <div className="mt-14 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-6">
        {evaluationItems.map((item, i) => (
          <div key={item} className="border-t border-border pt-4">
            <span className="eyebrow text-[0.65rem]">{pad2(i)}</span>
            <p className="mt-1 font-serif text-xl text-foreground">{item}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function AreasSection({ areas }: { areas: Pick<Area, "slug" | "title">[] }) {
  return (
    <section className="container-editorial mt-28 md:mt-40">
      <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
        <div>
          <p className="eyebrow">Áreas de interesse e acompanhamento</p>
          <h2 className="mt-5 font-serif text-3xl md:text-5xl leading-tight max-w-2xl">
            Minhas principais áreas de interesse clínico.
          </h2>
        </div>
        <Link href="/areas-de-atuacao" className="text-sm text-foreground gold-underline">
          Ver todas as áreas
        </Link>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border">
        {areas.map((a) => (
          <Link
            key={a.slug}
            href={`/areas/${a.slug}`}
            className="group bg-background p-8 hover:bg-secondary/40 transition-colors flex items-center justify-between gap-6"
          >
            <span className="font-serif text-xl text-foreground">{a.title}</span>
            <ArrowRight
              size={16}
              className="text-muted-foreground group-hover:translate-x-1 group-hover:text-foreground transition-all"
            />
          </Link>
        ))}
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section className="container-editorial mt-28 md:mt-40">
      <div className="grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5">
          <Image
            src="/images/marcela-office.jpg"
            alt="Dra. Marcela Verbena estudando na Relive Med Clinic"
            width={1080}
            height={1920}
            sizes="(min-width: 1240px) 470px, (min-width: 1024px) 38vw, 100vw"
            className="w-full h-auto object-cover rounded-sm"
          />
        </div>
        <div className="lg:col-span-7">
          <p className="eyebrow">Conheça a Dra. Marcela</p>
          <h2 className="mt-5 font-serif text-3xl md:text-5xl leading-tight">
            Uma médica com uma pergunta que orientou toda a sua trajetória.
          </h2>
          <div className="mt-6 space-y-5 text-lg text-muted-foreground leading-relaxed">
            <p>
              A Dra. Marcela Verbena é médica, formada em 2005 pela Universidade Metropolitana de Santos — UNIMES,
              fundadora e diretora médica da Relive Med Clinic.
            </p>
            <p>
              Ao longo de sua trajetória, passou a investigar por que algumas pessoas respondem bem às mudanças de
              alimentação, exercício e tratamentos, enquanto outras permanecem estagnadas mesmo se esforçando.
            </p>
            <p>
              Essa inquietação deu origem à Responsividade Biológica™, estrutura conceitual que integra metabolismo,
              recuperação, saúde hormonal, sono, músculos, inflamação, comportamento e estilo de vida.
            </p>
          </div>
          <Link href="/sobre" className="mt-8 inline-flex items-center gap-2 text-sm text-foreground gold-underline">
            Conheça minha história <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function ThoughtsSection() {
  return (
    <section className="mt-28 md:mt-40 bg-graphite text-primary-foreground">
      <div className="container-editorial py-20 md:py-28">
        <p className="eyebrow text-champagne/70">Meu pensamento</p>
        <h2 className="mt-5 font-serif text-3xl md:text-5xl leading-tight max-w-3xl">
          Ideias que orientam a forma como eu escuto, avalio e acompanho.
        </h2>
        <div className="mt-14 grid md:grid-cols-2 gap-x-16 gap-y-10">
          {thoughts.map((t, i) => (
            <div key={t} className="border-t border-primary-foreground/15 pt-6">
              <span className="eyebrow text-champagne/60">{pad2(i)}</span>
              <p className="mt-3 font-serif text-2xl md:text-3xl italic">{t}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaSection() {
  return (
    <section className="container-editorial mt-28 md:mt-40">
      <div className="relative overflow-hidden rounded-sm border border-border bg-secondary/60 p-10 md:p-20">
        <div className="max-w-3xl">
          <p className="eyebrow">Solicite uma avaliação</p>
          <h2 className="mt-5 font-serif text-3xl md:text-5xl leading-tight">
            Você não precisa aceitar como normal um corpo que deixou de responder.
          </h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Uma avaliação médica individualizada pode ajudar a compreender seus sintomas, sua história e os fatores que
            precisam ser priorizados.
          </p>
          <Link
            href="/agendar"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-graphite px-8 py-4 text-xs uppercase tracking-[0.2em] text-primary-foreground hover:bg-cocoa transition-colors"
          >
            Solicitar agendamento <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
