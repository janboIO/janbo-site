"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const CODE_LINES = [
  'Build me a SaaS dashboard',
  'with real-time analytics,',
  'dark theme, and user auth.',
];

const UI_ELEMENTS = [
  { label: "Users Online", value: "2,847", color: "#00F5D4", x: 15, y: 18, w: 42, h: 28 },
  { label: "Revenue", value: "$48.2K", color: "#F5A623", x: 58, y: 18, w: 42, h: 28 },
  { label: "", value: "", color: "#00F5D4", x: 15, y: 52, w: 85, h: 36, isChart: true },
];

function AnimatedCodeToUI() {
  const [phase, setPhase] = useState<"code" | "transition" | "ui">("code");
  const [typedLines, setTypedLines] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      if (phase === "code") {
        if (currentLine < CODE_LINES.length) {
          const line = CODE_LINES[currentLine];
          if (currentChar < line.length) {
            setCurrentChar((c) => c + 1);
          } else {
            setTypedLines((prev) => [...prev, line]);
            setCurrentLine((l) => l + 1);
            setCurrentChar(0);
          }
        } else {
          setTimeout(() => setPhase("transition"), 800);
          clearInterval(interval);
        }
      }
    }, 40);
    return () => clearInterval(interval);
  }, [phase, currentLine, currentChar]);

  useEffect(() => {
    if (phase === "transition") {
      const t = setTimeout(() => setPhase("ui"), 600);
      return () => clearTimeout(t);
    }
  }, [phase]);

  useEffect(() => {
    if (phase === "ui") {
      const t = setTimeout(() => {
        setPhase("code");
        setTypedLines([]);
        setCurrentLine(0);
        setCurrentChar(0);
      }, 4000);
      return () => clearTimeout(t);
    }
  }, [phase]);

  const displayLine =
    currentLine < CODE_LINES.length
      ? CODE_LINES[currentLine].slice(0, currentChar)
      : "";

  return (
    <div className="relative w-full max-w-md mx-auto" style={{ height: 280 }}>
      {/* Code panel */}
      <motion.div
        animate={{
          opacity: phase === "ui" ? 0 : 1,
          scale: phase === "ui" ? 0.95 : 1,
          y: phase === "ui" ? -10 : 0,
        }}
        transition={{ duration: 0.5 }}
        className="absolute inset-0 rounded-2xl overflow-hidden mock-panel"
        style={{
          background: "rgba(5, 10, 24, 0.9)",
          border: "1px solid rgba(0, 245, 212, 0.2)",
          boxShadow: "0 0 40px rgba(0, 245, 212, 0.1)",
        }}
      >
        {/* Terminal header */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
          <div className="w-3 h-3 rounded-full bg-red-500/60" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
          <div className="w-3 h-3 rounded-full bg-green-500/60" />
          <span className="ml-2 text-xs font-dm text-white/30">prompt.txt</span>
        </div>

        <div className="p-5 font-mono text-sm">
          <div className="text-white/30 text-xs mb-3">$ describe your app →</div>
          {typedLines.map((line, i) => (
            <div key={i} className="text-[#00F5D4] mb-1 leading-relaxed">
              {line}
            </div>
          ))}
          {currentLine < CODE_LINES.length && (
            <div className="text-[#00F5D4] leading-relaxed">
              {displayLine}
              <span className="animate-pulse">▋</span>
            </div>
          )}
          {phase === "transition" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-3 text-[#F5A623] text-xs"
            >
              ✦ Building your app...
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* UI panel */}
      <motion.div
        animate={{
          opacity: phase === "ui" ? 1 : 0,
          scale: phase === "ui" ? 1 : 1.05,
          y: phase === "ui" ? 0 : 10,
        }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="absolute inset-0 rounded-2xl overflow-hidden mock-panel"
        style={{
          background: "rgba(9, 15, 30, 0.95)",
          border: "1px solid rgba(0, 245, 212, 0.2)",
          boxShadow: "0 0 60px rgba(0, 245, 212, 0.15)",
        }}
      >
        <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
          <div className="w-3 h-3 rounded-full bg-red-500/60" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
          <div className="w-3 h-3 rounded-full bg-green-500/60" />
          <span className="ml-2 text-xs font-dm text-white/30">dashboard.app</span>
          <div className="ml-auto flex gap-1">
            <div className="w-2 h-2 rounded-full bg-[#00F5D4] animate-pulse" />
            <span className="text-[10px] text-[#00F5D4]/60">live</span>
          </div>
        </div>

        <div className="p-4 h-full">
          {/* Mini chart area */}
          <svg viewBox="0 0 100 90" className="w-full" style={{ height: 220 }}>
            {/* Stat cards */}
            {UI_ELEMENTS.filter((e) => !e.isChart).map((el, i) => (
              <motion.g
                key={i}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: phase === "ui" ? 1 : 0, y: phase === "ui" ? 0 : 5 }}
                transition={{ delay: 0.2 + i * 0.15 }}
              >
                <rect x={el.x} y={el.y} width={el.w} height={el.h} rx="3" fill="rgba(255,255,255,0.04)" stroke={el.color} strokeWidth="0.3" strokeOpacity="0.4" />
                <text x={el.x + 4} y={el.y + 9} fontSize="3.5" fill="rgba(255,255,255,0.4)" fontFamily="DM Sans">{el.label}</text>
                <text x={el.x + 4} y={el.y + 21} fontSize="8" fill={el.color} fontFamily="DM Sans" fontWeight="bold">{el.value}</text>
              </motion.g>
            ))}

            {/* Chart */}
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: phase === "ui" ? 1 : 0 }}
              transition={{ delay: 0.5 }}
            >
              <rect x="15" y="52" width="85" height="34" rx="3" fill="rgba(255,255,255,0.02)" stroke="rgba(0,245,212,0.15)" strokeWidth="0.3" />
              <polyline
                points="20,78 30,72 40,74 50,65 60,68 65,60 75,62 85,55 95,57"
                fill="none"
                stroke="#00F5D4"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <polygon
                points="20,78 30,72 40,74 50,65 60,68 65,60 75,62 85,55 95,57 100,80 15,80"
                fill="url(#chartGrad)"
                opacity="0.3"
              />
              <defs>
                <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00F5D4" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#00F5D4" stopOpacity="0" />
                </linearGradient>
              </defs>
              <text x="17" y="58" fontSize="3.2" fill="rgba(255,255,255,0.35)" fontFamily="DM Sans">Revenue over time</text>
            </motion.g>
          </svg>
        </div>
      </motion.div>
    </div>
  );
}

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ zIndex: 1 }}
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none hero-bg-glow"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(0,80,60,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 pt-24 pb-16 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left: text */}
        <div>
          {/* Label */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 mb-6"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse" />
            <span className="font-dm text-xs text-white/50 uppercase tracking-widest">
              Norwegian AI Studio
            </span>
          </motion.div>

          {/* H1 */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-syne font-black text-5xl sm:text-6xl xl:text-7xl leading-none mb-6"
            style={{ letterSpacing: "-0.03em" }}
          >
            The future
            <br />
            is built with{" "}
            <span
              className="text-cyan text-glow-cyan"
              style={{ display: "inline-block" }}
            >
              words.
            </span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="font-dm text-white/55 text-lg leading-relaxed mb-10 max-w-lg"
          >
            Vibe Coding lets you describe what you want — and AI builds it.
            No syntax to memorize. No boilerplate to write.
            Just ideas, shaped into products at unprecedented speed.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#showcase"
              className="inline-flex items-center gap-2 font-dm font-semibold text-midnight bg-cyan px-7 py-3.5 rounded-full btn-glow transition-all duration-200 hover:scale-105 hover:bg-cyan-dim"
            >
              Explore the possibilities
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a
              href="#what-is-vibe-coding"
              className="inline-flex items-center gap-2 font-dm font-medium text-white/70 hover:text-white border border-white/10 hover:border-white/25 px-7 py-3.5 rounded-full transition-all duration-200"
            >
              Learn more
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65 }}
            className="flex gap-8 mt-12 pt-8 border-t border-white/5"
          >
            {[
              { value: "48h", label: "Idea to live product" },
              { value: "10×", label: "Faster than traditional dev" },
              { value: "∞", label: "Possibilities" },
            ].map(({ value, label }) => (
              <div key={label}>
                <div className="font-syne font-bold text-2xl text-cyan">{value}</div>
                <div className="font-dm text-xs text-white/40 mt-0.5">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: animated code → UI */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex justify-center"
        >
          <AnimatedCodeToUI />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <div className="w-px h-10 bg-gradient-to-b from-transparent via-cyan/40 to-transparent animate-pulse" />
        <span className="font-dm text-xs text-white/25">scroll</span>
      </motion.div>
    </section>
  );
}
