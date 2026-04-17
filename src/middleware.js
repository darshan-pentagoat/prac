import { NextResponse } from "next/server";

export function middleware(request) {
  const token = request.cookies.get("token")?.value;
  const pathname = request.nextUrl.pathname;
  const lang = request.headers.get("accept-language");

  console.log(lang, "lang");

  console.log(token, 'token')

  if (!token && pathname === "/") {
    return NextResponse.redirect(
      new URL("/signin", request.url)
    );
  }

  if (token && pathname === "/signin") {
    return NextResponse.redirect(
      new URL("/", request.url)
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/signin"],
};