"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import {
  DOMAIN_STYLES,
  EDUCATION,
  EXPERIENCES,
  RoleFilter,
} from "@/lib/portfolio-data";

interface ExperienceTimelineProps {
  activeRole: RoleFilter;
}

export function ExperienceTimeline({ activeRole }: ExperienceTimelineProps) {
  return (
    <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="op-card p-5 sm:p-6 lg:col-span-8">
        <div className="mb-4 flex items-center justify-between border-b-2 border-[#18181B] pb-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-6 w-6 items-center justify-center border-2 border-[#18181B] bg-[#18181B] text-white">
              <Briefcase className="h-3.5 w-3.5" />
            </span>
            <div>
              <span className="font-mono text-[10px] font-bold text-[#52525B]">
                FIELD LOG // 2023 - PRESENT
              </span>
              <h2 className="text-lg font-extrabold text-[#18181B]">
                Experience Timeline
              </h2>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {EXPERIENCES.map((exp) => {
            const style = DOMAIN_STYLES[exp.domain];
            const isDimmed =
              activeRole !== "all" && !exp.tags.includes(activeRole);

            return (
              <motion.div
                key={exp.id}
                layout
                className={`border-2 border-[#18181B] bg-[#FAF9F6] p-4 shadow-[3px_3px_0px_#18181B] transition-opacity ${
                  isDimmed ? "opacity-45" : "opacity-100"
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#D4D4D8] pb-2.5">
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`h-2.5 w-2.5 border border-[#18181B] ${style.bg}`}
                      />
                      <h3 className="text-base font-extrabold text-[#18181B]">
                        {exp.company}
                      </h3>
                    </div>
                    <p className="mt-0.5 font-mono text-xs font-bold text-[#3F3F46]">
                      {exp.roleTitle} • {exp.location}
                    </p>
                  </div>
                  <span className="border-2 border-[#18181B] bg-white px-2 py-0.5 font-mono text-[10px] font-extrabold text-[#18181B]">
                    {exp.period}
                  </span>
                </div>

                <div className="mt-3 space-y-2.5">
                  {exp.highlights.map((item) => (
                    <div key={item.title} className="text-sm">
                      <div className="font-bold text-[#18181B]">
                        {item.title}
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#52525B] sm:text-[13px]">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="op-card flex flex-col justify-between p-5 sm:p-6 lg:col-span-4">
        <div>
          <div className="mb-4 flex items-center gap-2 border-b-2 border-[#18181B] pb-3">
            <span className="inline-flex h-6 w-6 items-center justify-center border-2 border-[#18181B] bg-[#10B981] text-[#18181B]">
              <GraduationCap className="h-3.5 w-3.5" />
            </span>
            <div>
              <span className="font-mono text-[10px] font-bold text-[#059669]">
                ACADEMIC TRACK
              </span>
              <h2 className="text-lg font-extrabold text-[#18181B]">
                Education
              </h2>
            </div>
          </div>

          <div className="space-y-3">
            {EDUCATION.map((edu) => (
              <div
                key={edu.id}
                className="border-2 border-[#18181B] bg-[#FAF9F6] p-3.5 shadow-[2px_2px_0px_#18181B]"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-extrabold text-[#18181B]">
                    {edu.school}
                  </h3>
                  <span className="shrink-0 border border-[#18181B] bg-white px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#18181B]">
                    {edu.period}
                  </span>
                </div>
                <div className="mt-1 font-mono text-xs font-bold text-[#2563EB]">
                  {edu.degree}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#52525B]">
                  {edu.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5 border-2 border-[#18181B] bg-[#18181B] p-4 text-white">
          <div className="font-mono text-[10px] font-bold text-[#F59E0B]">
            QUICK COMMAND
          </div>
          <p className="mt-1 font-mono text-xs text-[#D4D4D8]">
            Press <kbd className="border border-white/40 px-1 py-0.5 text-white">⌘K</kbd> or{" "}
            <kbd className="border border-white/40 px-1 py-0.5 text-white">Ctrl+K</kbd> to open
            the interactive developer console.
          </p>
        </div>
      </div>
    </section>
  );
}
