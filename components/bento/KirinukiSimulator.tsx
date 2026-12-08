"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Film, Flame, Sparkles } from "lucide-react";
import { OWNER, RoleFilter } from "@/lib/portfolio-data";
import { playMechanicalClick } from "@/lib/sound";

interface KirinukiSimulatorProps {
  activeRole: RoleFilter;
  soundEnabled: boolean;
}

interface HookMarker {
  id: string;
  time: string;
  positionPct: number;
  score: number;
  title: string;
  captionWords: string[];
  accentWordIdx: number;
}

const HOOK_MARKERS: HookMarker[] = [
  {
    id: "hook-1",
    time: "00:14",
    positionPct: 16,
    score: 94,
    title: "Cold Open Controversy",
    captionWords: ["Why", "25+", "payment", "gateways", "need", "ONE", "Go", "API"],
    accentWordIdx: 5,
  },
  {
    id: "hook-2",
    time: "01:42",
    positionPct: 44,
    score: 91,
    title: "Redis Lock Breakdown",
    captionWords: ["SHA256", "stops", "double", "charges", "in", "0.4ms"],
    accentWordIdx: 1,
  },
  {
    id: "hook-3",
    time: "03:08",
    positionPct: 68,
    score: 96,
    title: "Live Benchmark Reveal",
    captionWords: ["16", "RabbitMQ", "workers", "zero", "dropped", "postbacks"],
    accentWordIdx: 3,
  },
  {
    id: "hook-4",
    time: "04:51",
    positionPct: 88,
    score: 89,
    title: "Takeaway Punchline",
    captionWords: ["Ship", "deterministic", "systems", "not", "hype"],
    accentWordIdx: 1,
  },
];

const WAVEFORM_BARS = [
  24, 38, 65, 92, 54, 30, 42, 74, 48, 28, 35, 88, 95, 62, 34, 46, 52, 90, 78,
  40, 32, 68, 86, 55, 36, 44, 82, 60, 38, 26,
];

export function KirinukiSimulator({
  activeRole,
  soundEnabled,
}: KirinukiSimulatorProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const currentHook = HOOK_MARKERS[selectedIdx];
  const isDimmed = activeRole !== "all" && activeRole !== "ai";

  const handleScrub = (idx: number) => {
    playMechanicalClick(soundEnabled, "click");
    setSelectedIdx(idx);
  };

  return (
    <motion.article
      layout
      className={`op-card flex flex-col justify-between p-5 transition-opacity sm:p-6 lg:col-span-6 ${
        isDimmed ? "opacity-45" : "opacity-100"
      }`}
    >
      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#18181B] pb-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-6 w-6 items-center justify-center border-2 border-[#18181B] bg-[#FF4D2D] text-white">
              <Film className="h-3.5 w-3.5" />
            </span>
            <div>
              <span className="font-mono text-[10px] font-bold text-[#FF4D2D]">
                MODULE B // AI NATIVE VIDEO
              </span>
              <h2 className="text-base font-extrabold text-[#18181B] sm:text-lg">
                Kirinuki AI Video Clipper
              </h2>
            </div>
          </div>

          <a
            href={OWNER.kirinukiUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => playMechanicalClick(soundEnabled, "blip")}
            className="op-btn-sm inline-flex items-center gap-1 bg-[#FF4D2D] px-2.5 py-1 font-mono text-[11px] font-extrabold text-white"
          >
            <span>Launch Kirinuki</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="grid gap-4 sm:grid-cols-12">
          <div className="flex flex-col justify-between sm:col-span-7">
            <div className="border-2 border-[#18181B] bg-[#FAF9F6] p-3">
              <div className="mb-2 flex items-center justify-between font-mono text-[10px] font-bold text-[#52525B]">
                <span>STREAM WAVEFORM</span>
                <span className="text-[#FF4D2D]">
                  ACTIVE: {currentHook.time}
                </span>
              </div>

              <div className="relative flex h-20 items-end gap-1 border border-[#18181B] bg-white p-2">
                {WAVEFORM_BARS.map((height, idx) => {
                  const pct = (idx / (WAVEFORM_BARS.length - 1)) * 100;
                  const nearHook =
                    Math.abs(pct - currentHook.positionPct) < 10;
                  return (
                    <div
                      key={idx}
                      className={`flex-1 transition-colors ${
                        nearHook ? "bg-[#FF4D2D]" : "bg-[#18181B]/25"
                      }`}
                      style={{ height: `${height}%` }}
                    />
                  );
                })}
              </div>

              <div className="mt-3">
                <input
                  type="range"
                  min={0}
                  max={HOOK_MARKERS.length - 1}
                  step={1}
                  value={selectedIdx}
                  onChange={(e) => handleScrub(Number(e.target.value))}
                  aria-label="Scrub AI viral hook markers"
                  className="h-7 w-full cursor-pointer accent-[#FF4D2D]"
                />
              </div>

              <div className="mt-2 grid grid-cols-4 gap-1.5">
                {HOOK_MARKERS.map((marker, idx) => {
                  const active = idx === selectedIdx;
                  return (
                    <button
                      key={marker.id}
                      type="button"
                      onClick={() => handleScrub(idx)}
                      className={`min-h-[36px] cursor-pointer border-2 border-[#18181B] px-1.5 py-1 font-mono text-[10px] font-bold transition-colors ${
                        active
                          ? "bg-[#FF4D2D] text-white"
                          : "bg-white text-[#18181B] hover:bg-[#FFF1EE]"
                      }`}
                    >
                      {marker.time}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-3 border-2 border-[#18181B] bg-[#FFF1EE] p-2.5">
              <div className="flex items-center justify-between font-mono text-[11px] font-bold text-[#18181B]">
                <span className="flex items-center gap-1">
                  <Sparkles className="h-3.5 w-3.5 text-[#FF4D2D]" />
                  {currentHook.title}
                </span>
                <span className="border border-[#18181B] bg-white px-1.5 py-0.5 text-[#FF4D2D]">
                  9:16 CROP READY
                </span>
              </div>
            </div>
          </div>

          <div className="sm:col-span-5">
            <div className="mx-auto flex aspect-[9/12] max-w-[210px] flex-col justify-between border-2 border-[#18181B] bg-[#18181B] p-3 text-white shadow-[3px_3px_0px_#FF4D2D]">
              <div className="flex items-center justify-between">
                <span className="border border-[#FF4D2D] bg-[#FF4D2D]/20 px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#FF4D2D]">
                  CLIP {currentHook.time}
                </span>
                <span className="inline-flex items-center gap-1 border border-[#F59E0B] bg-[#F59E0B] px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-[#18181B]">
                  <Flame className="h-3 w-3" />
                  {currentHook.score}/100
                </span>
              </div>

              <div className="my-auto flex flex-wrap items-center justify-center gap-1.5 py-4 text-center">
                {currentHook.captionWords.map((word, idx) => {
                  const highlighted = idx === currentHook.accentWordIdx;
                  return (
                    <motion.span
                      key={`${currentHook.id}-${idx}`}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.04 }}
                      className={`px-1.5 py-0.5 font-mono text-xs font-extrabold uppercase ${
                        highlighted
                          ? "bg-[#F59E0B] text-[#18181B]"
                          : "bg-white/10 text-white"
                      }`}
                    >
                      {word}
                    </motion.span>
                  );
                })}
              </div>

              <div className="flex items-center justify-between border-t border-white/20 pt-2 font-mono text-[9px] text-white/70">
                <span>AUTO HOOK</span>
                <span>60FPS SUBTITLES</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
