"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="relative py-32 overflow-hidden"
      style={{ zIndex: 1 }}
    >
      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-cyan/15 to-transparent mb-24" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 mb-6">
              <div className="h-px w-8 bg-gold/40" />
              <span className="font-dm text-xs text-gold/70 uppercase tracking-widest">Who we are</span>
            </div>

            <h2
              className="font-syne font-bold text-4xl sm:text-5xl text-white mb-7 leading-tight"
              style={{ letterSpacing: "-0.02em" }}
            >
              We&apos;re a Norwegian firm
              <br />
              <span className="text-cyan">building faster</span>
              <br />
              with AI.
            </h2>

            <p className="font-dm text-white/55 text-lg leading-relaxed mb-6 max-w-lg">
              janbo.io was founded in Norway with a simple belief: the gap between
              a good idea and a shipped product should be as small as possible.
            </p>
            <p className="font-dm text-white/45 leading-relaxed max-w-lg mb-10">
              We use AI-assisted development — vibe coding — to help businesses
              build software at a pace that wasn&apos;t possible before. No bloat,
              no six-month timelines. Just precise solutions, built fast and built right.
            </p>

            <div className="flex flex-wrap gap-6">
              {[
                { label: "Founded", value: "2024" },
                { label: "Location", value: "Norway" },
                { label: "Approach", value: "AI-native" },
              ].map(({ label, value }) => (
                <div key={label} className="flex flex-col">
                  <span className="font-dm text-xs text-white/30 uppercase tracking-widest mb-1">{label}</span>
                  <span className="font-syne font-bold text-white text-lg">{value}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: abstract geometric */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex justify-center"
          >
            <div className="relative w-72 h-72">
              <svg
                viewBox="0 0 288 288"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full"
              >
                {/* Outer hexagon */}
                <polygon
                  points="144,12 244,68 244,180 144,236 44,180 44,68"
                  stroke="rgba(0,245,212,0.15)"
                  strokeWidth="1"
                  fill="none"
                />
                {/* Mid hexagon */}
                <polygon
                  points="144,44 212,82 212,158 144,196 76,158 76,82"
                  stroke="rgba(0,245,212,0.2)"
                  strokeWidth="0.8"
                  fill="rgba(0,245,212,0.02)"
                />
                {/* Inner hexagon */}
                <polygon
                  points="144,80 176,98 176,134 144,152 112,134 112,98"
                  stroke="#00F5D4"
                  strokeWidth="1"
                  fill="rgba(0,245,212,0.06)"
                />
                {/* Center */}
                <circle cx="144" cy="116" r="12" fill="#00F5D4" opacity="0.15" />
                <circle cx="144" cy="116" r="5" fill="#00F5D4" opacity="0.8" />
                {/* Connector lines */}
                {[30, 90, 150, 210, 270, 330].map((angle, i) => {
                  const rad = (angle * Math.PI) / 180;
                  return (
                    <line
                      key={i}
                      x1="144"
                      y1="116"
                      x2={144 + Math.cos(rad) * 60}
                      y2={116 + Math.sin(rad) * 60}
                      stroke="rgba(0,245,212,0.15)"
                      strokeWidth="0.5"
                      strokeDasharray="3 4"
                    />
                  );
                })}
                {/* Corner dots */}
                {[
                  [144, 44], [212, 82], [212, 158],
                  [144, 196], [76, 158], [76, 82],
                ].map(([cx, cy], i) => (
                  <circle key={i} cx={cx} cy={cy} r="2.5" fill="#00F5D4" opacity="0.4" />
                ))}
                {/* Gold accent */}
                <circle cx="144" cy="12" r="4" fill="#F5A623" opacity="0.5" />
                <circle cx="244" cy="180" r="3" fill="#F5A623" opacity="0.35" />
                <circle cx="44" cy="68" r="3" fill="#F5A623" opacity="0.35" />
              </svg>

              {/* Rotating ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0"
                style={{ transformOrigin: "center" }}
              >
                <svg viewBox="0 0 288 288" fill="none" className="w-full h-full">
                  <circle
                    cx="144"
                    cy="144"
                    r="120"
                    stroke="rgba(0,245,212,0.08)"
                    strokeWidth="0.5"
                    strokeDasharray="8 12"
                  />
                </svg>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
