import { Badge } from "./ui";
import type { PostStatus } from "@/lib/painel/posts";

export const STATUS_LABEL: Record<PostStatus, string> = {
  published: "Publicado",
  draft: "Rascunho",
  changed: "Alterações não publicadas",
};

export function PostStatusBadge({ status }: { status: PostStatus }) {
  if (status === "published") return <Badge tone="ok" dot>Publicado</Badge>;
  if (status === "changed") return <Badge tone="warn" dot>Alterações não publicadas</Badge>;
  return <Badge tone="draft" dot>Rascunho</Badge>;
}

export function ReviewBadge({ review }: { review: "pendente" | "revisado" }) {
  return review === "revisado" ? <Badge tone="neutral">Revisado</Badge> : <Badge tone="neutral">Revisão pendente</Badge>;
}
