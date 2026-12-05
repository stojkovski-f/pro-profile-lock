import { NextResponse, type NextRequest } from "next/server";
import { comingSoon } from "@/lib/flags";

export function proxy(request: NextRequest) {
  if (!comingSoon) return NextResponse.next();

  const { pathname } = request.nextUrl;
  if (pathname.startsWith("/admin") || pathname.startsWith("/coming-soon")) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = "/coming-soon";
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
