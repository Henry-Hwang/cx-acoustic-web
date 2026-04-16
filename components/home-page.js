"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
  capabilities,
  heroStats,
  navigation,
  proofPoints,
  solutions,
  toolkit,
  waveformSets,
} from "../lib/site-content";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function SectionLabel({ children }) {
  return <span className="eyebrow">{children}</span>;
}

export default function HomePage() {
  const [mode, setMode] = useState("before");
  const waveform = waveformSets[mode];
  const modeCopy =
    mode === "before"
      ? {
          title: "Raw input profile",
          subtitle: "Ambient hum, room spill, and unstable spectral balance remain present.",
          accent: "Artifact pressure: high",
        }
      : {
          title: "Enhanced output profile",
          subtitle: "The pipeline clears background clutter while keeping vocal body intact.",
          accent: "Clarity gain: optimized",
        };

  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 opacity-90">
        <div className="hero-orb left-[8%] top-16" />
        <div className="hero-orb hero-orb-blue right-[4%] top-44" />
      </div>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/65 backdrop-blur-xl">
        <div className="mx-auto flex max-w-site items-center justify-between px-6 py-4 lg:px-8">
          <a href="#top" className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.24em] text-white/90">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-base font-bold text-accent shadow-panel">
              A
            </span>
            Acoustic Web
          </a>
          <nav className="hidden items-center gap-7 text-sm text-white/70 md:flex">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} className="transition hover:text-white">
                {item.label}
              </a>
            ))}
          </nav>
          <a href="#contact" className="rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm text-white transition hover:border-accent/50 hover:bg-white/10">
            Request Demo
          </a>
        </div>
      </header>
      <div id="top" className="mx-auto max-w-site px-6 pb-24 pt-10 lg:px-8 lg:pb-32 lg:pt-16">
        <motion.section
          className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center"
          variants={container}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={item} className="space-y-8">
            <SectionLabel>Premium audio intelligence</SectionLabel>
            <div className="space-y-6">
              <h1 className="max-w-3xl font-display text-5xl font-semibold leading-[1.02] text-white md:text-6xl lg:text-7xl">
                Next-gen audio algorithms with a calm, trusted, premium presentation.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-300 md:text-xl">
                Showcase denoise, voice enhancement, real-time DSP, and tuning workflows in a product-grade website designed for demos, partnerships, and conversion.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <a href="#demo" className="primary-button">
                Explore Demo
              </a>
              <a href="#solutions" className="secondary-button">
                View Solutions
              </a>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {heroStats.map((stat) => (
                <div key={stat.label} className="glass-panel p-5">
                  <div className="text-2xl font-semibold text-white md:text-3xl">{stat.value}</div>
                  <div className="mt-2 text-sm text-slate-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div variants={item}>
            <div className="glass-panel relative overflow-hidden p-6 lg:p-7">
              <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Signal overview</p>
                  <h2 className="mt-3 font-display text-2xl text-white">Processing stack status</h2>
                </div>
                <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                  Live-ready
                </span>
              </div>
              <div className="mt-8 space-y-4">
                {[
                  ["Input conditioning", "Stable"],
                  ["Noise suppression", "Adaptive"],
                  ["Voice contour", "Enhanced"],
                  ["Output delivery", "Low latency"],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4">
                    <span className="text-sm text-slate-300">{label}</span>
                    <span className="text-sm font-medium text-white">{value}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.03] p-5">
                  <div className="text-xs uppercase tracking-[0.22em] text-slate-400">Model blend</div>
                  <div className="mt-3 text-lg font-semibold text-white">AI inference + deterministic DSP</div>
                </div>
                <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-signal/10 to-white/[0.03] p-5">
                  <div className="text-xs uppercase tracking-[0.22em] text-slate-400">Deployment path</div>
                  <div className="mt-3 text-lg font-semibold text-white">Demo site, SDK, or API surface</div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.section>

        <motion.section
          id="demo"
          className="section-space"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.div variants={item} className="section-head">
            <SectionLabel>Core demo</SectionLabel>
            <div className="max-w-3xl">
              <h2 className="section-title">Before and after audio impact, presented like a premium product demo.</h2>
              <p className="section-copy">
                Instead of a plain audio player, the comparison module frames your algorithm with metrics, motion, and visual signal feedback.
              </p>
            </div>
          </motion.div>
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <motion.div variants={item} className="glass-panel p-6 lg:p-7">
              <div className="flex flex-col gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Comparison module</p>
                  <h3 className="mt-2 text-2xl font-semibold text-white">Noise Reduction Showcase</h3>
                </div>
                <div className="inline-flex rounded-full border border-white/10 bg-white/[0.03] p-1">
                  {[
                    ["before", "Before"],
                    ["after", "After"],
                  ].map(([value, label]) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setMode(value)}
                      className={`rounded-full px-4 py-2 text-sm transition ${
                        mode === value
                          ? "bg-white text-slate-950"
                          : "text-slate-300 hover:text-white"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="mt-6 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
                <div className="space-y-5">
                  <div className="wave-shell">
                    {waveform.map((value, index) => (
                      <motion.span
                        key={`${mode}-${index}`}
                        layout
                        initial={{ height: 8, opacity: 0.4 }}
                        animate={{ height: `${value}%`, opacity: 1 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className={`wave-bar ${mode === "after" ? "wave-bar-after" : ""}`}
                      />
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {[
                      "AI-based DSP",
                      "Real-time inference",
                      "Speech-first tuning",
                    ].map((tag) => (
                      <span key={tag} className="metric-chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="space-y-4 rounded-3xl border border-white/10 bg-white/[0.03] p-5">
                  <div>
                    <div className="text-xs uppercase tracking-[0.22em] text-slate-500">Current mode</div>
                    <div className="mt-3 text-xl font-semibold text-white">{modeCopy.title}</div>
                    <div className="mt-3 text-sm leading-7 text-slate-300">{modeCopy.subtitle}</div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4 text-sm text-white/90">
                    {modeCopy.accent}
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-white/10 p-4">
                      <div className="text-xs uppercase tracking-[0.2em] text-slate-500">Noise floor</div>
                      <div className="mt-2 text-lg font-semibold text-white">{mode === "before" ? "-39 dB" : "-57 dB"}</div>
                    </div>
                    <div className="rounded-2xl border border-white/10 p-4">
                      <div className="text-xs uppercase tracking-[0.2em] text-slate-500">Speech focus</div>
                      <div className="mt-2 text-lg font-semibold text-white">{mode === "before" ? "Baseline" : "+31%"}</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.div variants={item} className="grid gap-6">
              <div className="glass-panel p-6">
                <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Outcome framing</p>
                <h3 className="mt-2 text-2xl font-semibold text-white">Give buyers confidence fast.</h3>
                <p className="mt-4 text-base leading-7 text-slate-300">
                  Present benchmark-style metrics with visual polish so prospects understand the value before reading technical detail.
                </p>
              </div>
              <div className="glass-panel p-6">
                <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                  {[
                    ["92%", "Noise reduced"],
                    ["<10ms", "Added latency"],
                    ["3 modes", "Deployment-ready profiles"],
                  ].map(([value, label]) => (
                    <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                      <div className="text-2xl font-semibold text-white">{value}</div>
                      <div className="mt-2 text-sm text-slate-400">{label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.section>

        <motion.section
          id="capabilities"
          className="section-space"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div variants={item} className="section-head">
            <SectionLabel>Capabilities</SectionLabel>
            <div className="max-w-3xl">
              <h2 className="section-title">Core algorithm strengths, communicated in a clean and credible grid.</h2>
            </div>
          </motion.div>
          <motion.div variants={item} className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {capabilities.map((capability) => (
              <div key={capability.title} className="glass-panel min-h-[220px] p-6">
                <div className="inline-flex rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-400">
                  {capability.title}
                </div>
                <p className="mt-6 text-lg font-medium leading-8 text-white">{capability.description}</p>
              </div>
            ))}
          </motion.div>
        </motion.section>

        <motion.section
          id="toolkit"
          className="section-space grid gap-6 lg:grid-cols-[0.9fr_1.1fr]"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div variants={item} className="glass-panel p-7 lg:p-8">
            <SectionLabel>Tuning toolkit</SectionLabel>
            <h2 className="section-title mt-5">You are not only showing an algorithm. You are showing a professional toolchain.</h2>
            <p className="section-copy mt-6">
              This section positions your work as a controllable solution stack, not a single black-box model. That is especially important for B2B trust.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                "EQ optimization",
                "Dynamic range control",
                "Voice profile presets",
                "Scenario-specific tuning",
              ].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4 text-sm text-slate-200">
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div variants={item} className="grid gap-5">
            {toolkit.map((entry) => (
              <div key={entry.step} className="glass-panel flex gap-5 p-6">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-accent/20 bg-accent/10 text-lg font-semibold text-accent">
                  {entry.step}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">{entry.title}</h3>
                  <p className="mt-3 text-base leading-7 text-slate-300">{entry.description}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.section>

        <motion.section
          id="solutions"
          className="section-space"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div variants={item} className="section-head">
            <SectionLabel>Solutions</SectionLabel>
            <div className="max-w-3xl">
              <h2 className="section-title">Industry-facing solution blocks that help the site convert.</h2>
              <p className="section-copy">
                Package the same algorithm into application scenarios so visitors can immediately map your technology to business value.
              </p>
            </div>
          </motion.div>
          <motion.div variants={item} className="grid gap-5 lg:grid-cols-3">
            {solutions.map((solution) => (
              <div key={solution.title} className="glass-panel p-6">
                <h3 className="text-2xl font-semibold text-white">{solution.title}</h3>
                <p className="mt-4 text-base leading-7 text-slate-300">{solution.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {solution.tags.map((tag) => (
                    <span key={tag} className="metric-chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.section>

        <motion.section
          id="trust"
          className="section-space grid gap-6 lg:grid-cols-[0.9fr_1.1fr]"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div variants={item} className="glass-panel p-7 lg:p-8">
            <SectionLabel>Trust signals</SectionLabel>
            <h2 className="section-title mt-5">A premium site still needs hard proof.</h2>
            <p className="section-copy mt-6">
              High-end visuals attract attention, but low latency, measurable performance, and deployment readiness are what make your claims believable.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {[
                ["<10ms", "End-to-end latency"],
                ["92%", "Estimated noise reduction"],
                ["API / SDK", "Integration formats"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="text-2xl font-semibold text-white">{value}</div>
                  <div className="mt-2 text-sm text-slate-400">{label}</div>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div variants={item} className="grid gap-5">
            {proofPoints.map((point) => (
              <div key={point.title} className="glass-panel p-6">
                <h3 className="text-xl font-semibold text-white">{point.title}</h3>
                <p className="mt-3 text-base leading-7 text-slate-300">{point.description}</p>
              </div>
            ))}
          </motion.div>
        </motion.section>

        <motion.section
          id="contact"
          className="section-space"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div variants={item} className="glass-panel overflow-hidden p-8 lg:p-10">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <SectionLabel>Get in touch</SectionLabel>
                <h2 className="section-title mt-5">Ready to turn your audio algorithm into a convincing product showcase?</h2>
                <p className="section-copy mt-6 max-w-2xl">
                  This foundation is ready for real demos, benchmark data, customer logos, and deployment. From here, you can replace the sample metrics with your actual algorithm outputs.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <a href="mailto:hello@acousticweb.dev" className="primary-button justify-center">
                  Contact
                </a>
                <a href="#demo" className="secondary-button justify-center">
                  Review Demo
                </a>
              </div>
            </div>
          </motion.div>
        </motion.section>
      </div>
    </main>
  );
}
