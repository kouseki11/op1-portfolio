"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Activity, CopyCheck, Lock, Send, Server } from "lucide-react";
import { RoleFilter } from "@/lib/portfolio-data";
import { playMechanicalClick } from "@/lib/sound";

interface AirpaySimulatorProps {
  activeRole: RoleFilter;
  soundEnabled: boolean;
}

const PIPELINE_NODES = [
  { id: "client", label: "Master API", sub: "Echo v4 + Auth" },
  { id: "go", label: "Fee Engine", sub: "flat_percentage" },
  { id: "redis", label: "SHA256 + Redis", sub: "Dedup Lock TTL" },
  { id: "mq", label: "Async Queue", sub: "12-14 / 18:00 WIB" },
  { id: "gw", label: "25+ Gateways", sub: "DANA, Stripe, Xendit" },
];

export function AirpaySimulator({
  activeRole,
  soundEnabled,
}: AirpaySimulatorProps) {
  const [activeStage, setActiveStage] = useState<number>(-1);
  const [blockedAtRedis, setBlockedAtRedis] = useState(false);
  const [activeWorkers, setActiveWorkers] = useState<number[]>([]);
  const [stats, setStats] = useState({ processed: 1420, blocked: 18 });
  const [logLine, setLogLine] = useState(
    "[READY] Master API idle. 16 RabbitMQ consumers listening."
  );
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const handleSimulateBurst = () => {
    playMechanicalClick(soundEnabled, "thock");
    clearTimers();
    setBlockedAtRedis(false);
    setLogLine("[BURST] Dispatching 10 concurrent payment & postback events...");

    const stages = [0, 1, 2, 3, 4];
    stages.forEach((stage, idx) => {
      const t = window.setTimeout(() => {
        setActiveStage(stage);
        if (stage === 3) {
          setActiveWorkers([0, 2, 5, 7, 9, 11, 13, 15]);
        }
        if (stage === 4) {
          setStats((prev) => ({ ...prev, processed: prev.processed + 10 }));
          setLogLine(
            "[200 OK] 10/10 routed across DANA, Xendit & Midtrans. ROAS cohort updated."
          );
          const resetT = window.setTimeout(() => {
            setActiveStage(-1);
            setActiveWorkers([]);
          }, 900);
          timersRef.current.push(resetT);
        }
      }, idx * 240);
      timersRef.current.push(t);
    });
  };

  const handleDuplicatePayload = () => {
    playMechanicalClick(soundEnabled, "blip");
    clearTimers();
    setActiveWorkers([]);
    setBlockedAtRedis(false);
    setLogLine("[CHECK] Incoming payload SHA256: 9f8a4c...e12b");

    const t1 = window.setTimeout(() => setActiveStage(0), 100);
    const t2 = window.setTimeout(() => setActiveStage(1), 320);
    const t3 = window.setTimeout(() => {
      setActiveStage(2);
      setBlockedAtRedis(true);
      setStats((prev) => ({ ...prev, blocked: prev.blocked + 1 }));
      setLogLine(
        "[409 BLOCKED] Redis lock HIT (key: sha256:9f8a4c). Duplicate charge prevented."
      );
    }, 580);
    const t4 = window.setTimeout(() => {
      setActiveStage(-1);
      setBlockedAtRedis(false);
    }, 1800);

    timersRef.current.push(t1, t2, t3, t4);
  };

  const isDimmed = activeRole !== "all" && activeRole !== "backend";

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
            <span className="inline-flex h-6 w-6 items-center justify-center border-2 border-[#18181B] bg-[#2563EB] text-white">
              <Server className="h-3.5 w-3.5" />
            </span>
            <div>
              <span className="font-mono text-[10px] font-bold text-[#2563EB]">
                MODULE A // DISTRIBUTED BACKEND
              </span>
              <h2 className="text-base font-extrabold text-[#18181B] sm:text-lg">
                Airpay Payment Aggregator
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold">
            <span className="border border-[#18181B] bg-[#EFF6FF] px-2 py-0.5 text-[#2563EB]">
              OK: {stats.processed}
            </span>
            <span className="border border-[#18181B] bg-[#FFF1EE] px-2 py-0.5 text-[#FF4D2D]">
              DEDUP: {stats.blocked}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-5">
          {PIPELINE_NODES.map((node, index) => {
            const isCurrent = activeStage === index;
            const isPassed = activeStage > index;
            const isBlockedNode = blockedAtRedis && index === 2;

            return (
              <div
                key={node.id}
                className={`relative border-2 border-[#18181B] p-2.5 transition-colors ${
                  isBlockedNode
                    ? "bg-[#FF4D2D] text-white"
                    : isCurrent
                    ? "bg-[#2563EB] text-white"
                    : isPassed
                    ? "bg-[#EFF6FF] text-[#18181B]"
                    : "bg-[#FAF9F6] text-[#18181B]"
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[10px] font-bold">
                  <span>0{index + 1}</span>
                  {isBlockedNode ? (
                    <Lock className="h-3 w-3" />
                  ) : isCurrent ? (
                    <Activity className="h-3 w-3 animate-pulse" />
                  ) : null}
                </div>
                <div className="mt-1 text-xs font-extrabold leading-tight">
                  {node.label}
                </div>
                <div
                  className={`mt-0.5 font-mono text-[10px] ${
                    isCurrent || isBlockedNode ? "text-white/90" : "text-[#52525B]"
                  }`}
                >
                  {node.sub}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-3 border-2 border-[#18181B] bg-[#FAF9F6] p-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[10px] font-bold text-[#52525B]">
              RABBITMQ CONSUMER POOL (16 WORKERS)
            </span>
            <span className="font-mono text-[10px] font-bold text-[#2563EB]">
              {activeWorkers.length > 0 ? `${activeWorkers.length} BUSY` : "IDLE"}
            </span>
          </div>
          <div className="grid grid-cols-8 gap-1.5 sm:grid-cols-16">
            {Array.from({ length: 16 }).map((_, idx) => {
              const busy = activeWorkers.includes(idx);
              return (
                <div
                  key={idx}
                  className={`h-4 border border-[#18181B] transition-colors sm:h-3 ${
                    busy ? "bg-[#2563EB]" : "bg-white"
                  }`}
                  title={`Worker #${idx + 1}`}
                />
              );
            })}
          </div>
        </div>

        <div className="mt-3 border-2 border-[#18181B] bg-[#18181B] px-3 py-2 font-mono text-[11px] text-[#F6F5F0]">
          {logLine}
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
        <button
          type="button"
          onClick={handleSimulateBurst}
          className="op-btn flex min-h-[42px] flex-1 cursor-pointer items-center justify-center gap-1.5 bg-[#2563EB] px-3 py-2 font-mono text-xs font-extrabold text-white"
        >
          <Send className="h-3.5 w-3.5" />
          <span>Simulate Burst (10 req)</span>
        </button>

        <button
          type="button"
          onClick={handleDuplicatePayload}
          className="op-btn flex min-h-[42px] flex-1 cursor-pointer items-center justify-center gap-1.5 bg-white px-3 py-2 font-mono text-xs font-extrabold text-[#18181B]"
        >
          <CopyCheck className="h-3.5 w-3.5 text-[#FF4D2D]" />
          <span>Send Duplicate Payload</span>
        </button>
      </div>
    </motion.article>
  );
}
