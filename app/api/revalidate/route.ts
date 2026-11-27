import { createHmac, timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";

/**
 * Webhook do Sanity → revalidação por tag.
 *
 * Configuração no Sanity (manage → API → Webhooks):
 *  - URL: <NEXT_PUBLIC_SITE_URL>/api/revalidate, método POST, "Trigger on": create/update/delete
 *  - Filtro: _type in ["article", "area", "siteSettings", "author", "cluster"]
 *  - Projection: { _type, "slug": slug.current }
 *  - Secret: o mesmo valor de SANITY_REVALIDATE_SECRET
 *
 * Assinatura (mesmo formato de `@sanity/webhook`): header
 * `sanity-webhook-signature: t=<timestamp>,v1=<base64url(HMAC-SHA256(secret, `${t}.${rawBody}`))>`.
 *
 * Tags usadas pela app (lib/content/index.ts): "areas", "articles", "area:<slug>", "article:<slug>".
 */

const SIGNATURE_HEADER = "sanity-webhook-signature";
const ALL_TAGS = ["articles", "areas"] as const;
/** Mesmo atraso do `parseBody` do next-sanity: dá tempo para a Content Lake/CDN ficar consistente. */
const CONSISTENCY_DELAY_MS = 3000;

type WebhookBody = { _type: string; slug: string | null };

function json(status: number, body: Record<string, unknown>) {
  return Response.json(body, { status });
}

function sign(secret: string, timestamp: string, payload: string) {
  return createHmac("sha256", secret)
    .update(`${timestamp}.${payload}`)
    .digest("base64")
    .replace(/=+$/, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

function parseSignatureHeader(header: string): { timestamp: string; signature: string } | null {
  const parts = Object.fromEntries(
    header.split(",").map((part) => {
      const i = part.indexOf("=");
      return i === -1 ? [part.trim(), ""] : [part.slice(0, i).trim(), part.slice(i + 1).trim()];
    }),
  );
  const timestamp = parts.t;
  const signature = parts.v1;
  if (!timestamp || !signature || !/^\d+$/.test(timestamp)) return null;
  return { timestamp, signature };
}

function isValidSignature(rawBody: string, header: string | null, secret: string) {
  if (!header) return false;
  const parsed = parseSignatureHeader(header);
  if (!parsed) return false;
  const expected = Buffer.from(sign(secret, parsed.timestamp, rawBody));
  const received = Buffer.from(parsed.signature);
  return expected.length === received.length && timingSafeEqual(expected, received);
}

function parseBody(rawBody: string): WebhookBody | null {
  try {
    const data: unknown = JSON.parse(rawBody);
    if (!data || typeof data !== "object") return null;
    const { _type, slug } = data as Record<string, unknown>;
    if (typeof _type !== "string" || !_type) return null;
    if (slug !== undefined && slug !== null && typeof slug !== "string") return null;
    return { _type, slug: slug ?? null };
  } catch {
    return null;
  }
}

function tagsFor({ _type, slug }: WebhookBody): string[] | null {
  switch (_type) {
    case "article":
      return slug ? ["articles", `article:${slug}`] : ["articles"];
    case "area":
      return slug ? ["areas", `area:${slug}`] : ["areas"];
    case "siteSettings":
    case "author":
    case "cluster":
      return [...ALL_TAGS];
    default:
      return null;
  }
}

export async function POST(request: Request) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    return json(500, {
      revalidated: false,
      message: "SANITY_REVALIDATE_SECRET não está configurado no ambiente do servidor.",
    });
  }

  const rawBody = await request.text();

  if (!isValidSignature(rawBody, request.headers.get(SIGNATURE_HEADER), secret)) {
    return json(401, { revalidated: false, message: "Assinatura inválida." });
  }

  const body = parseBody(rawBody);
  if (!body) {
    return json(400, {
      revalidated: false,
      message: 'Body inválido: esperado JSON { "_type": string, "slug": string | null }.',
    });
  }

  const tags = tagsFor(body);
  if (!tags) {
    return json(200, { revalidated: false, message: `Tipo "${body._type}" não afeta o site.`, tags: [] });
  }

  await new Promise((resolve) => setTimeout(resolve, CONSISTENCY_DELAY_MS));
  for (const tag of tags) revalidateTag(tag, "max");

  return json(200, { revalidated: true, tags, now: Date.now() });
}
