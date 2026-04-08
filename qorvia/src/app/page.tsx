"use client";

import Link from "next/link";
import Logo from "@/components/Logo";

// ─── How it works steps ──────────────────────────────────────────────

const HOW_IT_WORKS = [
  {
    step: 1,
    icon: "🔍",
    title: "Analyze",
    desc: "Enter your website URL. Our AI reads your brand, tone, products, and messaging.",
  },
  {
    step: 2,
    icon: "🧠",
    title: "Strategy",
    desc: "Get a psychological email-by-email game plan tailored to your campaign.",
  },
  {
    step: 3,
    icon: "✏️",
    title: "Review",
    desc: "Preview your voice profile and strategy. Edit anything that doesn't fit.",
  },
  {
    step: 4,
    icon: "✉️",
    title: "Write",
    desc: "Full email sequences written in your brand voice — subject lines, preheaders, body copy.",
  },
  {
    step: 5,
    icon: "🚀",
    title: "Upload",
    desc: "Send directly to Klaviyo, Bento, Mailchimp, Kit, or export for any platform.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "Qorvia wrote our entire Black Friday sequence in under 5 minutes. The emails sounded exactly like us — I was floored.",
    name: "Sarah K.",
    role: "Founder, The Bloom Co.",
    avatar: "SK",
  },
  {
    quote:
      "I used to spend 3 hours per email. Now I approve a strategy and it's done. This is what AI should feel like.",
    name: "Marcus L.",
    role: "Email Marketer, GiftHouse",
    avatar: "ML",
  },
  {
    quote:
      "The voice analysis is scary good. It actually captured our cheeky, direct tone. Our open rates are up 34%.",
    name: "Priya N.",
    role: "CMO, Sunday Studio",
    avatar: "PN",
  },
];

const FOOTER_LINKS = {
  Product: ["Features", "Pricing", "Changelog", "Roadmap"],
  Company: ["About", "Blog", "Careers", "Press"],
  Legal: ["Privacy", "Terms", "Cookies", "GDPR"],
};

