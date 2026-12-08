"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Database, QrCode, RefreshCw, Wifi, WifiOff } from "lucide-react";
import { RoleFilter } from "@/lib/portfolio-data";
import { playMechanicalClick } from "@/lib/sound";

interface PapdiSimulatorProps {
  activeRole: RoleFilter;
  soundEnabled: boolean;
}

interface AttendeeScan {
  id: string;
  doctor: string;
  role: string;
  workshop: string;
  status: "PENDING_SYNC" | "SYNCED";
}

const SAMPLE_DOCTORS = [
  { doctor: "dr. Ratna Sari, Sp.PD", role: "Specialist", workshop: "Endocrinology" },
  { doctor: "dr. Hendra Wijaya", role: "General Practitioner", workshop: "Cardio ICU" },
  { doctor: "dr. Nadia Putri, Sp.PD-KGEH", role: "Specialist", workshop: "Hepatology" },
  { doctor: "dr. Bagas Pratama", role: "Sponsor Delegate", workshop: "Main Plenary" },
];

export function PapdiSimulator({
  activeRole,
  soundEnabled,
}: PapdiSimulatorProps) {
  const [wifiOnline, setWifiOnline] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [scanCounter, setScanCounter] = useState(2);
  const [queue, setQueue] = useState<AttendeeScan[]>([
    {
      id: "PAPDI-LOMBOK-0101",
      doctor: "dr. Aditya Kusuma, Sp.PD",
      role: "Specialist",
      workshop: "Pulmonology",
      status: "SYNCED",
    },
  ]);

  const handleToggleWifi = () => {
    playMechanicalClick(soundEnabled, "thock");
    const nextOnline = !wifiOnline;
    setWifiOnline(nextOnline);

    if (nextOnline && queue.some((item) => item.status === "PENDING_SYNC")) {
      setSyncing(true);
      window.setTimeout(() => {
        setQueue((prev) =>
          prev.map((item) => ({ ...item, status: "SYNCED" }))
        );
        setSyncing(false);
      }, 850);
    }
  };

  const handleScanQr = () => {
    playMechanicalClick(soundEnabled, "blip");
    const sample = SAMPLE_DOCTORS[scanCounter % SAMPLE_DOCTORS.length];
    const nextNum = 100 + scanCounter;
    setScanCounter((c) => c + 1);

    const newScan: AttendeeScan = {
      id: `PAPDI-LOMBOK-0${nextNum}`,
      doctor: sample.doctor,
      role: sample.role,
      workshop: sample.workshop,
      status: wifiOnline ? "SYNCED" : "PENDING_SYNC",
    };

    setQueue((prev) => [newScan, ...prev].slice(0, 5));
  };

  const pendingCount = queue.filter((i) => i.status === "PENDING_SYNC").length;
  const isDimmed = activeRole !== "all" && activeRole !== "fullstack";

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
            <span className="inline-flex h-6 w-6 items-center justify-center border-2 border-[#18181B] bg-[#10B981] text-[#18181B]">
              <QrCode className="h-3.5 w-3.5" />
            </span>
            <div>
              <span className="font-mono text-[10px] font-bold text-[#059669]">
                MODULE D // OFFLINE-FIRST ENGINE
              </span>
              <h2 className="text-base font-extrabold text-[#18181B] sm:text-lg">
                PIN PAPDI QR Badge Scanner
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={handleToggleWifi}
            className={`op-btn-sm flex cursor-pointer items-center gap-1.5 px-2.5 py-1 font-mono text-[10px] font-extrabold ${
              wifiOnline
                ? "bg-[#10B981] text-[#18181B]"
                : "bg-[#FF4D2D] text-white"
            }`}
          >
            {wifiOnline ? (
              <>
                <Wifi className="h-3.5 w-3.5" />
                <span>VENUE WIFI: ONLINE</span>
              </>
            ) : (
              <>
                <WifiOff className="h-3.5 w-3.5" />
                <span>OFFLINE DROPOUT</span>
              </>
            )}
          </button>
        </div>

        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-2 border-[#18181B] bg-[#ECFDF5] px-3 py-2 font-mono text-[11px] font-bold">
          <span className="flex items-center gap-1.5 text-[#18181B]">
            <Database className="h-3.5 w-3.5 text-[#059669]" />
            IndexedDB Queue: {pendingCount} pending
          </span>
          <span className="text-[#059669]">
            {syncing ? (
              <span className="inline-flex items-center gap-1">
                <RefreshCw className="h-3 w-3 animate-spin" />
                BG SYNC FLUSHING...
              </span>
            ) : wifiOnline ? (
              "MIDTRANS & TCPDF READY"
            ) : (
              "LOCAL STORAGE ACTIVE"
            )}
          </span>
        </div>

        <div className="space-y-1.5">
          {queue.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-2 border-2 border-[#18181B] bg-[#FAF9F6] px-3 py-2"
            >
              <div className="min-w-0">
                <div className="truncate text-xs font-extrabold text-[#18181B]">
                  {item.doctor}
                </div>
                <div className="font-mono text-[10px] text-[#52525B]">
                  {item.id} • {item.role} • {item.workshop}
                </div>
              </div>
              <span
                className={`shrink-0 border border-[#18181B] px-2 py-0.5 font-mono text-[10px] font-extrabold ${
                  item.status === "SYNCED"
                    ? "bg-[#10B981] text-[#18181B]"
                    : "bg-[#F59E0B] text-[#18181B]"
                }`}
              >
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 flex gap-2.5">
        <button
          type="button"
          onClick={handleScanQr}
          className="op-btn flex flex-1 cursor-pointer items-center justify-center gap-1.5 bg-[#10B981] px-3 py-2 font-mono text-xs font-extrabold text-[#18181B]"
        >
          <QrCode className="h-3.5 w-3.5" />
          <span>Scan Doctor Badge QR</span>
        </button>
      </div>
    </motion.article>
  );
}
