"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Disc3,
  ExternalLink,
  Headphones,
  Pause,
  Play,
  Radio,
  RefreshCw,
  SkipBack,
  SkipForward,
} from "lucide-react";
import type { SpotifyNowPlaying } from "@/lib/spotify";
import { playMechanicalClick } from "@/lib/sound";

interface SpotifyDeckProps {
  soundEnabled: boolean;
}

interface SpotifyEmbedController {
  loadUri: (uri: string) => void;
  play: () => void;
  pause: () => void;
  togglePlay: () => void;
  destroy: () => void;
  addListener: (
    event: "playback_update",
    cb: (e: { data: { isPaused: boolean; position: number; duration: number } }) => void
  ) => void;
}

interface SpotifyIFrameAPI {
  createController: (
    element: HTMLElement,
    options: { uri: string; width?: string | number; height?: string | number },
    callback: (controller: SpotifyEmbedController) => void
  ) => void;
}

declare global {
  interface Window {
    onSpotifyIframeApiReady?: (api: SpotifyIFrameAPI) => void;
    __spotifyIFrameAPI?: SpotifyIFrameAPI;
  }
}

const EQ_HEIGHTS = [
  [0.3, 0.9, 0.45, 0.75],
  [0.85, 0.35, 0.95, 0.5],
  [0.4, 0.8, 0.35, 0.9],
  [0.95, 0.5, 0.8, 0.4],
  [0.5, 0.9, 0.45, 0.85],
];