export default function LandingPage() {
  return (
    <div className="min-h-screen" style={{ background: "#050A18" }}>
      {/* ── Nav ── */}
      <nav
        className="sticky top-0 z-50 border-b"
        style={{ borderColor: "#1A2744", background: "rgba(5,10,24,0.9)", backdropFilter: "blur(12px)" }}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Logo size={32} />
          <div className="hidden md:flex items-center gap-8">
            {["Features", "How it works", "Pricing"].map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase().replace(/ /g, "-")}`}
                className="nav-link text-sm font-medium"
              >
                {l}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/app"
              className="nav-link text-sm font-medium px-4 py-2 rounded-lg transition-colors"
            >
              Log in
            </Link>
            <Link
              href="/app"
              className="text-sm font-semibold px-5 py-2.5 rounded-xl transition-all duration-200 btn-primary"
            >
              Get Started Free
            </Link>
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="relative overflow-hidden">
        {/* Background glow */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(ellipse at center, rgba(37,99,235,0.15) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />

        <div className="relative max-w-4xl mx-auto px-6 pt-28 pb-24 text-center">
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium mb-8"
            style={{ background: "rgba(37,99,235,0.12)", border: "1px solid rgba(37,99,235,0.3)", color: "#60A5FA" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse inline-block" />
            Now in beta — free while we build
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight tracking-tight mb-6">
            <span style={{ color: "#F8FAFC" }}>Write your entire</span>
            <br />
            <span className="gradient-text">sales email sequence</span>
            <br />
            <span style={{ color: "#F8FAFC" }}>in minutes</span>
          </h1>

          <p className="text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed" style={{ color: "#94A3B8" }}>
            Qorvia analyzes your website, learns your brand voice, and writes
            complete email campaigns — ready to upload to Klaviyo, Bento,
            Mailchimp, or any platform you use.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/app"
              className="btn-primary w-full sm:w-auto px-8 py-4 rounded-xl text-base font-semibold"
            >
              Get Started Free →
            </Link>
            <a
              href="#how-it-works"
              className="w-full sm:w-auto px-8 py-4 rounded-xl text-base font-medium transition-all duration-200"
              style={{ border: "1px solid #1A2744", color: "#94A3B8" }}
            >
              See how it works
            </a>
          </div>

          {/* Social proof */}
          <p className="mt-8 text-sm" style={{ color: "#475569" }}>
            No credit card required · Setup in 60 seconds · Cancel anytime
          </p>

          {/* Hero mockup */}
          <div
            className="mt-16 rounded-2xl p-px mx-auto max-w-3xl"
            style={{ background: "linear-gradient(135deg, #2563EB 0%, #1A2744 50%, #2563EB 100%)" }}
          >
            <div className="rounded-2xl p-6 text-left" style={{ background: "#0A1628" }}>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full" style={{ background: "#475569" }} />
                <div className="w-3 h-3 rounded-full" style={{ background: "#475569" }} />
                <div className="w-3 h-3 rounded-full" style={{ background: "#475569" }} />
                <span className="ml-2 text-xs" style={{ color: "#475569" }}>app.qorvia.com</span>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div
                    className="text-xs px-2 py-1 rounded font-mono"
                    style={{ background: "rgba(16,185,129,0.15)", color: "#10B981" }}
                  >
                    ✓ Voice analyzed
                  </div>
                  <div className="h-px flex-1" style={{ background: "#1A2744" }} />
                </div>
                <div
                  className="rounded-xl p-4"
                  style={{ border: "1px solid rgba(37,99,235,0.3)", background: "rgba(37,99,235,0.05)" }}
                >
                  <p className="text-xs font-medium mb-1" style={{ color: "#60A5FA" }}>Subject Line A</p>
                  <p className="text-sm font-semibold" style={{ color: "#F8FAFC" }}>
                    She sacrificed everything. Give her something she&apos;ll treasure. 🌸
                  </p>
                </div>
                <div className="space-y-2">
                  {["Warm & celebratory tone detected", "Target: Women 28–55 buying gifts", "5-email sequence ready"].map((t) => (
                    <div key={t} className="flex items-center gap-2">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M2.5 7L5.5 10L11.5 4" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span className="text-xs" style={{ color: "#94A3B8" }}>{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section id="how-it-works" className="py-24 border-t" style={{ borderColor: "#1A2744" }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "#2563EB" }}>
              How it works
            </p>
            <h2 className="text-4xl font-bold mb-4" style={{ color: "#F8FAFC" }}>
              From zero to full campaign in 5 steps
            </h2>
            <p className="text-lg max-w-xl mx-auto" style={{ color: "#94A3B8" }}>
              No copywriting experience needed. Just your website URL and a few details.
            </p>
          </div>

          <div className="relative">
            <div
              className="absolute top-10 left-0 right-0 h-px hidden lg:block"
              style={{ background: "linear-gradient(90deg, transparent, #1A2744 10%, #1A2744 90%, transparent)" }}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
              {HOW_IT_WORKS.map((item) => (
                <div key={item.step} className="relative flex flex-col items-center text-center lg:items-start lg:text-left">
                  <div
                    className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl mb-4 relative z-10 transition-all duration-300"
                    style={{ background: "#0A1628", border: "1px solid #1A2744" }}
                  >
                    {item.icon}
                    <span
                      className="absolute -top-2 -right-2 w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center"
                      style={{ background: "#2563EB", color: "#fff" }}
                    >
                      {item.step}
                    </span>
                  </div>
                  <h3 className="font-semibold text-lg mb-2" style={{ color: "#F8FAFC" }}>
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: "#94A3B8" }}>
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Pricing ── */}
      <section id="pricing" className="py-24 border-t" style={{ borderColor: "#1A2744" }}>
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "#2563EB" }}>
              Pricing
            </p>
            <h2 className="text-4xl font-bold mb-4" style={{ color: "#F8FAFC" }}>
              Simple, honest pricing
            </h2>
            <p className="text-lg" style={{ color: "#94A3B8" }}>
              Choose the plan that fits how you work.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Subscription */}
            <div
              className="rounded-2xl p-8 relative overflow-hidden"
              style={{ border: "1px solid #2563EB", background: "#0A1628" }}
            >
              <div
                className="absolute top-0 right-0 w-48 h-48 rounded-full pointer-events-none"
                style={{
                  background: "radial-gradient(ellipse, rgba(37,99,235,0.15) 0%, transparent 70%)",
                  transform: "translate(30%, -30%)",
                }}
              />
              <div
                className="inline-block text-xs font-semibold px-3 py-1 rounded-full mb-6"
                style={{ background: "rgba(37,99,235,0.2)", color: "#60A5FA", border: "1px solid rgba(37,99,235,0.3)" }}
              >
                Most Popular
              </div>
              <h3 className="text-2xl font-bold mb-2" style={{ color: "#F8FAFC" }}>Subscription</h3>
              <div className="flex items-end gap-2 mb-6">
                <span className="text-5xl font-bold" style={{ color: "#F8FAFC" }}>$29</span>
                <span className="text-lg pb-1" style={{ color: "#475569" }}>/month</span>
              </div>
              <p className="text-sm mb-8" style={{ color: "#94A3B8" }}>
                Uses our hosted AI API. Generate unlimited campaigns. Perfect for store owners and email marketers.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Unlimited email sequences",
                  "All platforms (Klaviyo, Bento, Mailchimp, Kit)",
                  "Voice profile saved between campaigns",
                  "A/B subject line testing",
                  "Priority support",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <svg className="shrink-0 mt-0.5" width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <circle cx="8" cy="8" r="8" fill="rgba(37,99,235,0.2)" />
                      <path d="M4.5 8L6.5 10L11.5 5.5" stroke="#60A5FA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className="text-sm" style={{ color: "#94A3B8" }}>{f}</span>
                  </li>
                ))}
              </ul>
              <Link href="/app" className="btn-primary block text-center py-3.5 rounded-xl font-semibold">
                Start Free Trial
              </Link>
            </div>

            {/* One-time */}
            <div
              className="rounded-2xl p-8"
              style={{ border: "1px solid #1A2744", background: "#0A1628" }}
            >
              <div
                className="inline-block text-xs font-semibold px-3 py-1 rounded-full mb-6"
                style={{ background: "rgba(167,139,250,0.1)", color: "#A78BFA", border: "1px solid rgba(167,139,250,0.2)" }}
              >
                For Developers
              </div>
              <h3 className="text-2xl font-bold mb-2" style={{ color: "#F8FAFC" }}>One-Time Skill</h3>
              <div className="flex items-end gap-2 mb-6">
                <span className="text-5xl font-bold" style={{ color: "#F8FAFC" }}>$149</span>
                <span className="text-lg pb-1" style={{ color: "#475569" }}>one-time</span>
              </div>
              <p className="text-sm mb-8" style={{ color: "#94A3B8" }}>
                Install Qorvia as a Claude Code skill. Runs on your own API key. Full source access.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Runs in Claude Code locally",
                  "Your own Anthropic API key",
                  "Full source code included",
                  "Lifetime updates",
                  "No monthly fees",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <svg className="shrink-0 mt-0.5" width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <circle cx="8" cy="8" r="8" fill="rgba(167,139,250,0.1)" />
                      <path d="M4.5 8L6.5 10L11.5 5.5" stroke="#A78BFA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className="text-sm" style={{ color: "#94A3B8" }}>{f}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className="w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-200"
                style={{ border: "1px solid #1A2744", color: "#94A3B8", background: "transparent" }}
              >
                Buy Once → Use Forever
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-24 border-t" style={{ borderColor: "#1A2744" }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "#2563EB" }}>
              Testimonials
            </p>
            <h2 className="text-4xl font-bold" style={{ color: "#F8FAFC" }}>
              Loved by email marketers
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="rounded-2xl p-6 space-y-5"
                style={{ border: "1px solid #1A2744", background: "#0A1628" }}
              >
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="#F59E0B">
                      <path d="M7 1L8.6 5.2H13L9.5 7.7L10.9 12L7 9.3L3.1 12L4.5 7.7L1 5.2H5.4L7 1Z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "#94A3B8" }}>
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                    style={{ background: "rgba(37,99,235,0.2)", color: "#60A5FA" }}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold" style={{ color: "#F8FAFC" }}>{t.name}</p>
                    <p className="text-xs" style={{ color: "#475569" }}>{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA banner ── */}
      <section className="py-24 border-t" style={{ borderColor: "#1A2744" }}>
        <div className="max-w-3xl mx-auto px-6 text-center">
          <div
            className="rounded-3xl p-12 relative overflow-hidden"
            style={{
              background: "linear-gradient(135deg, rgba(37,99,235,0.15) 0%, rgba(167,139,250,0.1) 100%)",
              border: "1px solid rgba(37,99,235,0.2)",
            }}
          >
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: "radial-gradient(ellipse at center, rgba(37,99,235,0.12) 0%, transparent 70%)" }}
            />
            <h2 className="text-4xl font-bold mb-4 relative" style={{ color: "#F8FAFC" }}>
              Ready to write better emails, faster?
            </h2>
            <p className="text-lg mb-8 relative" style={{ color: "#94A3B8" }}>
              Join hundreds of brands using Qorvia to generate high-converting email campaigns.
            </p>
            <Link
              href="/app"
              className="btn-primary inline-block px-10 py-4 rounded-xl text-base font-semibold relative"
            >
              Get Started Free →
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t py-16" style={{ borderColor: "#1A2744" }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-2 md:col-span-1">
              <Logo size={28} />
              <p className="mt-4 text-sm leading-relaxed" style={{ color: "#475569" }}>
                AI-powered sales email sequences for modern e-commerce brands.
              </p>
            </div>
            {Object.entries(FOOTER_LINKS).map(([category, links]) => (
              <div key={category}>
                <h4 className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: "#475569" }}>
                  {category}
                </h4>
                <ul className="space-y-2.5">
                  {links.map((l) => (
                    <li key={l}>
                      <a href="#" className="footer-link text-sm">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div
            className="flex flex-col sm:flex-row items-center justify-between pt-8 gap-4"
            style={{ borderTop: "1px solid #1A2744" }}
          >
            <p className="text-sm" style={{ color: "#475569" }}>
              © 2026 Qorvia. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              {["Twitter", "LinkedIn", "GitHub"].map((s) => (
                <a key={s} href="#" className="footer-link text-sm">
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
