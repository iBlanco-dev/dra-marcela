import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { PostList } from "@/components/painel/PostList";
import { PageTitle } from "@/components/painel/ui";
import { requireUser } from "@/lib/painel/auth";
import { areaOptions } from "@/lib/painel/areas";
import { listPosts } from "@/lib/painel/posts";
import { createPostAction } from "../../actions";

export const metadata: Metadata = { title: "Posts" };

export default async function PostsPage({ searchParams }: PageProps<"/painel/posts">) {
  await requireUser();
  const [posts, areas, sp] = await Promise.all([listPosts(), areaOptions(), searchParams]);
  const pick = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : "");
  return (
    <>
      <PageTitle
        title="Posts"
        description="Todos os artigos do blog. Clique em um post para editar, revisar ou publicar."
        actions={
          <form action={createPostAction}>
            <button className="inline-flex h-10 items-center gap-2 rounded-full bg-moss px-4 text-sm font-medium text-cream hover:bg-forest">
              <Plus size={16} aria-hidden="true" />
              Novo post
            </button>
          </form>
        }
      />
      <PostList
        posts={posts}
        areas={areas}
        initial={{ status: pick("status"), review: pick("revisao"), area: pick("area"), q: pick("q") }}
      />
    </>
  );
}
