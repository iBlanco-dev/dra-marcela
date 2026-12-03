import type { Metadata } from "next";
import { AccountForm } from "@/components/painel/AccountForm";
import { PageTitle } from "@/components/painel/ui";
import { requireUser } from "@/lib/painel/auth";

export const metadata: Metadata = { title: "Minha conta" };

export default async function AccountPage() {
  const me = await requireUser();
  return (
    <>
      <PageTitle title="Minha conta" />
      <AccountForm name={me.name} email={me.email} />
    </>
  );
}
