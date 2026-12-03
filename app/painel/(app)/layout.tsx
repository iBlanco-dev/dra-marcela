import { PanelNav } from "@/components/painel/PanelNav";
import { requireUser } from "@/lib/painel/auth";

/** Casca das telas do painel: menu + conteúdo. Sem sessão → /painel/entrar. */
export default async function PanelAppLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  return (
    <div className="lg:flex">
      <PanelNav userName={user.name} />
      <main className="min-w-0 flex-1 px-4 pb-24 pt-6 md:px-8 lg:px-12 lg:pt-10">
        <div className="mx-auto max-w-[78rem]">{children}</div>
      </main>
    </div>
  );
}
