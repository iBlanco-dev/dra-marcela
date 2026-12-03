"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Copy, KeyRound, Trash2, UserPlus } from "lucide-react";
import { createUserAction, deleteUserAction, resetPasswordAction } from "@/app/painel/actions";
import type { PublicUser } from "@/lib/painel/users";
import { Badge, Button, Field, inputCls, Modal, Toast } from "./ui";

const when = (iso?: string | null) =>
  iso
    ? new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "America/Sao_Paulo" }).format(new Date(iso))
    : "nunca";

export function UsersManager({ users, meId }: { users: PublicUser[]; meId: string }) {
  const router = useRouter();
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  const [secret, setSecret] = useState<{ who: string; email: string; password: string } | null>(null);
  const [removing, setRemoving] = useState<PublicUser | null>(null);
  const [toast, setToast] = useState<{ msg: string; tone: "ok" | "error" } | null>(null);

  const add = async () => {
    setBusy("add");
    const res = await createUserAction({ name, email });
    setBusy(null);
    if (!res.ok) return setToast({ msg: res.error, tone: "error" });
    setAdding(false);
    setName("");
    setEmail("");
    setSecret({ who: res.user.name, email: res.user.email, password: res.password });
    router.refresh();
  };

  const reset = async (u: PublicUser) => {
    setBusy(u._id);
    const res = await resetPasswordAction(u._id);
    setBusy(null);
    if (!res.ok) return setToast({ msg: res.error, tone: "error" });
    setSecret({ who: u.name, email: u.email, password: res.password });
  };

  const remove = async () => {
    if (!removing) return;
    setBusy(removing._id);
    const res = await deleteUserAction(removing._id);
    setBusy(null);
    setRemoving(null);
    if (!res.ok) return setToast({ msg: res.error, tone: "error" });
    setToast({ msg: "Usuário removido.", tone: "ok" });
    router.refresh();
  };

  return (
    <>
      <div className="mb-4 flex justify-end">
        <Button variant="primary" icon={<UserPlus size={15} />} onClick={() => setAdding(true)}>
          Adicionar usuário
        </Button>
      </div>
      <ul className="overflow-hidden rounded-[1.5rem] bg-paper ring-1 ring-forest/[0.07]">
        {users.map((u) => (
          <li key={u._id} className="flex flex-wrap items-center gap-4 border-b border-forest/[0.06] px-5 py-4 last:border-0 md:px-6">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-sage-soft font-display text-forest">
              {u.name.trim().charAt(0).toUpperCase()}
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex items-center gap-2 font-medium">
                {u.name} {u._id === meId && <Badge>Você</Badge>}
              </span>
              <span className="block truncate text-sm text-forest/55">{u.email}</span>
              <span className="block text-xs text-forest/45">Último acesso: {when(u.lastLoginAt)}</span>
            </span>
            {u._id !== meId && (
              <span className="flex gap-2">
                <Button size="sm" icon={<KeyRound size={14} />} loading={busy === u._id} onClick={() => reset(u)}>
                  Nova senha
                </Button>
                <Button size="sm" variant="danger" icon={<Trash2 size={14} />} onClick={() => setRemoving(u)}>
                  Remover
                </Button>
              </span>
            )}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-forest/55">Para trocar a sua própria senha, use “Minha conta” no menu.</p>

      <Modal
        open={adding}
        onClose={() => setAdding(false)}
        title="Adicionar usuário"
        footer={
          <>
            <Button variant="ghost" onClick={() => setAdding(false)}>
              Cancelar
            </Button>
            <Button variant="primary" loading={busy === "add"} disabled={!name.trim() || !email.trim()} onClick={add}>
              Adicionar
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <Field label="Nome" htmlFor="u-name">
            <input id="u-name" className={inputCls} value={name} onChange={(e) => setName(e.target.value)} autoFocus />
          </Field>
          <Field label="E-mail" htmlFor="u-email" hint="É o login da pessoa. Uma senha provisória será criada e mostrada uma única vez.">
            <input id="u-email" type="email" className={inputCls} value={email} onChange={(e) => setEmail(e.target.value)} />
          </Field>
        </div>
      </Modal>

      <Modal
        open={secret !== null}
        onClose={() => setSecret(null)}
        title="Senha provisória"
        footer={
          <Button variant="primary" onClick={() => setSecret(null)}>
            Pronto, anotei
          </Button>
        }
      >
        {secret && (
          <div className="space-y-4">
            <p>
              Envie para <strong className="font-medium text-forest">{secret.who}</strong> por um canal privado. Ela não aparecerá de novo
              (se perder, gere outra). A pessoa pode trocá-la em “Minha conta”.
            </p>
            <div className="rounded-xl bg-mist p-4 text-sm">
              <p>
                Endereço: <span className="font-medium text-forest">{typeof window !== "undefined" ? `${window.location.origin}/painel` : "/painel"}</span>
              </p>
              <p>
                E-mail: <span className="font-medium text-forest">{secret.email}</span>
              </p>
              <p className="flex items-center gap-2">
                Senha: <code className="rounded-lg bg-paper px-2 py-1 font-mono text-base text-forest">{secret.password}</code>
                <button
                  type="button"
                  className="inline-flex items-center gap-1 text-xs text-forest/60 hover:text-forest"
                  onClick={() => navigator.clipboard.writeText(secret.password).then(() => setToast({ msg: "Senha copiada.", tone: "ok" }))}
                >
                  <Copy size={13} /> Copiar
                </button>
              </p>
            </div>
          </div>
        )}
      </Modal>

      <Modal
        open={removing !== null}
        onClose={() => setRemoving(null)}
        title="Remover usuário?"
        footer={
          <>
            <Button variant="ghost" onClick={() => setRemoving(null)}>
              Cancelar
            </Button>
            <Button variant="danger" loading={busy === removing?._id} onClick={remove}>
              Remover
            </Button>
          </>
        }
      >
        <p>{removing?.name} perderá o acesso ao painel imediatamente. Os posts não são afetados.</p>
      </Modal>

      <Toast message={toast?.msg ?? null} tone={toast?.tone} onDone={() => setToast(null)} />
    </>
  );
}
