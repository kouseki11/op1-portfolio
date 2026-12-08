"use client";

import { useEffect, useState } from "react";
import { OWNER, RoleFilter } from "@/lib/portfolio-data";
import { playMechanicalClick } from "@/lib/sound";
import { HeaderBar } from "./HeaderBar";
import { HeroBento } from "./HeroBento";
import { SpotifyDeck } from "./SpotifyDeck";
import { AirpaySimulator } from "./AirpaySimulator";
import { KirinukiSimulator } from "./KirinukiSimulator";
import { ShioriSimulator } from "./ShioriSimulator";
import { PapdiSimulator } from "./PapdiSimulator";
import { MediaplatformSimulator } from "./MediaplatformSimulator";
import { OpsMonitorSimulator } from "./OpsMonitorSimulator";
import { ExperienceTimeline } from "./ExperienceTimeline";
import { CommandConsole } from "./CommandConsole";

export function PortfolioShell() {
  const [activeRole, setActiveRole] = useState<RoleFilter>("all");
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [consoleOpen, setConsoleOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setConsoleOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setConsoleOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    if (next) {
      playMechanicalClick(true, "blip");
    }
  };

  return (
    <div className="min-h-screen overflow-x-hidden">
      <HeaderBar
        activeRole={activeRole}
        onRoleChange={setActiveRole}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onOpenConsole={() => setConsoleOpen(true)}
      />

      <main className="mx-auto max-w-7xl space-y-5 px-3.5 py-5 sm:space-y-6 sm:px-6 sm:py-8">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <HeroBento
            activeRole={activeRole}
            onRoleChange={setActiveRole}
            soundEnabled={soundEnabled}
          />
          <SpotifyDeck soundEnabled={soundEnabled} />
        </div>

        <section aria-label="Interactive Engineering Lab">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="inline-block h-3 w-3 border-2 border-[#18181B] bg-[#2563EB]" />
              <h2 className="font-mono text-xs font-extrabold tracking-wider text-[#18181B]">
                INTERACTIVE ENGINEERING LAB // 6 LIVE SYSTEM SIMULATORS
              </h2>
            </div>
            <span className="font-mono text-[11px] font-semibold text-[#52525B]">
              DETERMINISTIC CLIENT SIMULATIONS (60FPS)
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <AirpaySimulator
              activeRole={activeRole}
              soundEnabled={soundEnabled}
            />
            <KirinukiSimulator
              activeRole={activeRole}
              soundEnabled={soundEnabled}
            />
            <ShioriSimulator
              activeRole={activeRole}
              soundEnabled={soundEnabled}
            />
            <PapdiSimulator
              activeRole={activeRole}
              soundEnabled={soundEnabled}
            />
            <MediaplatformSimulator
              activeRole={activeRole}
              soundEnabled={soundEnabled}
            />
            <OpsMonitorSimulator
              activeRole={activeRole}
              soundEnabled={soundEnabled}
            />
          </div>
        </section>

        <ExperienceTimeline activeRole={activeRole} />

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-[#18181B] pt-4 font-mono text-[11px] text-[#52525B]">
          <span>
            {OWNER.name} ({OWNER.handle}) • {OWNER.fullLocation}
          </span>
          <span>TACTILE HARDWARE X SWISS EDITORIAL BENTO</span>
        </footer>
      </main>

      <CommandConsole
        open={consoleOpen}
        onClose={() => setConsoleOpen(false)}
        soundEnabled={soundEnabled}
      />
    </div>
  );
}
