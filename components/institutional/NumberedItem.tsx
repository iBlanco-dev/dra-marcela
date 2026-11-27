/** Item numerado (01, 02…) usado nas listas de /sobre e /abordagem — markup idêntico ao original. */
export function NumberedItem({ index, title, body }: { index: number; title: string; body: string }) {
  return (
    <div className="border-t border-border pt-5">
      <span className="eyebrow text-[0.65rem]">{String(index + 1).padStart(2, "0")}</span>
      <h3 className="mt-2 font-serif text-2xl text-foreground">{title}</h3>
      <p className="mt-3 text-muted-foreground leading-relaxed">{body}</p>
    </div>
  );
}
