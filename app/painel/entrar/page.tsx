import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { BrandMark } from "@/components/layout/BrandMark";
import { currentUser } from "@/lib/painel/auth";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Entrar" };

export default async function EntrarPage({ searchParams }: PageProps<"/painel/entrar">) {
  if (await currentUser()) redirect("/painel");
  const sp = await searchParams;
  const voltar = typeof sp.voltar === "string" ? sp.voltar : "";
  const senhaAlterada = sp.senha === "alterada";

  return (
    <main className="relative grid min-h-dvh place-items-center overflow-hidden px-5 py-16">
      <span aria-hidden="true" className="orb orb-sage -left-32 -top-32 h-96 w-96 opacity-50" />
      <span aria-hidden="true" className="orb orb-blush -bottom-40 -right-24 h-[28rem] w-[28rem] opacity-60" />
      <div className="relative w-full max-w-sm">
        <div className="mb-8 flex items-center gap-3">
          <BrandMark />
          <div className="leading-tight">
            <p className="font-display text-lg tracking-[-0.02em]">Dra. Marcela Verbena</p>
            <p className="text-sm text-forest/55">Painel do site</p>
          </div>
        </div>
        <div className="rounded-[1.75rem] bg-paper p-7 shadow-[0_40px_90px_-50px_rgba(26,24,22,0.5)] ring-1 ring-forest/[0.06]">
          <h1 className="font-display text-2xl tracking-[-0.03em]">Entrar</h1>
          {senhaAlterada && (
            <p className="mt-3 rounded-xl bg-[#e6ebdf] px-3.5 py-2.5 text-sm text-[#3f4c35]">
              Senha alterada. Entre com a nova senha.
            </p>
          )}
          <LoginForm voltar={voltar} />
        </div>
        <p className="mt-6 text-center text-xs text-forest/45">Esqueceu a senha? Peça a quem administra o painel para redefinir.</p>
      </div>
    </main>
  );
}
