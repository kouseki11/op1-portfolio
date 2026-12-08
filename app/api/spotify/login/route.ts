import { connection, NextRequest, NextResponse } from "next/server";
import { buildSpotifyAuthorizeUrl } from "@/lib/spotify";

export async function GET(request: NextRequest) {
  await connection();
  const authorizeUrl = buildSpotifyAuthorizeUrl(request.url);
  if (!authorizeUrl) {
    return NextResponse.json(
      { error: "SPOTIFY_CLIENT_ID is not configured in .env" },
      { status: 500 }
    );
  }
  return NextResponse.redirect(authorizeUrl);
}
