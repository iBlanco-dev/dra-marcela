import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function HomeHero() {
  return (
    <section className="container-editorial pt-10 md:pt-16">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <div className="lg:col-span-7 order-2 lg:order-1">
          <p className="eyebrow">Dra. Marcela Verbena — Médica CRM-SP 121036</p>
          <h1 className="mt-6 font-serif text-5xl md:text-7xl leading-[1.02] text-foreground">
            Seu corpo <em className="italic text-cocoa">ainda</em> responde?
          </h1>
          <p className="mt-6 max-w-xl text-lg md:text-xl text-muted-foreground leading-relaxed">
            Uma abordagem médica para compreender metabolismo, composição corporal, saúde hormonal, energia, sono e
            envelhecimento.
          </p>
          <p className="mt-4 max-w-xl text-base text-muted-foreground/90 leading-relaxed">
            Nem sempre o problema é falta de esforço. Muitas vezes, é preciso compreender o que mudou na forma como o
            organismo responde.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/agendar"
              className="inline-flex items-center gap-2 rounded-full bg-graphite px-7 py-4 text-xs uppercase tracking-[0.2em] text-primary-foreground hover:bg-cocoa transition-colors"
            >
              Agendar consulta <ArrowRight size={14} />
            </Link>
            <Link
              href="/abordagem"
              className="inline-flex items-center gap-2 rounded-full border border-graphite px-7 py-4 text-xs uppercase tracking-[0.2em] text-foreground hover:bg-graphite hover:text-primary-foreground transition-colors"
            >
              Conheça minha abordagem
            </Link>
          </div>
          <p className="mt-10 text-sm text-muted-foreground">
            Formada em Medicina em 2005 pela UNIMES · Fundadora da Relive Med Clinic
          </p>
        </div>
        <div className="lg:col-span-5 order-1 lg:order-2">
          <div className="relative">
            <div className="absolute -inset-3 border border-gold/40 rounded-sm -z-0" />
            <Image
              src="/images/marcela-portrait.jpg"
              alt="Retrato editorial da Dra. Marcela Verbena"
              width={1280}
              height={1920}
              preload
              fetchPriority="high"
              sizes="(min-width: 1240px) 460px, (min-width: 1024px) 38vw, 100vw"
              className="relative w-full h-[520px] md:h-[640px] object-cover rounded-sm shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
