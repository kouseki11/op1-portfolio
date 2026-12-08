"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Copy,
  Download,
  Terminal,
  Volume2,
  VolumeX,
} from "lucide-react";
import { OWNER, RoleFilter } from "@/lib/portfolio-data";
import { playMechanicalClick } from "@/lib/sound";

interface HeaderBarProps {
  activeRole: RoleFilter;
  onRoleChange: (role: RoleFilter) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenConsole: () => void;
}

const ROLE_OPTIONS: Array<{ id: RoleFilter; label: string }> = [
  { id: "all", label: "[ ALL SYSTEMS ]" },
  { id: "backend", label: "[ BACKEND & GO ]" },
  { id: "ai", label: "[ AI NATIVE ]" },
  { id: "fullstack", label: "[ FULL-STACK ]" },
];

export function HeaderBar({
  activeRole,
  onRoleChange,
  soundEnabled,
  onToggleSound,
  onOpenConsole,
}: HeaderBarProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    playMechanicalClick(soundEnabled, "blip");
    try {
      await navigator.clipboard.writeText(OWNER.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b-2 border-[#18181B] bg-[#F6F5F0]/95">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-3 py-2.5 sm:gap-3 sm:px-6 sm:py-3">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5 border-2 border-[#18181B] bg-white px-2 py-1 shadow-[2px_2px_0px_#18181B] sm:gap-2 sm:px-2.5">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full border border-[#18181B] bg-[#10B981]" />
            </span>
            <span className="whitespace-nowrap font-mono text-[10px] font-bold tracking-wider text-[#18181B]">
              AVAILABLE<span className="hidden sm:inline"> FOR WORK</span> • {OWNER.location}
            </span>
          </div>
          <span className="hidden font-mono text-xs font-extrabold tracking-tight text-[#18181B] xl:inline">
            {OWNER.name}
          </span>
        </div>

        <nav
          aria-label="Role filter"
          className="order-3 flex w-full snap-x items-center gap-1 overflow-x-auto border-2 border-[#18181B] bg-[#FAF9F6] p-1 shadow-[2px_2px_0px_#18181B] lg:order-2 lg:w-auto"
        >
          {ROLE_OPTIONS.map((option) => {
            const isActive = activeRole === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => {
                  playMechanicalClick(soundEnabled, "thock");
                  onRoleChange(option.id);
                }}
                className={`relative min-h-[34px] shrink-0 snap-start cursor-pointer px-2.5 py-1 font-mono text-[11px] font-bold transition-colors ${
                  isActive ? "text-white" : "text-[#18181B] hover:bg-[#EFECE4]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="role-pill"
                    transition={{ type: "spring", stiffness: 450, damping: 32 }}
                    className="absolute inset-0 bg-[#18181B]"
                  />
                )}
                <span className="relative z-10">{option.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="order-2 flex flex-wrap items-center gap-2 lg:order-3">
          <button
            type="button"
            onClick={onToggleSound}
            title={soundEnabled ? "Mute switch audio" : "Enable mechanical switch audio"}
            aria-label="Toggle mechanical sound"
            className={`op-btn-sm flex cursor-pointer items-center gap-1.5 px-2.5 py-1.5 font-mono text-[11px] font-bold ${
              soundEnabled
                ? "bg-[#F59E0B] text-[#18181B]"
                : "bg-white text-[#52525B]"
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">{soundEnabled ? "SFX ON" : "SFX OFF"}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyEmail}
            className={`op-btn-sm flex cursor-pointer items-center gap-1.5 px-2.5 py-1.5 font-mono text-[11px] font-bold ${
              copied
                ? "bg-[#10B981] text-[#18181B]"
                : "bg-white text-[#18181B]"
            }`}
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>COPIED!</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span className="hidden md:inline">{OWNER.email}</span>
                <span className="md:hidden">EMAIL</span>
              </>
            )}
          </button>

          <a
            href={OWNER.github}
            target="_blank"
            rel="noreferrer"
            onClick={() => playMechanicalClick(soundEnabled, "click")}
            className="op-btn-sm flex items-center gap-1.5 bg-white px-2.5 py-1.5 font-mono text-[11px] font-bold text-[#18181B]"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-3.5 w-3.5"
            >
              <path d="M12 0.5C5.37 0.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.05-.02-2.06-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.08 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22 0 1.6-.01 2.9-.01 3.29 0 .32.22.7.82.58C20.56 22.3 24 17.8 24 12.5 24 5.87 18.63 0.5 12 0.5z" />
            </svg>
            <span className="hidden sm:inline">{OWNER.handle}</span>
          </a>

          <a
            href="/CV-Muhamad-Fadhil-Daksana.pdf"
            download="CV-Muhamad-Fadhil-Daksana.pdf"
            onClick={() => playMechanicalClick(soundEnabled, "blip")}
            className="op-btn-sm flex items-center gap-1.5 bg-[#18181B] px-2.5 py-1.5 font-mono text-[11px] font-bold text-white"
          >
            <Download className="h-3.5 w-3.5" />
            <span>CV</span>
          </a>

          <button
            type="button"
            onClick={() => {
              playMechanicalClick(soundEnabled, "click");
              onOpenConsole();
            }}
            title="Open Command Console (Cmd+K / Ctrl+K)"
            className="op-btn-sm flex cursor-pointer items-center gap-1 bg-[#FAF9F6] px-2 py-1.5 font-mono text-[11px] font-bold text-[#18181B]"
          >
            <Terminal className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">⌘K</span>
          </button>
        </div>
      </div>
    </header>
  );
}
