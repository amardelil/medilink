import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, getAdminSecret, verifySessionToken } from "@/lib/admin-session";

export async function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === "/admin/login") return NextResponse.next();
  const secret = getAdminSecret();
  const valid = secret !== null && (await verifySessionToken(request.cookies.get(SESSION_COOKIE)?.value, secret));
  if (valid) return NextResponse.next();
  return NextResponse.redirect(new URL("/admin/login", request.url));
}

export const config = { matcher: ["/admin/:path*"] };