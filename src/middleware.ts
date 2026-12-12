import { NextResponse, type NextRequest } from "next/server";
import { PRIVATE_PATHS } from "@/lib/site";

/** Hlavná adresa aplikácie. Ostatné produkčné adresy sa sem presmerujú. */
const CANONICAL_HOST = "poznamosti.sk";
const REDIRECT_HOSTS = new Set(["www.poznamosti.sk", "poznamosti.blackpitt.workers.dev"]);

export function middleware(request: NextRequest) {
  const host = request.headers.get("host")?.toLowerCase();
  if (host && REDIRECT_HOSTS.has(host)) {
    const url = new URL(request.nextUrl.pathname + request.nextUrl.search, `https://${CANONICAL_HOST}`);
    return NextResponse.redirect(url, 308);
  }
  const response = NextResponse.next();
  // Súkromné časti: zákaz indexovania aj pre roboty, ktoré ignorujú robots.txt.
  const path = request.nextUrl.pathname;
  if (PRIVATE_PATHS.some((p) => path === p.replace(/\/$/, "") || path.startsWith(p))) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  }
  return response;
}

export const config = {
  // Statické súbory nechaj tak, presmerovanie stačí na stránkach a API.
  matcher: ["/((?!_next/static|_next/image|icons/|favicon.ico|sw.js|manifest.webmanifest).*)"],
};
