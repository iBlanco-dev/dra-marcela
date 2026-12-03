import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AreaForm } from "@/components/painel/AreaForm";
import { requireUser } from "@/lib/painel/auth";
import { getAreaForEdit } from "@/lib/painel/areas";

export const metadata: Metadata = { title: "Editar área" };

export default async function EditAreaPage({ params }: PageProps<"/painel/areas/[id]">) {
  await requireUser();
  const { id } = await params;
  if (!/^area-[a-z0-9-]+$/.test(id)) notFound();
  const area = await getAreaForEdit(id);
  if (!area) notFound();
  return <AreaForm key={area.id} id={area.id} slug={area.slug} initial={area.data} />;
}
