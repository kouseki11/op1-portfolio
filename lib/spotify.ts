import { existsSync, readFileSync, writeFileSync } from "fs";
import path from "path";
import { getCloudflareContext } from "@opennextjs/cloudflare";

export interface SpotifyTrackSummary {
  trackId: string | null;
  title: string;
  artist: string;
  album: string;
  albumImageUrl: string | null;
  songUrl: string;
}

export interface SpotifyNowPlaying extends SpotifyTrackSummary {
  hasClientCredentials: boolean;
  connected: boolean;
  isPlaying: boolean;
  source: "currently-playing" | "recently-played" | "fallback";
  playedAt?: string;
  recentTracks: SpotifyTrackSummary[];
}

const TOKEN_ENDPOINT = "https://accounts.spotify.com/api/token";
const AUTHORIZE_ENDPOINT = "https://accounts.spotify.com/authorize";
const NOW_PLAYING_ENDPOINT = "https://api.spotify.com/v1/me/player/currently-playing";
const RECENTLY_PLAYED_ENDPOINT = "https://api.spotify.com/v1/me/player/recently-played?limit=10";
const TOKEN_FILE = path.join(process.cwd(), ".spotify-token.json");
const KV_KEY = "spotify_refresh_token";

let memoryRefreshToken: string | null = null;

interface SpotifyKVBinding {
  get: (key: string) => Promise<string | null>;
  put: (key: string, value: string) => Promise<void>;
}

async function getSpotifyKV(): Promise<SpotifyKVBinding | null> {
  try {
    const ctx = await getCloudflareContext({ async: true });
    const env = ctx.env as unknown as { SPOTIFY_KV?: SpotifyKVBinding };
    return env.SPOTIFY_KV ?? null;
  } catch {
    return null;
  }
}

interface SpotifyTrackPayload {
  id?: string;
  name: string;
  artists: Array<{ name: string }>;
  album: {
    name: string;
    images: Array<{ url: string }>;
  };
  external_urls: {
    spotify: string;
  };
}

function baseFallback(hasClientCredentials: boolean, connected: boolean): SpotifyNowPlaying {
  return {
    hasClientCredentials,
    connected,
    isPlaying: false,
    source: "fallback",
    trackId: null,
    title: connected ? "No Active Playback" : "Tactile Signal (Standby)",
    artist: connected ? "Spotify Idle" : "OP-1 Tape Deck",
    album: connected ? "Play a track on Spotify" : "Connect Spotify to sync live",
    albumImageUrl: null,
    songUrl: "https://open.spotify.com",
    recentTracks: [],
  };
}

export function getSpotifyRedirectUri(requestUrl: string): string {
  if (process.env.SPOTIFY_REDIRECT_URI) {
    return process.env.SPOTIFY_REDIRECT_URI;
  }
  const url = new URL(requestUrl);
  return `${url.origin}/api/spotify/callback`;
}

export function buildSpotifyAuthorizeUrl(requestUrl: string): string | null {
  const clientId = process.env.SPOTIFY_CLIENT_ID;
  if (!clientId) {
    return null;
  }
  const params = new URLSearchParams({
    client_id: clientId,
    response_type: "code",
    redirect_uri: getSpotifyRedirectUri(requestUrl),
    scope:
      "user-read-currently-playing user-read-recently-played user-read-playback-state user-modify-playback-state",
    show_dialog: "true",
  });
  return `${AUTHORIZE_ENDPOINT}?${params.toString()}`;
}

export async function saveRefreshToken(refreshToken: string): Promise<void> {
  memoryRefreshToken = refreshToken;
  const kv = await getSpotifyKV();
  if (kv) {
    try {
      await kv.put(KV_KEY, refreshToken);
    } catch {
      // Ignore KV write errors and fall through.
    }
  }
  try {
    writeFileSync(
      TOKEN_FILE,
      JSON.stringify({ refresh_token: refreshToken, updated_at: new Date().toISOString() }, null, 2),
      "utf-8"
    );
  } catch {
    // Read-only filesystem fallback: KV + memory + httpOnly cookie still hold the token.
  }
}

export async function loadRefreshToken(cookieToken?: string): Promise<string | null> {
  if (memoryRefreshToken) {
    return memoryRefreshToken;
  }
  const kv = await getSpotifyKV();
  if (kv) {
    try {
      const kvToken = await kv.get(KV_KEY);
      if (kvToken) {
        memoryRefreshToken = kvToken;
        return kvToken;
      }
    } catch {
      // Ignore KV read errors and fall through.
    }
  }
  try {
    if (existsSync(TOKEN_FILE)) {
      const raw = readFileSync(TOKEN_FILE, "utf-8");
      const parsed = JSON.parse(raw) as { refresh_token?: string };
      if (parsed.refresh_token) {
        memoryRefreshToken = parsed.refresh_token;
        return parsed.refresh_token;
      }
    }
  } catch {
    // Ignore malformed or unreadable token file.
  }
  if (cookieToken) {
    memoryRefreshToken = cookieToken;
    return cookieToken;
  }
  return process.env.SPOTIFY_REFRESH_TOKEN ?? null;
}

