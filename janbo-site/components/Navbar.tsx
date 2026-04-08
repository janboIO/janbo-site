"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "nav-glass py-3" : "py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-7 h-7 relative">
            <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
              <polygon
                points="14,2 26,9 26,21 14,28 2,21 2,9"
                stroke="#00F5D4"
                strokeWidth="1.5"
                fill="none"
                className="group-hover:opacity-100 opacity-80 transition-opacity"
              />
              <polygon
                points="14,7 21,11 21,19 14,23 7,19 7,11"
                fill="#00F5D4"
                opacity="0.15"
              />
              <circle cx="14" cy="15" r="2.5" fill="#00F5D4" opacity="0.9" />
            </svg>
          </div>
          <span
            className="font-syne font-bold text-lg tracking-tight text-white group-hover:text-cyan transition-colors"
            style={{ letterSpacing: "-0.02em" }}
          >
            janbo<span className="text-cyan">.io</span>
          </span>
        </Link>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-8">
          {[
            { label: "What is it?", href: "#what-is-vibe-coding" },
            { label: "Showcase", href: "#showcase" },
            { label: "Articles", href: "#articles" },
            { label: "About", href: "#about" },
          ].map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className="font-dm text-sm text-white/60 hover:text-white transition-colors tracking-wide"
            >
              {label}
            </a>
          ))}
        </div>

        {/* Right: theme toggle + CTA */}
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href="#showcase"
            className="hidden md:inline-flex items-center gap-2 font-dm text-sm font-medium text-midnight bg-cyan hover:bg-cyan-dim px-4 py-2 rounded-full transition-all duration-200 hover:scale-105"
          >
            Explore possibilities
          </a>
        </div>
      </div>
    </nav>
  );
}
