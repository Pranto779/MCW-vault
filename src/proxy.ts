import { NextRequest, NextResponse } from "next/server";

export async function proxy(request: NextRequest) {
  const loginUrl = new URL("/admin/login", request.url);

  try {
    const sessionResponse = await fetch(
      new URL("/api/auth/get-session", request.url),
      {
        headers: {
          cookie: request.headers.get("cookie") ?? "",
        },
        cache: "no-store",
      }
    );

    const session = sessionResponse.ok
      ? await sessionResponse.json()
      : null;

    if (!session) {
      return NextResponse.redirect(loginUrl);
    }
  } catch (error) {
    console.error("Auth check failed:", error);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/dashboard/:path*"],
};
