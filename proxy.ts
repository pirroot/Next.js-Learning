import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  if (pathname === "/admin")
    return NextResponse.redirect(new URL("/admin/dashboard", request.url));

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
