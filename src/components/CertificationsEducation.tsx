"use client";

import { motion } from "framer-motion";
import { Award, GraduationCap, ShieldCheck } from "lucide-react";
import { certificationsData, educationData } from "@/data/profile";

export function CertificationsEducation() {
  return (
    <section
      id="certifications"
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
              05 // Certifications &amp; Education
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
              Verified Credentials &amp; Academic Foundation
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Certifications Grid */}
            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7 dark:border-slate-800/90 dark:bg-[#0F1624]">
              <div className="mb-6 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <Award
                    className="h-5 w-5 text-emerald-600 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                  <h3 className="text-lg font-bold text-slate-950 dark:text-white">
                    Certifications
                  </h3>
                </div>
                <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                  Completed
                </span>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {certificationsData.map((cert) => (
                  <div
                    key={cert.title}
                    className={`rounded-xl border p-4 transition-colors ${
                      cert.highlight
                        ? "border-emerald-500/35 bg-emerald-500/[0.06] dark:border-emerald-500/30 dark:bg-emerald-500/[0.07]"
                        : "border-slate-200/80 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900/60"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-sm font-bold text-slate-950 dark:text-white">
                        {cert.title}
                      </h4>
                      {cert.highlight && (
                        <ShieldCheck
                          className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    {cert.subtitle && (
                      <p className="mt-1 text-xs leading-snug text-slate-600 dark:text-slate-300">
                        {cert.subtitle}
                      </p>
                    )}
                    {cert.issuer && (
                      <span
                        className={`mt-2 inline-block font-mono text-[11px] font-semibold ${
                          cert.highlight
                            ? "text-emerald-700 dark:text-emerald-300"
                            : "text-sky-600 dark:text-sky-400"
                        }`}
                      >
                        {cert.issuer}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Education Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8 lg:col-span-5 dark:border-slate-800/90 dark:bg-[#0F1624]">
              <div>
                <div className="mb-6 flex items-center gap-2.5">
                  <GraduationCap
                    className="h-5 w-5 text-sky-600 dark:text-sky-400"
                    aria-hidden="true"
                  />
                  <h3 className="text-lg font-bold text-slate-950 dark:text-white">
                    Education
                  </h3>
                </div>

                <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-900/60">
                  <span className="inline-flex rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 font-mono text-xs font-semibold text-sky-700 dark:text-sky-300">
                    {educationData.period}
                  </span>

                  <h4 className="mt-4 text-lg font-bold text-slate-950 dark:text-white">
                    {educationData.degree}
                  </h4>

                  <p className="mt-2 text-sm font-semibold leading-relaxed text-slate-800 dark:text-slate-200">
                    {educationData.institution}
                  </p>

                  <p className="mt-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                    {educationData.designation}
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-indigo-500/20 bg-indigo-500/[0.06] p-4">
                <div className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                  Governance &amp; Security Leadership
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  Appointed sole lead for ISO/IEC 27001:2022 ISMS across Mumbai
                  &amp; Kolkata offices alongside ISO/IEC 42001:2023 AI-MS
                  certification.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

