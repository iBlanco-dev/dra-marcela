import { pad2, tone, type InstTone } from "./tones";

export type Step = { title: string; body: string; tone: InstTone };

/** Etapas em cards que se empilham ao rolar (`.stack-card`), cada uma num tom. Cada etapa é um <h3>. */
export function StackSteps({ steps }: { steps: Step[] }) {
  return (
    <ol className="inst-stack">
      {steps.map((s, i) => {
        const t = tone[s.tone];
        return (
          <li key={s.title} className="stack-card mb-5 last:mb-0" style={{ ["--i" as string]: i }}>
            <div
              className={`${t.card} inst-stack__card grid min-h-[17rem] gap-8 rounded-[2rem] p-8 md:grid-cols-[13rem_1fr] md:gap-14 md:p-12`}
            >
              <div className="flex items-start justify-between md:flex-col">
                <span aria-hidden="true" className="display-xl tabular-nums leading-none">
                  {pad2(i + 1)}
                </span>
                <span aria-hidden="true" className={t.chip}>
                  Etapa {i + 1} de {steps.length}
                </span>
              </div>
              <div className="md:self-end">
                <h3 className="display-md text-balance">{s.title}</h3>
                <p className={`mt-4 max-w-xl text-lg leading-relaxed ${t.muted}`}>{s.body}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
