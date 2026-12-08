"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, FileText, SearchCheck } from "lucide-react";
import { OWNER, RoleFilter } from "@/lib/portfolio-data";
import { playMechanicalClick } from "@/lib/sound";

interface ShioriSimulatorProps {
  activeRole: RoleFilter;
  soundEnabled: boolean;
}

interface RagQuery {
  id: string;
  prompt: string;
  citedParagraphIndex: number;
  jsonResult: string;
}

interface SampleDoc {
  id: string;
  filename: string;
  paragraphs: string[];
  queries: RagQuery[];
}

const SAMPLE_DOCS: SampleDoc[] = [
  {
    id: "nist-100",
    filename: "NIST.AI.100-1.pdf",
    paragraphs: [
      "[p.20] GOVERN: A culture of risk management is cultivated and present. Organizational policies, accountability structures, and legal/regulatory alignment are established across AI lifecycles.",
      "[p.24] MAP & MEASURE: Context is recognized and risks related to context are identified. Identified risks are analyzed, assessed, and tracked using quantitative and qualitative metrics.",
      "[p.31] MANAGE: AI risks are prioritized and acted upon based on projected impact. Incident response, recovery plans, and continuous post-deployment monitoring are maintained.",
    ],
    queries: [
      {
        id: "nist-core",
        prompt: "4 AI RMF core functions",
        citedParagraphIndex: 0,
        jsonResult: `{
  "framework": "NIST AI RMF 1.0",
  "functions": ["GOVERN", "MAP", "MEASURE", "MANAGE"],
  "retrieval": "Vectorize + D1 FTS5 -> RRF",
  "citation": "NIST.AI.100-1.pdf [p.20, p.24, p.31]"
}`,
      },
      {
        id: "nist-measure",
        prompt: "How are risks measured?",
        citedParagraphIndex: 1,
        jsonResult: `{
  "function": "MAP & MEASURE",
  "method": "Quantitative + qualitative metrics",
  "reranker": "bge-reranker-base",
  "citation": "NIST.AI.100-1.pdf [p.24]"
}`,
      },
      {
        id: "nist-manage",
        prompt: "Post-deployment duties",
        citedParagraphIndex: 2,
        jsonResult: `{
  "function": "MANAGE",
  "actions": ["Prioritize impact", "Incident response", "Monitoring"],
  "citation": "NIST.AI.100-1.pdf [p.31]"
}`,
      },
    ],
  },
  {
    id: "nist-600",
    filename: "NIST.AI.600-1.pdf",
    paragraphs: [
      "[p.08] Confabulation (Hallucination): GenAI models can produce fabricated or ungrounded claims with high linguistic confidence, requiring retrieval grounding and citation verification.",
      "[p.19] Data Privacy & PII Leakage: Training or prompting GenAI with sensitive records risks memorization and unauthorized exposure across multi-tenant boundaries.",
      "[p.34] Information Integrity: Synthetic media and automated text generation require provenance tracking, watermarking, and human-in-the-loop review gates.",
    ],
    queries: [
      {
        id: "genai-confab",
        prompt: "Mitigating confabulation",
        citedParagraphIndex: 0,
        jsonResult: `{
  "risk": "Confabulation / Hallucination",
  "mitigation": "Retrieval grounding + citation check",
  "model": "gpt-oss-20b (Workers AI)",
  "citation": "NIST.AI.600-1.pdf [p.08]"
}`,
      },
      {
        id: "genai-privacy",
        prompt: "GenAI privacy risks",
        citedParagraphIndex: 1,
        jsonResult: `{
  "risk": "Data Privacy & PII Leakage",
  "vector": "Prompt/training memorization",
  "citation": "NIST.AI.600-1.pdf [p.19]"
}`,
      },
      {
        id: "genai-provenance",
        prompt: "Content provenance controls",
        citedParagraphIndex: 2,
        jsonResult: `{
  "risk": "Information Integrity",
  "controls": ["Provenance tracking", "Watermarking", "HITL"],
  "citation": "NIST.AI.600-1.pdf [p.34]"
}`,
      },
    ],
  },
];

