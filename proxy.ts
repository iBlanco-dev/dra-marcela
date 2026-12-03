import { NextResponse, type NextRequest } from "next/server";
import { readToken, SESSION_COOKIE } from "@/lib/painel/token";

/**
 * Protege o painel: sem sessão válida, /painel/* vai para /painel/entrar.
 * É só a primeira barreira (assinatura e validade do cookie). Cada página e cada ação do
 * painel confere de novo a sessão no servidor (lib/painel/auth.ts), inclusive se o usuário
 * ainda existe e se a senha não foi trocada.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  if (pathname === "/painel/entrar") return NextResponse.next();
  if (readToken(request.cookies.get(SESSION_COOKIE)?.value)) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = "/painel/entrar";
  url.search = pathname === "/painel" ? "" : `?voltar=${encodeURIComponent(pathname + search)}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/painel", "/painel/:path*"],
};
