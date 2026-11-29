export type ProcessStep = { title: string; body: string };

/**
 * Etapas numeradas com numerais grandes vazados, ligadas por um fio dourado que se preenche
 * com a rolagem. Cada etapa é um <h3>.
 */
export function ProcessSteps({ steps }: { steps: ProcessStep[] }) {
  return (
    <ol className="relative">
      <span aria-hidden="true" className="inst-rail bottom-12 left-[2.5rem] top-12 hidden sm:block md:left-[3.25rem]">
        <span className="inst-rail__fill" />
      </span>
      {steps.map((s, i) => (
        <li
          key={s.title}
          data-reveal
          className="group relative grid gap-4 border-b border-border/70 py-10 last:border-0 sm:grid-cols-[5rem_1fr] sm:gap-8 md:grid-cols-[6.5rem_1fr]"
        >
          <span
            aria-hidden="true"
            className="numeral-outline relative z-[1] bg-background py-1 text-6xl leading-none transition-colors duration-700 group-hover:text-gold/25 sm:text-center md:text-7xl"
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <div>
            <h3 className="font-serif text-2xl text-foreground md:text-3xl">{s.title}</h3>
            <p className="mt-3 max-w-xl text-lg leading-relaxed text-muted-foreground">{s.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