export function ShioriSimulator({
  activeRole,
  soundEnabled,
}: ShioriSimulatorProps) {
  const [docIndex, setDocIndex] = useState(0);
  const [queryIndex, setQueryIndex] = useState(0);

  const currentDoc = SAMPLE_DOCS[docIndex];
  const currentQuery = currentDoc.queries[queryIndex];
  const isDimmed = activeRole !== "all" && activeRole !== "ai";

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
              <FileText className="h-3.5 w-3.5" />
            </span>
            <div>
              <span className="font-mono text-[10px] font-bold text-[#FF4D2D]">
                MODULE C // VECTORIZE + D1 FTS5 + RRF
              </span>
              <h2 className="text-base font-extrabold text-[#18181B] sm:text-lg">
                Shiori NIST RAG Sandbox
              </h2>
            </div>
          </div>

          <a
            href={OWNER.shioriUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => playMechanicalClick(soundEnabled, "blip")}
            className="op-btn-sm inline-flex items-center gap-1 bg-[#18181B] px-2.5 py-1 font-mono text-[11px] font-extrabold text-white"
          >
            <span>Open Shiori</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mb-3 flex flex-wrap items-center gap-2">
          {SAMPLE_DOCS.map((doc, idx) => {
            const active = idx === docIndex;
            return (
              <button
                key={doc.id}
                type="button"
                onClick={() => {
                  playMechanicalClick(soundEnabled, "thock");
                  setDocIndex(idx);
                  setQueryIndex(0);
                }}
                className={`cursor-pointer border-2 border-[#18181B] px-2.5 py-1 font-mono text-[11px] font-bold ${
                  active
                    ? "bg-[#F59E0B] text-[#18181B] shadow-[2px_2px_0px_#18181B]"
                    : "bg-[#FAF9F6] text-[#52525B]"
                }`}
              >
                {doc.filename}
              </button>
            );
          })}
        </div>

        <div className="mb-3 flex flex-wrap gap-1.5">
          {currentDoc.queries.map((q, idx) => {
            const active = idx === queryIndex;
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => {
                  playMechanicalClick(soundEnabled, "click");
                  setQueryIndex(idx);
                }}
                className={`cursor-pointer border-2 border-[#18181B] px-2 py-1 font-mono text-[10px] font-bold transition-colors ${
                  active
                    ? "bg-[#FF4D2D] text-white"
                    : "bg-white text-[#18181B] hover:bg-[#FFF1EE]"
                }`}
              >
                <SearchCheck className="mr-1 inline h-3 w-3" />
                {q.prompt}
              </button>
            );
          })}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="border-2 border-[#18181B] bg-[#FAF9F6] p-3">
            <div className="mb-2 font-mono text-[10px] font-bold text-[#52525B]">
              112-PAGE CORPUS ({currentDoc.filename})
            </div>
            <div className="space-y-2">
              {currentDoc.paragraphs.map((p, idx) => {
                const cited = idx === currentQuery.citedParagraphIndex;
                return (
                  <p
                    key={idx}
                    className={`border p-2 font-mono text-[10px] leading-relaxed transition-colors ${
                      cited
                        ? "border-[#FF4D2D] bg-[#FFF1EE] font-bold text-[#18181B]"
                        : "border-transparent bg-white text-[#52525B]"
                    }`}
                  >
                    {p}
                  </p>
                );
              })}
            </div>
          </div>

          <div className="border-2 border-[#18181B] bg-[#18181B] p-3 text-[#F6F5F0]">
            <div className="mb-2 flex items-center justify-between font-mono text-[10px] font-bold text-[#F59E0B]">
              <span>VERIFIED CITATION</span>
              <span>RRF + RERANK</span>
            </div>
            <pre className="overflow-x-auto font-mono text-[10px] leading-relaxed text-[#E4E4E7]">
              {currentQuery.jsonResult}
            </pre>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
