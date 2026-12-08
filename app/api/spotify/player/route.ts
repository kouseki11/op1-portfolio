import { connection, NextRequest, NextResponse } from "next/server";
import { loadRefreshToken } from "@/lib/spotify";

type PlayerAction = "play" | "pause" | "next" | "previous";

const TOKEN_ENDPOINT = "https://accounts.spotify.com/api/token";

async function fetchFreshAccessToken(refreshToken: string): Promise<string | null> {
  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    return null;
  }

  const basic = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");
  const body = new URLSearchParams({
    grant_type: "refresh_token",
    refresh_token: refreshToken,
  });

  const res = await fetch(TOKEN_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Basic ${basic}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: body.toString(),
    cache: "no-store",
  });

  if (!res.ok) {
    return null;
  }

  const data = (await res.json()) as { access_token?: string };
  return data.access_token ?? null;
}

export async function POST(request: NextRequest) {
  await connection();
  const cookieToken = request.cookies.get("spotify_refresh_token")?.value;
  const refreshToken = await loadRefreshToken(cookieToken);

  if (!refreshToken) {
    return NextResponse.json(
      { ok: false, message: "Spotify not connected." },
      { status: 401 }
    );
  }

  let action: PlayerAction = "play";
  try {
    const body = (await request.json()) as { action?: PlayerAction };
    if (body.action && ["play", "pause", "next", "previous"].includes(body.action)) {
      action = body.action;
    }
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const accessToken = await fetchFreshAccessToken(refreshToken);
  if (!accessToken) {
    return NextResponse.json(
      { ok: false, message: "Failed to refresh Spotify access token." },
      { status: 401 }
    );
  }

  const method = action === "play" || action === "pause" ? "PUT" : "POST";
  const endpoint = `https://api.spotify.com/v1/me/player/${action}`;

  const spotifyRes = await fetch(endpoint, {
    method,
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    cache: "no-store",
  });

  if (spotifyRes.status === 204 || spotifyRes.ok) {
    return NextResponse.json({ ok: true, action });
  }

  if (spotifyRes.status === 403 || spotifyRes.status === 401) {
    return NextResponse.json(
      {
        ok: false,
        needsReconnect: true,
        message: "Reconnect Spotify to grant playback control or use Deck Player.",
      },
      { status: spotifyRes.status }
    );
  }

  if (spotifyRes.status === 404) {
    return NextResponse.json(
      {
        ok: false,
        message: "No active Spotify device found. Use Deck Player below.",
      },
      { status: 404 }
    );
  }

  return NextResponse.json(
    { ok: false, message: `Spotify returned status ${spotifyRes.status}.` },
    { status: spotifyRes.status }
  );
}
