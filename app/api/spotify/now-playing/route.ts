import { connection, NextRequest, NextResponse } from "next/server";
import { getSpotifyNowPlaying } from "@/lib/spotify";

export async function GET(request: NextRequest) {
  await connection();
  const url = new URL(request.url);
  const fresh = url.searchParams.get("fresh") === "1";
  const cookieToken = request.cookies.get("spotify_refresh_token")?.value;
  const track = await getSpotifyNowPlaying(cookieToken);

  return NextResponse.json(track, {
    status: 200,
    headers: {
      "Cache-Control": fresh
        ? "no-store"
        : "public, s-maxage=30, stale-while-revalidate=60",
    },
  });
}
