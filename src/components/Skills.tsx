"use client";

import { motion } from "framer-motion";
import {
  CheckCircle2,
  Cpu,
  Database,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { competencies, techStackCategories } from "@/data/profile";

const stackIcons = [Cpu, Database, Layers, ShieldCheck];

export function Skills() {
  return (
    <section
      id="skills"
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
              04 // Core Competencies &amp; Technical Stack
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
              Architecture, Execution &amp; Governance Depth
            </h2>
          </div>

          {/* Core Competencies Bento Card */}
          <div className="mb-8 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8 dark:border-slate-800/90 dark:bg-[#0F1624]">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-lg font-bold text-slate-950 dark:text-white">
                Core Competencies
              </h3>
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                10 Executive &amp; Technical Pillars
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {competencies.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3 rounded-xl border border-slate-200/70 bg-slate-50/70 px-4 py-3 transition-colors hover:border-sky-500/40 dark:border-slate-800/80 dark:bg-slate-900/60 dark:hover:border-sky-500/40"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500"
                    aria-hidden="true"
                  />
                  <div className="flex flex-1 flex-col gap-0.5">
                    <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {item.title}
                    </span>
                    <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      {item.group}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4 Categorized Technical Stack Cards */}
          <div className="grid gap-5 md:grid-cols-2">
            {techStackCategories.map((group, idx) => {
              const Icon = stackIcons[idx] ?? Cpu;
              return (
                <div
                  key={group.category}
                  className="flex flex-col rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-colors hover:border-indigo-500/35 dark:border-slate-800/90 dark:bg-[#0F1624] dark:hover:border-indigo-500/40"
                >
                  <div className="mb-4 flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-950 dark:text-white">
                        {group.category}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {group.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.items.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:border-slate-700/80 dark:bg-slate-900/90 dark:text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

