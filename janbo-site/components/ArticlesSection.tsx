"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { getAllArticles } from "@/lib/articles";

export default function ArticlesSection() {
  const articles = getAllArticles();

  return (
    <section
      id="articles"
      className="relative py-32"
      style={{ zIndex: 1 }}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="h-px w-8 bg-cyan/40" />
            <span className="font-dm text-xs text-cyan/70 uppercase tracking-widest">Insights</span>
            <div className="h-px w-8 bg-cyan/40" />
          </div>
          <h2
            className="font-syne font-bold text-4xl sm:text-5xl text-white mb-5"
            style={{ letterSpacing: "-0.02em" }}
          >
            Articles
          </h2>
          <p className="font-dm text-white/50 text-lg max-w-xl">
            Real talk on vibe coding, AI-assisted development, and what the future of building actually looks like.
          </p>
        </motion.div>

        {/* Article cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {articles.map((article, i) => (
            <motion.div
              key={article.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
            >
              <Link
                href={`/articles/${article.slug}/`}
                className="block card-glass rounded-2xl p-7 h-full group hover:border-cyan/25 transition-all duration-300 hover:-translate-y-1"
              >
                {/* Clinic calendar illustration — only on the clinic booking article */}
                {article.slug === "clinic-booking-system" && (
                  <div className="mb-5 rounded-xl overflow-hidden" style={{ height: 80, background: "rgba(0,245,212,0.04)", border: "1px solid rgba(0,245,212,0.1)" }}>
                    <svg viewBox="0 0 200 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
                      <rect x="24" y="12" width="72" height="56" rx="8" fill="rgba(0,245,212,0.06)" stroke="rgba(0,245,212,0.2)" strokeWidth="1" />
                      <rect x="24" y="12" width="72" height="18" rx="8" fill="rgba(0,245,212,0.12)" />
                      <rect x="24" y="22" width="72" height="8" fill="rgba(0,245,212,0.12)" />
                      <text x="60" y="26" fontFamily="system-ui" fontSize="7" fontWeight="700" fill="rgba(0,245,212,0.9)" textAnchor="middle">April 2025</text>
                      {[0,1,2,3,4].map((col) => [0,1,2].map((row) => {
                        const filled = (col === 1 && row === 0) || (col === 3 && row === 1);
                        return (
                          <rect key={`${col}-${row}`} x={30 + col * 13} y={36 + row * 12} width="10" height="9" rx="2"
                            fill={filled ? "rgba(0,245,212,0.35)" : "rgba(0,245,212,0.06)"}
                            stroke={filled ? "rgba(0,245,212,0.5)" : "rgba(0,245,212,0.08)"} strokeWidth="0.5" />
                        );
                      }))}
                      <rect x="108" y="20" width="70" height="44" rx="8" fill="rgba(13,21,38,0.9)" stroke="rgba(0,245,212,0.2)" strokeWidth="1" />
                      <text x="118" y="34" fontFamily="system-ui" fontSize="6" fontWeight="600" fill="rgba(0,245,212,0.7)">CONFIRMED</text>
                      <text x="118" y="46" fontFamily="system-ui" fontSize="7" fontWeight="700" fill="rgba(232,237,245,0.8)">Dr. Hansen</text>
                      <text x="118" y="57" fontFamily="system-ui" fontSize="6" fill="rgba(232,237,245,0.4)">09:30 · Sentrum</text>
                      <circle cx="166" cy="28" r="7" fill="rgba(0,245,212,0.12)" />
                      <path d="M162 28 L165 31 L170 24" stroke="#00F5D4" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                )}

                {/* Read time + date */}
                <div className="flex items-center gap-3 mb-5">
                  <span className="font-dm text-xs text-cyan/60 uppercase tracking-widest">
                    {article.readTime}
                  </span>
                  <div className="w-1 h-1 rounded-full bg-white/20" />
                  <span className="font-dm text-xs text-white/30">{article.date}</span>
                </div>

                {/* Title */}
                <h3
                  className="font-syne font-bold text-white text-xl leading-snug mb-4 group-hover:text-cyan transition-colors duration-300"
                  style={{ letterSpacing: "-0.01em" }}
                >
                  {article.title}
                </h3>

                {/* Excerpt */}
                <p className="font-dm text-white/45 text-sm leading-relaxed mb-6">
                  {article.excerpt}
                </p>

                {/* Read link */}
                <div className="flex items-center gap-2 text-cyan/60 group-hover:text-cyan transition-colors duration-200 mt-auto">
                  <span className="font-dm text-sm font-medium">Read article</span>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    className="translate-x-0 group-hover:translate-x-1 transition-transform duration-200"
                  >
                    <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
