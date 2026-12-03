import { timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { publishArticle, type PublishInput } from "@/lib/publishing/publish";

/**
 * Publicação automática de artigos: POST /api/publicar
 *
 * Chamado pelo script da planilha do Google (integrations/google-sheets/publicar.gs) ou por
 * qualquer automação (Make, n8n…). Ver docs/PUBLICACAO-AUTOMATICA.md.
 *
 *   Authorization: Bearer <PUBLISH_API_KEY>
 *   Content-Type: application/json
 *   { "titulo", "resumo", "area", "conteudo", "slug"?, "tituloGoogle"?, "descricaoGoogle"?,
 *     "dataPublicacao"?, "condicaoMedica"?, "validarApenas"? }
 *
 * Respostas: 201 publicado · 200 validado (validarApenas) · 401 chave inválida · 409 endereço já
 * existe · 422 conteúdo incompleto (lista em `erros`) · 500 erro de configuração/gravação.
 */

const MAX_BODY_BYTES = 1_000_000;

function json(status: number, body: unknown) {
  return Response.json(body, { status });
}

function isAuthorized(request: Request, key: string) {
  const header = request.headers.get("authorization") ?? "";
  const received = Buffer.from(header.replace(/^Bearer\s+/i, ""));
  const expected = Buffer.from(key);
  return received.length === expected.length && timingSafeEqual(received, expected);
}

export async function POST(request: Request) {
  const key = process.env.PUBLISH_API_KEY;
  if (!key) return json(500, { ok: false, erros: ["PUBLISH_API_KEY não está configurada no servidor."] });
  if (!isAuthorized(request, key)) return json(401, { ok: false, erros: ["Chave de publicação inválida."] });

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return json(400, { ok: false, erros: ["Conteúdo grande demais (máx. 1 MB)."] });
  let input: PublishInput;
  try {
    const data: unknown = JSON.parse(raw);
    if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error();
    input = data as PublishInput;
  } catch {
    return json(400, { ok: false, erros: ["Corpo inválido: envie um JSON com titulo, resumo, area e conteudo."] });
  }

  const result = await publishArticle(input);

  if (result.status === 201 && result.body.ok) {
    // Atualização imediata (sem servir a versão antiga): lista, áreas, sitemap e o próprio artigo.
    revalidateTag("articles", { expire: 0 });
    revalidateTag(`article:${result.body.slug}`, { expire: 0 });
  }

  return json(result.status, result.body);
}
