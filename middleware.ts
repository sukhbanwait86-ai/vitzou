/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
import { NextResponse, type NextRequest } from "next/server";
import { AGREE_COOKIE } from "@/lib/agreement";
import { HQ_COOKIE, verifyHqToken } from "@/lib/auth";

/** Paths that are always reachable without the NDA cookie. */
function isPublicPath(pathname: string): boolean {
  return (
    pathname.startsWith("/gate") ||
    pathname.startsWith("/api/agreement") ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/fonts") ||
    pathname.startsWith("/img") ||
    pathname.startsWith("/og") ||
    pathname === "/favicon.ico" ||
    pathname === "/robots.txt"
  );
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (isPublicPath(pathname)) return NextResponse.next();

  // 1) Confidentiality gate — every route requires a signed NDA cookie.
  const agreed = request.cookies.get(AGREE_COOKIE)?.value;
  if (!agreed) {
    const url = request.nextUrl.clone();
    url.pathname = "/gate";
    if (pathname !== "/") url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  // 2) Staff backend — also requires a valid HQ session.
  if (pathname.startsWith("/hq") && pathname !== "/hq/login") {
    const valid = await verifyHqToken(request.cookies.get(HQ_COOKIE)?.value);
    if (!valid) {
      const url = request.nextUrl.clone();
      url.pathname = "/hq/login";
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
