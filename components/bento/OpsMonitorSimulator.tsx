"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Activity, CheckCircle2, MapPin, Receipt, RefreshCw } from "lucide-react";
import { RoleFilter } from "@/lib/portfolio-data";
import { playMechanicalClick } from "@/lib/sound";

interface OpsMonitorSimulatorProps {
  activeRole: RoleFilter;
  soundEnabled: boolean;
}

type MonitorTab = "ppob" | "fieldtrack";

interface PpobTx {
  id: string;
  product: string;
  biller: string;
  latencyMs: number;
  status: "SUCCESS" | "RECONCILED";
}

interface FieldItem {
  id: string;
  staff: string;
  region: string;
  invoiceStatus: "MATCHED" | "PENDING_AUDIT";
}

const INITIAL_PPOB: PpobTx[] = [
  { id: "PPOB-9821", product: "PLN Prepaid 100K", biller: "Viatelecom-A", latencyMs: 142, status: "SUCCESS" },
  { id: "PPOB-9822", product: "Telkomsel Data 25GB", biller: "Viatelecom-B", latencyMs: 118, status: "RECONCILED" },
  { id: "PPOB-9823", product: "BPJS Kesehatan", biller: "Viatelecom-A", latencyMs: 164, status: "SUCCESS" },
];

const INITIAL_FIELD: FieldItem[] = [
  { id: "FT-401", staff: "Rizky A. (Telkomsel)", region: "Jakarta Selatan", invoiceStatus: "MATCHED" },
  { id: "FT-402", staff: "Dimas P. (Telkomsel)", region: "Bogor Barat", invoiceStatus: "PENDING_AUDIT" },
  { id: "FT-403", staff: "Siti N. (Telkomsel)", region: "Depok", invoiceStatus: "PENDING_AUDIT" },
];

export function OpsMonitorSimulator({
  activeRole,
  soundEnabled,
}: OpsMonitorSimulatorProps) {
  const [tab, setTab] = useState<MonitorTab>("ppob");
  const [ppobRows, setPpobRows] = useState<PpobTx[]>(INITIAL_PPOB);
  const [fieldRows, setFieldRows] = useState<FieldItem[]>(INITIAL_FIELD);
  const [batchCounter, setBatchCounter] = useState(4);

  const handleSimulatePpob = () => {
    playMechanicalClick(soundEnabled, "blip");
    const nextId = 9820 + batchCounter;
    setBatchCounter((c) => c + 1);
    const products = ["PDAM Kota Bogor", "Indosat 15GB", "PLN Postpaid", "GoPay Topup"];
    const nextRow: PpobTx = {
      id: `PPOB-${nextId}`,
      product: products[batchCounter % products.length],
      biller: batchCounter % 2 === 0 ? "Viatelecom-A" : "Viatelecom-B",
      latencyMs: 95 + ((batchCounter * 17) % 80),
      status: "RECONCILED",
    };
    setPpobRows((prev) => [nextRow, ...prev].slice(0, 3));
  };

  const handleReconcileInvoices = () => {
    playMechanicalClick(soundEnabled, "thock");
    setFieldRows((prev) =>
      prev.map((row) => ({ ...row, invoiceStatus: "MATCHED" }))
    );
  };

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
            <span className="inline-flex h-6 w-6 items-center justify-center border-2 border-[#18181B] bg-[#F59E0B] text-[#18181B]">
              <Activity className="h-3.5 w-3.5" />
            </span>
            <div>
              <span className="font-mono text-[10px] font-bold text-[#D97706]">
                MODULE F // ENTERPRISE OPS &amp; ERP
              </span>
              <h2 className="text-base font-extrabold text-[#18181B] sm:text-lg">
                Viatelecom PPOB &amp; Fieldtrack ERP
              </h2>
            </div>
          </div>

          <div className="flex border-2 border-[#18181B] bg-[#FAF9F6] p-0.5">
            <button
              type="button"
              onClick={() => {
                playMechanicalClick(soundEnabled, "click");
                setTab("ppob");
              }}
              className={`cursor-pointer px-2 py-0.5 font-mono text-[10px] font-bold ${
                tab === "ppob"
                  ? "bg-[#18181B] text-white"
                  : "text-[#52525B]"
              }`}
            >
              PPOB
            </button>
            <button
              type="button"
              onClick={() => {
                playMechanicalClick(soundEnabled, "click");
                setTab("fieldtrack");
              }}
              className={`cursor-pointer px-2 py-0.5 font-mono text-[10px] font-bold ${
                tab === "fieldtrack"
                  ? "bg-[#18181B] text-white"
                  : "text-[#52525B]"
              }`}
            >
              FIELDTRACK + ERP
            </button>
          </div>
        </div>

        {tab === "ppob" ? (
          <div className="space-y-2">
            <div className="flex items-center justify-between border-2 border-[#18181B] bg-[#FFFBEB] px-3 py-1.5 font-mono text-[10px] font-bold">
              <span>VIATELECOM PPOB MONITOR</span>
              <span className="text-[#059669]">SLA 99.94%</span>
            </div>
            {ppobRows.map((tx) => (
              <div
                key={tx.id}
                className="flex items-center justify-between border-2 border-[#18181B] bg-[#FAF9F6] px-3 py-2"
              >
                <div>
                  <div className="text-xs font-extrabold text-[#18181B]">
                    {tx.product}
                  </div>
                  <div className="font-mono text-[10px] text-[#52525B]">
                    {tx.id} • {tx.biller} • {tx.latencyMs}ms
                  </div>
                </div>
                <span className="border border-[#18181B] bg-[#10B981] px-2 py-0.5 font-mono text-[10px] font-extrabold text-[#18181B]">
                  {tx.status}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            <div className="flex items-center justify-between border-2 border-[#18181B] bg-[#ECFDF5] px-3 py-1.5 font-mono text-[10px] font-bold">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3 text-[#059669]" />
                ADONISJS + NEXT.JS + VUE ERP
              </span>
              <span className="text-[#059669]">TELKOMSEL OPS</span>
            </div>
            {fieldRows.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between border-2 border-[#18181B] bg-[#FAF9F6] px-3 py-2"
              >
                <div>
                  <div className="text-xs font-extrabold text-[#18181B]">
                    {item.staff}
                  </div>
                  <div className="font-mono text-[10px] text-[#52525B]">
                    {item.id} • {item.region}
                  </div>
                </div>
                <span
                  className={`border border-[#18181B] px-2 py-0.5 font-mono text-[10px] font-extrabold ${
                    item.invoiceStatus === "MATCHED"
                      ? "bg-[#10B981] text-[#18181B]"
                      : "bg-[#F59E0B] text-[#18181B]"
                  }`}
                >
                  {item.invoiceStatus}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-4">
        {tab === "ppob" ? (
          <button
            type="button"
            onClick={handleSimulatePpob}
            className="op-btn flex w-full cursor-pointer items-center justify-center gap-1.5 bg-[#F59E0B] px-3 py-2 font-mono text-xs font-extrabold text-[#18181B]"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Simulate PPOB Transaction</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={handleReconcileInvoices}
            className="op-btn flex w-full cursor-pointer items-center justify-center gap-1.5 bg-[#10B981] px-3 py-2 font-mono text-xs font-extrabold text-[#18181B]"
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            <Receipt className="h-3.5 w-3.5" />
            <span>Run ERP Invoice Reconciliation</span>
          </button>
        )}
      </div>
    </motion.article>
  );
}
