"use client";

import { motion } from "framer-motion";

const steps = [
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
        <circle cx="24" cy="24" r="20" stroke="#00F5D4" strokeWidth="1" strokeOpacity="0.3" />
        <path d="M16 24h16M24 16v16" stroke="#00F5D4" strokeWidth="1.5" strokeLinecap="round" />
        <rect x="10" y="30" width="28" height="10" rx="2" stroke="#00F5D4" strokeWidth="1" strokeOpacity="0.3" fill="rgba(0,245,212,0.05)" />
        <rect x="13" y="33" width="8" height="4" rx="1" fill="#00F5D4" opacity="0.6" />
        <path d="M14 24c0-5.5 4.5-10 10-10s10 4.5 10 10" stroke="#F5A623" strokeWidth="1" strokeOpacity="0.4" strokeDasharray="2 2" />
      </svg>
    ),
    number: "01",
    title: "Describe your idea",
    body:
      "Write in plain language what you want to build. Be specific about behavior, data, and design. The quality of your description directly shapes what gets built.",
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
        <rect x="6" y="10" width="36" height="28" rx="4" stroke="#00F5D4" strokeWidth="1" strokeOpacity="0.3" fill="rgba(0,245,212,0.03)" />
        <path d="M14 22l4 4-4 4" stroke="#00F5D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M22 30h10" stroke="#F5A623" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
        <circle cx="35" cy="15" r="6" fill="rgba(0,245,212,0.1)" stroke="#00F5D4" strokeWidth="1" />
        <path d="M32 15l2 2 4-4" stroke="#00F5D4" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    number: "02",
    title: "AI builds it",
    body:
      "The AI generates the architecture, writes the code, handles edge cases, and structures the project. In minutes, not months. You review, not rewrite.",
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
        <path d="M24 8v6M24 34v6M8 24h6M34 24h6" stroke="#00F5D4" strokeWidth="1.2" strokeLinecap="round" opacity="0.4" />
        <circle cx="24" cy="24" r="10" stroke="#00F5D4" strokeWidth="1.2" fill="rgba(0,245,212,0.05)" />
        <path d="M20 24l3 3 5-5" stroke="#F5A623" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="24" cy="24" r="16" stroke="#00F5D4" strokeWidth="0.5" strokeOpacity="0.15" strokeDasharray="3 3" />
      </svg>
    ),
    number: "03",
    title: "Iterate and launch",
    body:
      "Refine by conversation. Change the design, add features, fix behavior — all in natural language. When you're satisfied, deploy. The whole loop takes hours, not sprints.",
  },
];

export default function WhatIsVibeCoding() {
  return (
    <section
      id="what-is-vibe-coding"
      className="relative py-32 overflow-hidden"
      style={{ zIndex: 1 }}
    >
      {/* Background accent */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent, rgba(0,245,212,0.3), transparent)" }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="h-px w-8 bg-cyan/40" />
            <span className="font-dm text-xs text-cyan/70 uppercase tracking-widest">How it works</span>
            <div className="h-px w-8 bg-cyan/40" />
          </div>
          <h2 className="font-syne font-bold text-4xl sm:text-5xl text-white mb-5" style={{ letterSpacing: "-0.02em" }}>
            What is Vibe Coding?
          </h2>
          <p className="font-dm text-white/50 text-lg max-w-xl leading-relaxed">
            A new way to build software — where human creativity drives everything
            and AI handles the implementation.
          </p>
        </motion.div>

        {/* Three columns */}
        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="card-glass rounded-2xl p-8 relative group hover:border-cyan/30 transition-all duration-300"
            >
              {/* Number badge */}
              <div
                className="absolute top-6 right-6 font-syne font-black text-4xl pointer-events-none select-none"
                style={{ color: "rgba(0,245,212,0.07)" }}
              >
                {step.number}
              </div>

              {/* Icon */}
              <div className="mb-6">{step.icon}</div>

              {/* Content */}
              <h3 className="font-syne font-bold text-xl text-white mb-3">
                {step.title}
              </h3>
              <p className="font-dm text-white/50 leading-relaxed text-sm">
                {step.body}
              </p>

              {/* Hover line */}
              <div className="absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-cyan/40 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
