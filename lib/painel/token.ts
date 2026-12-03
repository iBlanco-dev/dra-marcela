import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Token da sessão do painel (cookie `painel_session`): `<dados base64url>.<assinatura HMAC>`.
 * Sem dependências do Next: usado pelo proxy.ts (checagem rápida de assinatura/validade) e por
 * lib/painel/auth.ts (que também confere o usuário e a versão da sessão no Sanity).
 */

export const SESSION_COOKIE = "painel_session";
export const SESSION_DAYS = 7;

export type SessionPayload = {
  /** _id do usuário (panel.user.<uuid>). */
  uid: string;
  /** Versão da sessão do usuário: trocar a senha incrementa e derruba as sessões antigas. */
  v: number;
  /** Expira em (ms desde 1970). */
  exp: number;
};

function secret(): string | null {
  const s = process.env.PANEL_SESSION_SECRET;
  return s && s.length >= 32 ? s : null;
}

const sign = (data: string, key: string) => createHmac("sha256", key).update(data).digest("base64url");

export function createToken(payload: SessionPayload): string {
  const key = secret();
  if (!key) throw new Error("Defina PANEL_SESSION_SECRET (32+ caracteres) no ambiente.");
  const data = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return `${data}.${sign(data, key)}`;
}

export function readToken(token: string | undefined | null): SessionPayload | null {
  const key = secret();
  if (!key || !token) return null;
  const [data, sig] = token.split(".");
  if (!data || !sig) return null;
  const expected = Buffer.from(sign(data, key));
  const actual = Buffer.from(sig);
  if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) return null;
  try {
    const p = JSON.parse(Buffer.from(data, "base64url").toString()) as SessionPayload;
    if (typeof p.uid !== "string" || typeof p.v !== "number" || typeof p.exp !== "number") return null;
    return p.exp > Date.now() ? p : null;
  } catch {
    return null;
  }
}