export async function exchangeCodeForRefreshToken(
  code: string,
  requestUrl: string
): Promise<string | null> {
  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    return null;
  }

  const basic = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");
  const body = new URLSearchParams({
    grant_type: "authorization_code",
    code,
    redirect_uri: getSpotifyRedirectUri(requestUrl),
  });

  const response = await fetch(TOKEN_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Basic ${basic}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: body.toString(),
    cache: "no-store",
  });

  if (!response.ok) {
    return null;
  }

  const data = (await response.json()) as { refresh_token?: string };
  if (data.refresh_token) {
    await saveRefreshToken(data.refresh_token);
    return data.refresh_token;
  }
  return null;
}

function toSummary(track: SpotifyTrackPayload): SpotifyTrackSummary {
  return {
    trackId: track.id ?? null,
    title: track.name,
    artist: track.artists.map((a) => a.name).join(", "),
    album: track.album.name,
    albumImageUrl: track.album.images[0]?.url ?? null,
    songUrl: track.external_urls.spotify,
  };
}

function mapTrack(
  track: SpotifyTrackPayload,
  isPlaying: boolean,
  source: "currently-playing" | "recently-played",
  recentTracks: SpotifyTrackSummary[],
  playedAt?: string
): SpotifyNowPlaying {
  return {
    hasClientCredentials: true,
    connected: true,
    isPlaying,
    source,
    ...toSummary(track),
    playedAt,
    recentTracks,
  };
}

async function getAccessToken(
  clientId: string,
  clientSecret: string,
  refreshToken: string
): Promise<string | null> {
  const basic = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");
  const body = new URLSearchParams({
    grant_type: "refresh_token",
    refresh_token: refreshToken,
  });

  const response = await fetch(TOKEN_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Basic ${basic}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: body.toString(),
    cache: "no-store",
  });

  if (!response.ok) {
    return null;
  }

  const data = (await response.json()) as {
    access_token?: string;
    refresh_token?: string;
  };
  if (data.refresh_token) {
    await saveRefreshToken(data.refresh_token);
  }
  return data.access_token ?? null;
}

export async function getSpotifyNowPlaying(
  cookieToken?: string
): Promise<SpotifyNowPlaying> {
  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
  const hasClientCredentials = Boolean(clientId && clientSecret);

  if (!clientId || !clientSecret) {
    return baseFallback(false, false);
  }

  const refreshToken = await loadRefreshToken(cookieToken);
  if (!refreshToken) {
    return baseFallback(true, false);
  }

  try {
    const accessToken = await getAccessToken(clientId, clientSecret, refreshToken);
    if (!accessToken) {
      return baseFallback(true, false);
    }

    const nowPlayingRes = await fetch(NOW_PLAYING_ENDPOINT, {
      headers: { Authorization: `Bearer ${accessToken}` },
      cache: "no-store",
    });

    const recentRes = await fetch(RECENTLY_PLAYED_ENDPOINT, {
      headers: { Authorization: `Bearer ${accessToken}` },
      cache: "no-store",
    });

    const recentTracks: SpotifyTrackSummary[] = [];
    let latestRecent: { track?: SpotifyTrackPayload; played_at?: string } | undefined;

    if (recentRes.ok) {
      const recentPayload = (await recentRes.json()) as {
        items?: Array<{
          track?: SpotifyTrackPayload;
          played_at?: string;
        }>;
      };
      latestRecent = recentPayload.items?.[0];
      const seen = new Set<string>();
      for (const item of recentPayload.items ?? []) {
        if (item.track?.id && !seen.has(item.track.id)) {
          seen.add(item.track.id);
          recentTracks.push(toSummary(item.track));
        }
      }
    }

    if (nowPlayingRes.status === 200) {
      const payload = (await nowPlayingRes.json()) as {
        is_playing?: boolean;
        item?: SpotifyTrackPayload;
      };
      if (payload.item) {
        const currentSummary = toSummary(payload.item);
        const merged = [
          currentSummary,
          ...recentTracks.filter((t) => t.trackId !== currentSummary.trackId),
        ];
        return mapTrack(
          payload.item,
          Boolean(payload.is_playing),
          "currently-playing",
          merged
        );
      }
    }

    if (latestRecent?.track) {
      return mapTrack(
        latestRecent.track,
        false,
        "recently-played",
        recentTracks,
        latestRecent.played_at
      );
    }

    return baseFallback(true, true);
  } catch {
    return baseFallback(hasClientCredentials, true);
  }
}
