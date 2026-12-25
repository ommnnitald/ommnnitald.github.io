"use client";

import { motion } from "framer-motion";
import { Building2, Cpu, ShieldCheck } from "lucide-react";
import { aboutData } from "@/data/profile";

const highlightIcons = [Cpu, Building2, ShieldCheck];

export function About() {
  return (
    <section
      id="about"
      className="border-b border-slate-200/80 py-16 sm:py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.4 }}
        >
          <div className="mb-8 flex flex-col gap-2">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
              01 // Executive Summary
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
              Engineering Leadership Meets Production AI &amp; Governance
            </h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              {aboutData.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base leading-relaxed text-slate-600 sm:text-[17px] dark:text-slate-300"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="grid gap-4 lg:col-span-5">
              {aboutData.highlights.map((item, idx) => {
                const Icon = highlightIcons[idx] ?? Cpu;
                return (
                  <div
                    key={item.label}
                    className="flex items-start gap-4 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800/90 dark:bg-[#0F1624]"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {item.label}
                      </div>
                      <div className="mt-1 text-sm font-semibold leading-snug text-slate-900 dark:text-slate-100">
                        {item.value}
                      </div>
                    </div>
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

