import { auth } from "@/auth";
import { NextResponse } from "next/server";

export default auth((request) => {
  const isLoggedIn = !!request.auth;

  const isDashboard = request.nextUrl.pathname.startsWith("/dashboard");

  const isLogin = request.nextUrl.pathname === "/login";

  // کاربر مهمان نباید وارد داشبورد شود
  if (isDashboard && !isLoggedIn) {
    const loginUrl = new URL("/login", request.nextUrl);

    loginUrl.searchParams.set("callbackUrl", request.nextUrl.pathname);

    return NextResponse.redirect(loginUrl);
  }

  // کاربر واردشده نیازی به صفحه Login ندارد
  if (isLogin && isLoggedIn) {
    return NextResponse.redirect(new URL("/dashboard", request.nextUrl));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/dashboard/:path*", "admin/:path*", "/login"],
};
