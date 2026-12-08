"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Cpu, Layers, ShieldCheck, Zap } from "lucide-react";
import {
  DOMAIN_STYLES,
  OWNER,
  RoleFilter,
  STACK_GROUPS,
} from "@/lib/portfolio-data";
import { playMechanicalClick } from "@/lib/sound";

interface HeroBentoProps {
  activeRole: RoleFilter;
  onRoleChange: (role: RoleFilter) => void;
  soundEnabled: boolean;
}

const TELEMETRY = [
  { label: "EXPERIENCE", value: "3+ YRS", icon: Cpu, accent: "#2563EB" },
  { label: "PAYMENT RAILS", value: "25+ GATEWAYS", icon: ShieldCheck, accent: "#2563EB" },
  { label: "ASYNC WORKERS", value: "16 MQ CONSUMERS", icon: Zap, accent: "#F59E0B" },
  { label: "AI PRODUCTS", value: "KIRINUKI & SHIORI", icon: Layers, accent: "#FF4D2D" },
];

export function HeroBento({
  activeRole,
  onRoleChange,
  soundEnabled,
}: HeroBentoProps) {
  return (
    <motion.section
      layout
      className="op-card flex flex-col justify-between p-5 sm:p-7 lg:col-span-8"
    >
      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#18181B] pb-3">
          <div className="flex items-center gap-2">
            <span className="inline-block h-3 w-3 border-2 border-[#18181B] bg-[#FF4D2D]" />
            <span className="font-mono text-xs font-bold tracking-wider text-[#18181B]">
              UNIT-01 // SYSTEM SPECIFICATION
            </span>
          </div>
          <span className="font-mono text-[11px] font-semibold text-[#52525B]">
            {OWNER.fullLocation.toUpperCase()}
          </span>
        </div>

        <h1 className="text-[26px] leading-[1.3] font-extrabold tracking-tight text-[#18181B] sm:text-4xl sm:leading-[1.15] lg:text-[42px] lg:leading-[1.1]">
          Architecting{" "}
          <span className="inline-block border-2 border-[#18181B] bg-[#2563EB] px-2 py-0.5 text-white shadow-[3px_3px_0px_#18181B]">
            Go Backends
          </span>
          , 25+ Payment Gateways &amp;{" "}
          <span className="inline-block border-2 border-[#18181B] bg-[#FF4D2D] px-2 py-0.5 text-white shadow-[3px_3px_0px_#18181B]">
            AI-Native
          </span>{" "}
          Systems.
        </h1>

        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#3F3F46] sm:text-base">
          I&apos;m <strong className="font-bold text-[#18181B]">Muhamad Fadhil Daksana</strong>{" "}
          (<code className="font-mono text-xs font-bold">{OWNER.handle}</code>) — a Full-Stack,
          Backend, and AI Native Engineer with 3+ years building high-throughput Go (Echo, Fiber)
          services, RabbitMQ event pipelines, offline-first medical congress platforms, and
          production AI products (<strong>Kirinuki</strong> &amp; <strong>Shiori</strong>).
        </p>

        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {TELEMETRY.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="border-2 border-[#18181B] bg-[#FAF9F6] p-2.5 shadow-[2px_2px_0px_#18181B]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold text-[#52525B]">
                    {item.label}
                  </span>
                  <Icon className="h-3.5 w-3.5" style={{ color: item.accent }} />
                </div>
                <div className="mt-1 font-mono text-xs font-extrabold text-[#18181B] sm:text-sm">
                  {item.value}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-6 border-t-2 border-[#18181B] pt-4">
        <div className="mb-2.5 flex items-center justify-between">
          <span className="font-mono text-[11px] font-bold tracking-wider text-[#18181B]">
            DOMAIN STACK MATRIX (CLICK GROUP TO FILTER)
          </span>
          <a
            href={OWNER.linkedin}
            target="_blank"
            rel="noreferrer"
            onClick={() => playMechanicalClick(soundEnabled, "click")}
            className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-[#2563EB] hover:underline"
          >
            LinkedIn <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2">
          {STACK_GROUPS.map((group) => {
            const style = DOMAIN_STYLES[group.domain];
            const isDimmed = activeRole !== "all" && activeRole !== group.role;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => {
                  playMechanicalClick(soundEnabled, "thock");
                  onRoleChange(activeRole === group.role ? "all" : group.role);
                }}
                className={`cursor-pointer border-2 border-[#18181B] p-2.5 text-left transition-opacity ${
                  style.softBg
                } ${isDimmed ? "opacity-45" : "opacity-100"} shadow-[2px_2px_0px_#18181B]`}
              >
                <div className="mb-1.5 flex items-center gap-2">
                  <span
                    className={`h-2.5 w-2.5 border border-[#18181B] ${style.bg}`}
                  />
                  <span className="font-mono text-[10px] font-extrabold tracking-wider text-[#18181B]">
                    {group.label.toUpperCase()}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#18181B] bg-white px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#18181B]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}
