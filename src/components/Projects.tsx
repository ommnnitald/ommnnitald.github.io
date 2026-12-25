"use client";

import { motion } from "framer-motion";
import {
  Activity,
  Bot,
  FileText,
  Leaf,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import {
  type ProjectCategory,
  projectCategories,
  projectsData,
} from "@/data/profile";

const projectIcons: Record<string, typeof Leaf> = {
  "esg-brsr-platform": Leaf,
  "distributed-doc-intelligence": FileText,
  "multi-agent-copilot": Bot,
  "iskcon-connect-india": Smartphone,
  "ai-health-vision-rppg": Activity,
};

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const filteredProjects =
    activeCategory === "All"
      ? projectsData
      : projectsData.filter((project) => project.category === activeCategory);

  return (
    <section
      id="projects"
      className="border-b border-slate-200/80 py-16 sm:py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.4 }}
        >
          <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
                03 // Featured Projects
              </span>
              <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
                Production Systems &amp; Measurable Outcomes
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-2"
            >
              {projectCategories.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-xl px-3.5 py-2 font-mono text-xs font-medium transition-all ${
                      isActive
                        ? "bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-sm shadow-indigo-500/20"
                        : "border border-slate-200 bg-white text-slate-600 hover:border-sky-500/40 hover:text-slate-950 dark:border-slate-800 dark:bg-[#0F1624] dark:text-slate-300 dark:hover:text-white"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {filteredProjects.map((project, index) => {
              const Icon = projectIcons[project.id] ?? Sparkles;
              const isFullWidth =
                filteredProjects.length % 2 === 1 &&
                index === filteredProjects.length - 1;

              return (
                <article
                  key={project.id}
                  className={`flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all hover:border-sky-500/40 dark:border-slate-800/90 dark:bg-[#0F1624] dark:hover:border-sky-500/40 ${
                    isFullWidth ? "md:col-span-2" : ""
                  }`}
                >
                  <div>
                    {/* Top Row: Category + Metric Badge */}
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          {project.category}
                        </span>
                      </div>

                      <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                        {project.metricBadge}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold tracking-tight text-slate-950 sm:text-xl dark:text-white">
                      {project.title}
                    </h3>

                    {/* Problem / Solution / Impact */}
                    <div className="mt-4 space-y-2.5 text-sm leading-relaxed">
                      <div className="rounded-xl border border-slate-200/70 bg-slate-50/70 p-3.5 dark:border-slate-800/80 dark:bg-slate-900/50">
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          Problem
                        </span>
                        <p className="mt-1 text-slate-700 dark:text-slate-300">
                          {project.problem}
                        </p>
                      </div>

                      <div className="rounded-xl border border-slate-200/70 bg-slate-50/70 p-3.5 dark:border-slate-800/80 dark:bg-slate-900/50">
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                          Solution
                        </span>
                        <p className="mt-1 text-slate-700 dark:text-slate-300">
                          {project.solution}
                        </p>
                      </div>

                      <p className="pt-1 font-medium text-slate-900 dark:text-slate-100">
                        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                          Impact:{" "}
                        </span>
                        {project.impact}
                      </p>
                    </div>
                  </div>

                  {/* Tech Stack Tags */}
                  <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-200/70 pt-4 dark:border-slate-800/70">
                    {project.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

