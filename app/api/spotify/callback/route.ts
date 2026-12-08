import { connection, NextRequest, NextResponse } from "next/server";
import { exchangeCodeForRefreshToken } from "@/lib/spotify";

export async function GET(request: NextRequest) {
  await connection();
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const error = url.searchParams.get("error");

  if (error || !code) {
    return NextResponse.redirect(new URL("/?spotify=error", request.url));
  }

  const refreshToken = await exchangeCodeForRefreshToken(code, request.url);
  if (!refreshToken) {
    return NextResponse.redirect(new URL("/?spotify=failed", request.url));
  }

  const response = NextResponse.redirect(new URL("/?spotify=connected", request.url));
  response.cookies.set("spotify_refresh_token", refreshToken, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });
  return response;
}