export function SpotifyDeck({ soundEnabled }: SpotifyDeckProps) {
  const [track, setTrack] = useState<SpotifyNowPlaying | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [showEmbed, setShowEmbed] = useState(false);
  const [embedPlaying, setEmbedPlaying] = useState(false);
  const [embedReady, setEmbedReady] = useState(false);
  const [playerNotice, setPlayerNotice] = useState<string | null>(null);
  const [needsReconnect, setNeedsReconnect] = useState(false);

  const embedContainerRef = useRef<HTMLDivElement>(null);
  const controllerRef = useRef<SpotifyEmbedController | null>(null);
  const currentUriRef = useRef<string | null>(null);
  const localOverrideRef = useRef(false);
  const embedPlayingRef = useRef(false);

  const fetchSignal = useCallback(async (manual = false) => {
    if (manual) {
      setRefreshing(true);
      localOverrideRef.current = false;
    }
    try {
      const endpoint = manual
        ? `/api/spotify/now-playing?fresh=1&t=${Date.now()}`
        : "/api/spotify/now-playing";
      const res = await fetch(endpoint, {
        cache: "no-store",
      });
      if (res.ok) {
        const data = (await res.json()) as SpotifyNowPlaying;
        if (!manual && !data.isPlaying && (localOverrideRef.current || embedPlayingRef.current)) {
          return;
        }
        if (data.isPlaying) {
          localOverrideRef.current = false;
        }
        setTrack(data);
      }
    } catch {
      // Keep last known track state on transient network failure.
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    async function loadInitial() {
      try {
        const res = await fetch("/api/spotify/now-playing", {
          cache: "no-store",
        });
        if (res.ok && active) {
          const data = (await res.json()) as SpotifyNowPlaying;
          setTrack(data);
        }
      } catch {
        // Keep fallback state if fetch fails.
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void loadInitial();
    const interval = setInterval(() => {
      void fetchSignal(false);
    }, 30000);

    return () => {
      active = false;
      clearInterval(interval);
    };
  }, [fetchSignal]);

  useEffect(() => {
    const trackId = track?.trackId;
    if (!trackId || !embedContainerRef.current) {
      return;
    }

    const uri = `spotify:track:${trackId}`;
    if (controllerRef.current) {
      if (currentUriRef.current !== uri) {
        currentUriRef.current = uri;
        controllerRef.current.loadUri(uri);
      }
      return;
    }

    const initController = (api: SpotifyIFrameAPI) => {
      if (!embedContainerRef.current || controllerRef.current) {
        return;
      }
      currentUriRef.current = uri;
      api.createController(
        embedContainerRef.current,
        { uri, width: "100%", height: 80 },
        (controller) => {
          controllerRef.current = controller;
          setEmbedReady(true);
          controller.addListener("playback_update", (e) => {
            const playing = !e.data.isPaused;
            embedPlayingRef.current = playing;
            setEmbedPlaying(playing);
          });
        }
      );
    };

    if (window.__spotifyIFrameAPI) {
      initController(window.__spotifyIFrameAPI);
      return;
    }

    window.onSpotifyIframeApiReady = (api) => {
      window.__spotifyIFrameAPI = api;
      initController(api);
    };

    if (!document.querySelector('script[src="https://open.spotify.com/embed/iframe-api/v1"]')) {
      const script = document.createElement("script");
      script.src = "https://open.spotify.com/embed/iframe-api/v1";
      script.async = true;
      document.body.appendChild(script);
    }
  }, [track?.trackId]);

  const handlePlayPause = () => {
    playMechanicalClick(soundEnabled, "thock");
    setPlayerNotice(null);

    if (controllerRef.current && embedReady) {
      setShowEmbed(true);
      controllerRef.current.togglePlay();
      return;
    }

    if (track?.trackId) {
      setShowEmbed(true);
      setPlayerNotice("Deck player loading, click Play again.");
      return;
    }

    setPlayerNotice("Connect Spotify first to load a track.");
  };

  const handleSkip = async (action: "next" | "previous") => {
    playMechanicalClick(soundEnabled, "thock");
    setPlayerNotice(null);
    setNeedsReconnect(false);

    const cycleLocalDeck = () => {
      const list = track?.recentTracks ?? [];
      if (list.length <= 1 || !track) {
        setPlayerNotice("No active Spotify app; only 1 recent track available.");
        return;
      }
      const currentIdx = list.findIndex((t) => t.trackId === track.trackId);
      const delta = action === "next" ? 1 : -1;
      const nextIdx =
        currentIdx === -1
          ? 0
          : (currentIdx + delta + list.length) % list.length;
      const nextTrack = list[nextIdx];
      localOverrideRef.current = true;
      setTrack({
        ...track,
        ...nextTrack,
        isPlaying: false,
        source: "recently-played",
      });
      if (nextTrack.trackId && controllerRef.current && embedReady) {
        currentUriRef.current = `spotify:track:${nextTrack.trackId}`;
        controllerRef.current.loadUri(`spotify:track:${nextTrack.trackId}`);
        controllerRef.current.play();
        setShowEmbed(true);
      }
    };

    try {
      const res = await fetch("/api/spotify/player", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        needsReconnect?: boolean;
      };
      if (!res.ok || !data.ok) {
        if (res.status === 404) {
          cycleLocalDeck();
          return;
        }
        setPlayerNotice(data.message ?? "Remote skip needs an active Spotify app.");
        setNeedsReconnect(Boolean(data.needsReconnect));
        return;
      }
      window.setTimeout(() => {
        void fetchSignal(true);
      }, 900);
    } catch {
      cycleLocalDeck();
    }
  };

  const isRemotePlaying = Boolean(track?.isPlaying);
  const isAnimating = isRemotePlaying || embedPlaying;
  const statusLabel = loading
    ? "TUNING..."
    : embedPlaying
      ? "PLAYING IN DECK"
      : isRemotePlaying
        ? "LIVE SIGNAL"
        : track?.source === "recently-played"
          ? "RECENTLY PLAYED"
          : "TAPE STANDBY";

  return (
    <motion.section
      layout
      className="op-card flex flex-col justify-between bg-[#FFFBEB] p-5 sm:p-6 lg:col-span-4"
    >
      <div>
        <div className="mb-4 flex items-center justify-between border-b-2 border-[#18181B] pb-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-6 w-6 items-center justify-center border-2 border-[#18181B] bg-[#F59E0B] text-[#18181B]">
              <Radio className="h-3.5 w-3.5" />
            </span>
            <div>
              <div className="font-mono text-xs font-extrabold text-[#18181B]">
                OP-1 TAPE DECK
              </div>
              <div className="font-mono text-[10px] font-semibold text-[#52525B]">
                /api/spotify/now-playing
              </div>
            </div>
          </div>

          <span
            className={`border-2 border-[#18181B] px-2 py-0.5 font-mono text-[10px] font-extrabold ${isAnimating
              ? "bg-[#10B981] text-[#18181B]"
              : "bg-[#F59E0B] text-[#18181B]"
              }`}
          >
            {statusLabel}
          </span>
        </div>

        <div className="border-2 border-[#18181B] bg-[#18181B] p-4 text-white shadow-[3px_3px_0px_#F59E0B]">
          <div className="flex items-center gap-4">
            <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#F59E0B] bg-[#27272A]">
              {track?.albumImageUrl ? (
                <Image
                  src={track.albumImageUrl}
                  alt={track.album}
                  width={80}
                  height={80}
                  unoptimized
                  className={`h-full w-full object-cover ${isAnimating ? "animate-reel-spin" : ""
                    }`}
                />
              ) : (
                <Disc3
                  className={`h-10 w-10 text-[#F59E0B] ${isAnimating ? "animate-reel-spin" : ""
                    }`}
                />
              )}
              <span className="absolute h-4 w-4 rounded-full border-2 border-[#18181B] bg-[#F6F5F0]" />
            </div>

            <div className="min-w-0 flex-1">
              <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#F59E0B]">
                {isAnimating ? "NOW SPINNING" : "LAST TAPE"}
              </div>
              <div className="mt-0.5 truncate text-base font-extrabold text-white">
                {track?.title ?? "Syncing Spotify..."}
              </div>
              <div className="truncate font-mono text-xs text-[#D4D4D8]">
                {track?.artist ?? "OP-1 Audio Bridge"}
              </div>
              <div className="mt-1 truncate font-mono text-[10px] text-[#A1A1AA]">
                {track?.album ?? "Waiting for OAuth2 connection"}
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-end justify-between gap-3 border-t border-[#3F3F46] pt-3">
            <div className="flex h-8 items-end gap-1.5" aria-label="Audio equalizer">
              {EQ_HEIGHTS.map((keyframes, idx) => (
                <motion.span
                  key={idx}
                  className="w-2 bg-[#F59E0B]"
                  animate={
                    isAnimating
                      ? {
                        height: keyframes.map((v) => `${Math.round(v * 28)}px`),
                      }
                      : { height: "6px" }
                  }
                  transition={
                    isAnimating
                      ? {
                        duration: 0.7 + idx * 0.12,
                        repeat: Infinity,
                        repeatType: "reverse",
                        ease: "easeInOut",
                      }
                      : { duration: 0.25 }
                  }
                />
              ))}
            </div>

            <span className="font-mono text-[10px] text-[#A1A1AA]">
              {track?.connected
                ? embedReady
                  ? "DECK READY (1-CLICK)"
                  : "OAUTH2 CONNECTED"
                : track?.hasClientCredentials
                  ? "READY TO CONNECT"
                  : "SET CLIENT ID & SECRET"}
            </span>
          </div>
        </div>

        {track?.connected && (
          <div className="mt-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => void handleSkip("previous")}
                aria-label="Previous track"
                className="op-btn-sm cursor-pointer bg-white p-1.5 text-[#18181B]"
              >
                <SkipBack className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={handlePlayPause}
                aria-label={embedPlaying ? "Pause deck" : "Play in deck"}
                className="op-btn-sm flex cursor-pointer items-center gap-1 bg-[#10B981] px-2.5 py-1.5 font-mono text-[10px] font-extrabold text-[#18181B]"
              >
                {embedPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5" />
                    <span>PAUSE</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" />
                    <span>PLAY</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => void handleSkip("next")}
                aria-label="Next track"
                className="op-btn-sm cursor-pointer bg-white p-1.5 text-[#18181B]"
              >
                <SkipForward className="h-3.5 w-3.5" />
              </button>
            </div>

            {track.trackId && (
              <button
                type="button"
                onClick={() => {
                  playMechanicalClick(soundEnabled, "blip");
                  setShowEmbed((prev) => !prev);
                }}
                className={`op-btn-sm flex cursor-pointer items-center gap-1 px-2.5 py-1.5 font-mono text-[10px] font-extrabold ${showEmbed
                  ? "bg-[#18181B] text-[#F59E0B]"
                  : "bg-white text-[#18181B]"
                  }`}
              >
                <Headphones className="h-3 w-3" />
                <span>{showEmbed ? "HIDE" : "EMBED"}</span>
              </button>
            )}
          </div>
        )}

        {playerNotice && (
          <div className="mt-2 flex items-center justify-between gap-2 border border-[#18181B] bg-white px-2.5 py-1 font-mono text-[10px] text-[#52525B]">
            <span>{playerNotice}</span>
            {needsReconnect && (
              <a
                href="/api/spotify/login"
                className="shrink-0 border border-[#18181B] bg-[#10B981] px-1.5 py-0.5 font-bold text-[#18181B]"
              >
                Reconnect
              </a>
            )}
          </div>
        )}

        {track?.trackId && (
          <div
            className={
              showEmbed
                ? "mt-3 overflow-hidden border-2 border-[#18181B] bg-[#18181B]"
                : "h-px overflow-hidden opacity-0 pointer-events-none"
            }
          >
            <div ref={embedContainerRef} />
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center gap-2.5">
        {track?.hasClientCredentials && !track?.connected ? (
          <a
            href="/api/spotify/login"
            onClick={() => playMechanicalClick(soundEnabled, "thock")}
            className="op-btn flex flex-1 items-center justify-center gap-1.5 bg-[#10B981] px-3 py-2 font-mono text-xs font-extrabold text-[#18181B]"
          >
            <Radio className="h-3.5 w-3.5" />
            <span>Connect Spotify</span>
          </a>
        ) : (
          <button
            type="button"
            onClick={() => {
              playMechanicalClick(soundEnabled, "thock");
              void fetchSignal(true);
            }}
            disabled={refreshing}
            className="op-btn flex flex-1 cursor-pointer items-center justify-center gap-1.5 bg-[#F59E0B] px-3 py-2 font-mono text-xs font-extrabold text-[#18181B] disabled:opacity-60"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
            />
            <span>{refreshing ? "SYNCING..." : "Refresh Signal"}</span>
          </button>
        )}

        <a
          href={track?.songUrl ?? "https://open.spotify.com"}
          target="_blank"
          rel="noreferrer"
          onClick={() => playMechanicalClick(soundEnabled, "click")}
          className="op-btn flex items-center justify-center gap-1 bg-white px-3 py-2 font-mono text-xs font-extrabold text-[#18181B]"
        >
          <span>Spotify</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </motion.section>
  );
}
