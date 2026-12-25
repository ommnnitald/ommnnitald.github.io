"use client";

import { motion } from "framer-motion";
import {
  Briefcase,
  ChevronDown,
  ChevronUp,
  Cpu,
  FileSearch,
  Layers,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useState } from "react";
import { experienceData } from "@/data/profile";

const pillarIcons: Record<string, typeof Users> = {
  leadership: Users,
  "genai-rag": Layers,
  "agentic-infra": Cpu,
  "nlp-eval": FileSearch,
  "iso-lead": ShieldCheck,
};

export function Experience() {
  const [selectedTab, setSelectedTab] = useState<string>("all");
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    leadership: true,
    "genai-rag": true,
    "agentic-infra": true,
    "nlp-eval": true,
    "iso-lead": true,
  });

  const visiblePillars =
    selectedTab === "all"
      ? experienceData.pillars
      : experienceData.pillars.filter((p) => p.id === selectedTab);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="experience"
      className="border-b border-slate-200/80 py-16 sm:py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.4 }}
        >
          <div className="mb-10 flex flex-col gap-2">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
              02 // Professional Experience
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
              Enterprise Delivery &amp; Technical Ownership
            </h2>
          </div>

          {/* Timeline Wrapper */}
          <div className="relative pl-6 sm:pl-8">
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-2 w-px bg-gradient-to-b from-sky-500 via-indigo-500/50 to-transparent sm:left-3"
            />
            <div
              aria-hidden="true"
              className="absolute top-2 left-[3px] h-3 w-3 rounded-full border-2 border-sky-500 bg-[#F8FAFC] sm:left-[7px] dark:bg-[#090D16]"
            />

            {/* Role Header Card */}
            <div className="mb-6 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-slate-800/90 dark:bg-[#0F1624]">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <div className="flex items-center gap-2.5">
                    <Briefcase
                      className="h-5 w-5 text-sky-600 dark:text-sky-400"
                      aria-hidden="true"
                    />
                    <h3 className="text-xl font-bold text-slate-950 sm:text-2xl dark:text-white">
                      {experienceData.role}
                    </h3>
                  </div>
                  <p className="mt-1 text-base font-medium text-slate-700 dark:text-slate-300">
                    {experienceData.company}, {experienceData.location}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                    {experienceData.period}
                  </span>
                  <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
                    10-Member Team Lead
                  </span>
                </div>
              </div>

              {/* Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filter experience pillars"
                className="mt-6 flex flex-wrap gap-2 border-t border-slate-200/80 pt-5 dark:border-slate-800/80"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedTab === "all"}
                  onClick={() => setSelectedTab("all")}
                  className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                    selectedTab === "all"
                      ? "bg-sky-600 text-white shadow-xs dark:bg-sky-500 dark:text-slate-950"
                      : "border border-slate-200 bg-slate-50 text-slate-600 hover:border-sky-500/40 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-white"
                  }`}
                >
                  All Pillars (5)
                </button>
                {experienceData.pillars.map((pillar) => (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    aria-selected={selectedTab === pillar.id}
                    onClick={() => {
                      setSelectedTab(pillar.id);
                      setExpandedIds((prev) => ({
                        ...prev,
                        [pillar.id]: true,
                      }));
                    }}
                    className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                      selectedTab === pillar.id
                        ? "bg-sky-600 text-white shadow-xs dark:bg-sky-500 dark:text-slate-950"
                        : "border border-slate-200 bg-slate-50 text-slate-600 hover:border-sky-500/40 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-white"
                    }`}
                  >
                    {pillar.shortTitle}
                  </button>
                ))}
              </div>
            </div>

            {/* Expandable Pillar Cards */}
            <div className="space-y-4">
              {visiblePillars.map((pillar) => {
                const Icon = pillarIcons[pillar.id] ?? Layers;
                const isExpanded = expandedIds[pillar.id] ?? true;

                return (
                  <div
                    key={pillar.id}
                    className="rounded-2xl border border-slate-200/90 bg-white transition-colors hover:border-sky-500/35 dark:border-slate-800/90 dark:bg-[#0F1624] dark:hover:border-sky-500/35"
                  >
                    <button
                      type="button"
                      onClick={() => toggleExpand(pillar.id)}
                      aria-expanded={isExpanded}
                      className="flex w-full items-start justify-between gap-4 p-5 text-left sm:p-6"
                    >
                      <div className="flex items-start gap-3.5">
                        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div>
                          <h4 className="text-base font-bold text-slate-950 sm:text-lg dark:text-white">
                            {pillar.title}
                          </h4>
                          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                            {pillar.summary}
                          </p>
                        </div>
                      </div>

                      <span className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                        {isExpanded ? (
                          <ChevronUp className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-4 w-4" aria-hidden="true" />
                        )}
                      </span>
                    </button>

                    {isExpanded && (
                      <div className="border-t border-slate-200/70 px-5 pt-4 pb-5 sm:px-6 sm:pb-6 dark:border-slate-800/70">
                        <ul className="space-y-3">
                          {pillar.bullets.map((bullet, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-3 text-sm leading-relaxed text-slate-700 sm:text-[15px] dark:text-slate-300"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

