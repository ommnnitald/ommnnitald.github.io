"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Mail,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { heroData, siteConfig } from "@/data/profile";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800/80"
    >
      {/* Subtle architectural grid & radial glow */}
      <div
        aria-hidden="true"
        className="bg-grid-pattern pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[860px] -translate-x-1/2 rounded-full bg-gradient-to-r from-sky-500/15 via-indigo-500/15 to-emerald-500/10 blur-3xl dark:from-sky-500/18 dark:via-indigo-500/16 dark:to-emerald-500/10"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="max-w-4xl"
        >
          {/* Status & Location Badges */}
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {heroData.availabilityBadge}
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/80 px-3 py-1.5 font-mono text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/75 dark:text-slate-300">
              <MapPin className="h-3.5 w-3.5 text-sky-500" aria-hidden="true" />
              {heroData.locationBadge}
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3 py-1.5 font-mono text-xs text-indigo-700 dark:text-indigo-300">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              ISO 27001 Lead &amp; ISO 42001 Certified
            </span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl dark:text-white">
            {heroData.name}
          </h1>

          <p className="mt-4 bg-gradient-to-r from-sky-600 via-indigo-600 to-sky-500 bg-clip-text text-lg font-bold tracking-tight text-transparent sm:text-2xl dark:from-sky-400 dark:via-indigo-400 dark:to-cyan-300">
            {heroData.headline}
          </p>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            {heroData.subHeadline}
          </p>

          {/* Primary CTAs & Social Links */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all hover:translate-y-[-1px] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
            >
              <span>View Featured Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={siteConfig.resumePath}
              download
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-xs transition-colors hover:border-sky-500/50 hover:text-sky-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-100 dark:hover:border-sky-400/50 dark:hover:text-sky-400"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume (PDF)</span>
            </a>

            <div className="flex items-center gap-2 pl-1">
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Om Prakash Sonkar on LinkedIn"
                title="LinkedIn"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:border-sky-500/50 hover:text-sky-600 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:border-sky-400/50 dark:hover:text-sky-400"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Om Prakash Sonkar on GitHub"
                title="GitHub"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:border-sky-500/50 hover:text-sky-600 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:border-sky-400/50 dark:hover:text-sky-400"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                aria-label="Email Om Prakash Sonkar"
                title="Email"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:border-sky-500/50 hover:text-sky-600 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:border-sky-400/50 dark:hover:text-sky-400"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* 4-Card Impact Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
          className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4"
        >
          {heroData.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-200/90 bg-white/90 p-5 shadow-xs transition-colors hover:border-sky-500/40 dark:border-slate-800/90 dark:bg-[#0F1624]/90 dark:hover:border-sky-500/40"
            >
              <div className="font-mono text-2xl font-bold tracking-tight text-sky-600 sm:text-3xl dark:text-sky-400">
                {stat.value}
              </div>
              <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                {stat.label}
              </div>
              <div className="mt-0.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                {stat.detail}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
