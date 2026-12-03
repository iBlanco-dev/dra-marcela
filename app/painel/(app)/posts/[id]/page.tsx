import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostEditor } from "@/components/painel/PostEditor";
import { requireUser } from "@/lib/painel/auth";
import { areaOptions } from "@/lib/painel/areas";
import { getPostForEdit } from "@/lib/painel/posts";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = { title: "Editar post" };

export default async function EditPostPage({ params }: PageProps<"/painel/posts/[id]">) {
  await requireUser();
  const { id } = await params;
  if (!/^article-[a-z0-9-]+$/.test(id)) notFound();
  const [post, areas] = await Promise.all([getPostForEdit(id), areaOptions()]);
  if (!post) notFound();
  // key: ao trocar de post o editor recomeça do zero.
  return <PostEditor key={post.id} post={post} areas={areas} siteUrl={SITE_URL} />;
}
