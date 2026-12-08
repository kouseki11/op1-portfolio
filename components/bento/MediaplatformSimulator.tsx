"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BarChart3, Layers, MousePointerClick, Zap } from "lucide-react";
import { RoleFilter } from "@/lib/portfolio-data";
import { playMechanicalClick } from "@/lib/sound";

interface MediaplatformSimulatorProps {
  activeRole: RoleFilter;
  soundEnabled: boolean;
}

interface CampaignRow {
  id: string;
  prelander: string;
  geo: string;
  clicks: number;
  conversions: number;
  spendUsd: number;
  revenueUsd: number;
}

const INITIAL_CAMPAIGNS: CampaignRow[] = [
  {
    id: "lp-01",
    prelander: "mediaplatform-lp / ID_Gaming_01",
    geo: "ID",
    clicks: 1240,
    conversions: 48,
    spendUsd: 320,
    revenueUsd: 544,
  },
  {
    id: "lp-02",
    prelander: "mediaplatform-lp / TH_Fintech_04",
    geo: "TH",
    clicks: 890,
    conversions: 31,
    spendUsd: 260,
    revenueUsd: 403,
  },
  {
    id: "lp-03",
    prelander: "mediaplatform-lp / PH_Ecom_02",
    geo: "PH",
    clicks: 615,
    conversions: 22,
    spendUsd: 180,
    revenueUsd: 279,
  },
];

export function MediaplatformSimulator({
  activeRole,
  soundEnabled,
}: MediaplatformSimulatorProps) {
  const [campaigns, setCampaigns] = useState<CampaignRow[]>(INITIAL_CAMPAIGNS);
  const [selectedId, setSelectedId] = useState<string>("lp-01");
  const [eventLog, setEventLog] = useState<string>(
    "[GO/FIBER] mediaplatform-lp ready (1.4ms avg pixel route)"
  );

  const selected =
    campaigns.find((c) => c.id === selectedId) ?? campaigns[0];

  const handleFirePixel = () => {
    playMechanicalClick(soundEnabled, "click");
    setCampaigns((prev) =>
      prev.map((c) =>
        c.id === selectedId
          ? { ...c, clicks: c.clicks + 25, spendUsd: c.spendUsd + 6 }
          : c
      )
    );
    setEventLog(
      `[PIXEL 200] ${selected.geo} prelander routed in 1.2ms -> queued to core-worker`
    );
  };

  const handleTriggerPostback = () => {
    playMechanicalClick(soundEnabled, "blip");
    setCampaigns((prev) =>
      prev.map((c) =>
        c.id === selectedId
          ? {
              ...c,
              conversions: c.conversions + 3,
              revenueUsd: c.revenueUsd + 42,
            }
          : c
      )
    );
    setEventLog(
      `[S2S POSTBACK] RabbitMQ worker #07 updated ${selected.geo} ROAS cohort`
    );
  };

  const isDimmed =
    activeRole !== "all" &&
    activeRole !== "backend" &&
    activeRole !== "fullstack";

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
              <BarChart3 className="h-3.5 w-3.5" />
            </span>
            <div>
              <span className="font-mono text-[10px] font-bold text-[#2563EB]">
                MODULE E // WAKIADS 5-REPO STACK
              </span>
              <h2 className="text-base font-extrabold text-[#18181B] sm:text-lg">
                Mediaplatform LP &amp; React CMS
              </h2>
            </div>
          </div>

          <span className="inline-flex items-center gap-1 border-2 border-[#18181B] bg-[#EFF6FF] px-2 py-0.5 font-mono text-[10px] font-extrabold text-[#2563EB]">
            <Layers className="h-3 w-3" />
            LARAVEL 11 → REACT TS
          </span>
        </div>

        <div className="mb-3 flex flex-wrap gap-1.5">
          {campaigns.map((camp) => {
            const active = camp.id === selectedId;
            return (
              <button
                key={camp.id}
                type="button"
                onClick={() => {
                  playMechanicalClick(soundEnabled, "thock");
                  setSelectedId(camp.id);
                }}
                className={`cursor-pointer border-2 border-[#18181B] px-2.5 py-1 font-mono text-[10px] font-bold ${
                  active
                    ? "bg-[#2563EB] text-white"
                    : "bg-[#FAF9F6] text-[#18181B] hover:bg-[#EFF6FF]"
                }`}
              >
                {camp.geo} PRELANDER
              </button>
            );
          })}
        </div>

        <div className="overflow-x-auto border-2 border-[#18181B] bg-[#FAF9F6]">
          <table className="w-full text-left font-mono text-[11px]">
            <thead className="border-b-2 border-[#18181B] bg-white text-[10px] text-[#52525B]">
              <tr>
                <th className="px-2.5 py-2">PRELANDER ROUTE</th>
                <th className="px-2.5 py-2">CLICKS</th>
                <th className="px-2.5 py-2">CONV</th>
                <th className="px-2.5 py-2">ROAS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E4E7]">
              {campaigns.map((camp) => {
                const roas = Math.round((camp.revenueUsd / camp.spendUsd) * 100);
                const isSelected = camp.id === selectedId;
                return (
                  <tr
                    key={camp.id}
                    className={isSelected ? "bg-[#EFF6FF] font-bold" : ""}
                  >
                    <td className="px-2.5 py-2 text-[#18181B]">
                      {camp.prelander}
                    </td>
                    <td className="px-2.5 py-2">{camp.clicks}</td>
                    <td className="px-2.5 py-2">{camp.conversions}</td>
                    <td className="px-2.5 py-2 text-[#059669]">{roas}%</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="mt-3 border-2 border-[#18181B] bg-[#18181B] px-3 py-2 font-mono text-[11px] text-[#F6F5F0]">
          {eventLog}
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
        <button
          type="button"
          onClick={handleFirePixel}
          className="op-btn flex min-h-[42px] flex-1 cursor-pointer items-center justify-center gap-1.5 bg-[#2563EB] px-3 py-2 font-mono text-xs font-extrabold text-white"
        >
          <MousePointerClick className="h-3.5 w-3.5" />
          <span>Fire LP Pixel (+25)</span>
        </button>
        <button
          type="button"
          onClick={handleTriggerPostback}
          className="op-btn flex min-h-[42px] flex-1 cursor-pointer items-center justify-center gap-1.5 bg-white px-3 py-2 font-mono text-xs font-extrabold text-[#18181B]"
        >
          <Zap className="h-3.5 w-3.5 text-[#F59E0B]" />
          <span>S2S Postback (+3)</span>
        </button>
      </div>
    </motion.article>
  );
}
