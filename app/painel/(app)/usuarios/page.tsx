import type { Metadata } from "next";
import { UsersManager } from "@/components/painel/UsersManager";
import { PageTitle } from "@/components/painel/ui";
import { requireUser } from "@/lib/painel/auth";
import { listUsers } from "@/lib/painel/users";

export const metadata: Metadata = { title: "Usuários" };

export default async function UsersPage() {
  const me = await requireUser();
  const users = await listUsers();
  return (
    <>
      <PageTitle title="Usuários" description="Pessoas com acesso ao painel. Todas podem criar, editar e publicar posts." />
      <UsersManager users={users} meId={me._id} />
    </>
  );
}
