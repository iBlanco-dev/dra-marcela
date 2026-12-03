"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { changeOwnPasswordAction, updateProfileAction } from "@/app/painel/actions";
import { Button, Card, Field, inputCls, Toast } from "./ui";

export function AccountForm({ name: initialName, email: initialEmail }: { name: string; email: string }) {
  const router = useRouter();
  const [name, setName] = useState(initialName);
  const [email, setEmail] = useState(initialEmail);
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState<null | "profile" | "password">(null);
  const [toast, setToast] = useState<{ msg: string; tone: "ok" | "error" } | null>(null);

  const saveProfile = async () => {
    setBusy("profile");
    const res = await updateProfileAction({ name, email });
    setBusy(null);
    if (!res.ok) return setToast({ msg: res.error, tone: "error" });
    setToast({ msg: "Dados atualizados.", tone: "ok" });
    router.refresh();
  };

  const changePassword = async () => {
    if (next !== confirm) return setToast({ msg: "A confirmação não confere com a nova senha.", tone: "error" });
    setBusy("password");
    const res = await changeOwnPasswordAction({ current, next });
    setBusy(null);
    if (res && !res.ok) setToast({ msg: res.error, tone: "error" });
  };

  return (
    <div className="grid max-w-4xl gap-6 lg:grid-cols-2">
      <Card title="Seus dados">
        <div className="space-y-4">
          <Field label="Nome" htmlFor="me-name">
            <input id="me-name" className={inputCls} value={name} onChange={(e) => setName(e.target.value)} />
          </Field>
          <Field label="E-mail (login)" htmlFor="me-email">
            <input id="me-email" type="email" className={inputCls} value={email} onChange={(e) => setEmail(e.target.value)} />
          </Field>
          <Button variant="primary" loading={busy === "profile"} disabled={name === initialName && email === initialEmail} onClick={saveProfile}>
            Salvar
          </Button>
        </div>
      </Card>
      <Card title="Trocar senha" description="Depois de trocar, você entra de novo com a senha nova (e sai de outros dispositivos).">
        <div className="space-y-4">
          <Field label="Senha atual" htmlFor="pw-cur">
            <input id="pw-cur" type="password" autoComplete="current-password" className={inputCls} value={current} onChange={(e) => setCurrent(e.target.value)} />
          </Field>
          <Field label="Nova senha" htmlFor="pw-new" hint="Pelo menos 8 caracteres.">
            <input id="pw-new" type="password" autoComplete="new-password" className={inputCls} value={next} onChange={(e) => setNext(e.target.value)} />
          </Field>
          <Field label="Confirme a nova senha" htmlFor="pw-conf">
            <input id="pw-conf" type="password" autoComplete="new-password" className={inputCls} value={confirm} onChange={(e) => setConfirm(e.target.value)} />
          </Field>
          <Button variant="primary" loading={busy === "password"} disabled={!current || next.length < 8 || !confirm} onClick={changePassword}>
            Trocar senha
          </Button>
        </div>
      </Card>
      <Toast message={toast?.msg ?? null} tone={toast?.tone} onDone={() => setToast(null)} />
    </div>
  );
}
