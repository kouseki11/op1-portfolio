"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Terminal, X } from "lucide-react";
import { OWNER } from "@/lib/portfolio-data";
import { playMechanicalClick } from "@/lib/sound";

interface CommandConsoleProps {
  open: boolean;
  onClose: () => void;
  soundEnabled: boolean;
}

interface LogEntry {
  id: number;
  cmd: string;
  output: string[];
}

const PRESET_COMMANDS = [
  "whoami",
  "stack --backend",
  "projects --live",
  "contact",
  "help",
  "clear",
];

function executeCommand(raw: string): string[] | null {
  const cmd = raw.trim().toLowerCase();
  if (cmd === "clear") {
    return null;
  }
  if (cmd === "whoami") {
    return [
      `${OWNER.name} (@${OWNER.handle})`,
      `Role: ${OWNER.role}`,
      `Base: ${OWNER.fullLocation}`,
      "Focus: Distributed Go Backends, 25+ Payment Gateways, AI-Native RAG & Agentic Systems.",
    ];
  }
  if (cmd === "stack --backend") {
    return [
      "Languages & Frameworks: Go (Echo, Fiber, GORM), Node.js (NestJS, AdonisJS), PHP (Laravel), Python (FastAPI)",
      "Queues & Cache: RabbitMQ (16+ consumer workers, DLQ), Redis (SHA256 dedup locks, TTL)",
      "Databases: PostgreSQL, MySQL, MongoDB, IndexedDB (offline sync)",
    ];
  }
  if (cmd === "projects --live") {
    return [
      `1. Kirinuki AI -> ${OWNER.kirinukiUrl}`,
      `2. Shiori RAG  -> ${OWNER.shioriUrl}`,
      "3. Airpay Middleware -> 25+ SEA/South Asia payment gateways (PT Lumos)",
      "4. Mediaplatform / Wakiads -> 5-repo Go/Fiber + 16 RabbitMQ workers",
      "5. PIN PAPDI -> National Congress Offline-First QR + Midtrans Snap",
    ];
  }
  if (cmd === "contact") {
    return [
      `Email:    ${OWNER.email}`,
      `Phone:    ${OWNER.phone}`,
      `GitHub:   ${OWNER.github}`,
      `LinkedIn: ${OWNER.linkedin}`,
    ];
  }
  if (cmd === "help") {
    return [
      "Available commands:",
      "  whoami           - Candidate summary",
      "  stack --backend  - Go, RabbitMQ, Redis & DB stack",
      "  projects --live  - Production URLs & key systems",
      "  contact          - Email, phone, GitHub & LinkedIn",
      "  clear            - Clear terminal buffer",
    ];
  }
  return [
    `Command not found: "${raw}". Type "help" for available commands.`,
  ];
}

export function CommandConsole({
  open,
  onClose,
  soundEnabled,
}: CommandConsoleProps) {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<LogEntry[]>([
    {
      id: 1,
      cmd: "whoami",
      output: executeCommand("whoami") ?? [],
    },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      const t = window.setTimeout(() => inputRef.current?.focus(), 60);
      return () => window.clearTimeout(t);
    }
  }, [open]);

  const runCmd = (rawCmd: string) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) {
      return;
    }
    playMechanicalClick(soundEnabled, "blip");
    const result = executeCommand(trimmed);
    if (result === null) {
      setHistory([]);
    } else {
      setHistory((prev) => [
        ...prev,
        { id: Date.now() + Math.random(), cmd: trimmed, output: result },
      ]);
    }
    setInput("");
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#18181B]/60 p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl border-2 border-[#18181B] bg-[#18181B] text-[#F6F5F0] shadow-[6px_6px_0px_#F59E0B]"
          >
            <div className="flex items-center justify-between border-b-2 border-[#3F3F46] bg-[#27272A] px-4 py-2.5">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#F59E0B]">
                <Terminal className="h-4 w-4" />
                <span>OP-1 COMMAND CONSOLE // {OWNER.handle}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command console"
                className="cursor-pointer border border-[#52525B] bg-[#18181B] p-1 text-white hover:border-[#F59E0B]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5 border-b border-[#3F3F46] px-4 py-2">
              {PRESET_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => runCmd(cmd)}
                  className="cursor-pointer border border-[#52525B] bg-[#27272A] px-2 py-0.5 font-mono text-[10px] font-bold text-[#E4E4E7] hover:border-[#F59E0B] hover:text-[#F59E0B]"
                >
                  {cmd}
                </button>
              ))}
            </div>

            <div className="max-h-72 space-y-3 overflow-y-auto p-4 font-mono text-xs">
              {history.length === 0 && (
                <div className="text-[#71717A]">
                  Buffer cleared. Type &quot;help&quot; or click a command above.
                </div>
              )}
              {history.map((entry) => (
                <div key={entry.id}>
                  <div className="font-bold text-[#10B981]">
                    $ {entry.cmd}
                  </div>
                  <div className="mt-1 space-y-0.5 pl-3 text-[#E4E4E7]">
                    {entry.output.map((line, i) => (
                      <div key={i} className="break-all">
                        {line}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                runCmd(input);
              }}
              className="flex items-center gap-2 border-t-2 border-[#3F3F46] bg-[#27272A] px-4 py-2.5 font-mono text-xs"
            >
              <span className="font-bold text-[#F59E0B]">$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type whoami, stack --backend, projects --live, contact..."
                className="w-full bg-transparent text-white placeholder-[#71717A] focus:outline-none"
              />
              <button
                type="submit"
                className="cursor-pointer border border-[#F59E0B] bg-[#F59E0B] px-2.5 py-1 font-mono text-[10px] font-extrabold text-[#18181B]"
              >
                RUN
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
