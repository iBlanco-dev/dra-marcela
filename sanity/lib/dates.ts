/** Data de hoje (AAAA-MM-DD) no fuso de São Paulo — formato dos campos `date` do Sanity. */
export function todayISO(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

/** "AAAA-MM-DD" → "DD/MM/AAAA". */
export function formatBR(value: string | null | undefined): string | null {
  if (!value) return null;
  const [y, m, d] = value.slice(0, 10).split("-");
  return y && m && d ? `${d}/${m}/${y}` : null;
}
