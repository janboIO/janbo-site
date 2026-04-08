"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Logo from "@/components/Logo";
import StepIndicator from "@/components/StepIndicator";
import PlatformSelector, { platforms } from "@/components/PlatformSelector";
import VoiceProfileCard from "@/components/VoiceProfileCard";
import StrategyTable, { StrategyRow } from "@/components/StrategyTable";
import EmailCard, { GeneratedEmail } from "@/components/EmailCard";

// ─── Placeholder data ───────────────────────────────────────────────

const VOICE_PROFILE = {
  tone: "Warm & Celebratory",
  style: "Conversational with emotional storytelling",
  targetAudience: "Women 28–55, buying gifts for mothers & loved ones",
  brandVoice: "Heartfelt, premium, community-driven",
  sellingPoints: [
    "Handcrafted quality",
    "Free gift wrapping",
    "Same-day dispatch",
    "Lifetime guarantee",
    "Personalisation options",
  ],
};

const STRATEGY_DATA: StrategyRow[] = [
  {
    emailNum: 1,
    angle: "Teaser / Curiosity",
    hook: "Something special is coming for the most important woman in your life…",
    cta: "Get Early Access",
  },
  {
    emailNum: 2,
    angle: "Emotional — Love & Appreciation",
    hook: "She did everything for you. Here's how to say thank you properly.",
    cta: "Shop the Collection",
  },
  {
    emailNum: 3,
    angle: "Social Proof & Bestsellers",
    hook: "12,000 mums already loved by our customers — see what sold out last year",
    cta: "See Bestsellers",
  },
  {
    emailNum: 4,
    angle: "Urgency — Running Out of Time",
    hook: "⏰ Only 3 days left for guaranteed delivery before Mother's Day",
    cta: "Order Now – Beat the Deadline",
  },
  {
    emailNum: 5,
    angle: "Last Chance + Sweetener",
    hook: "Final hours: 20% off + free gift wrapping ends at midnight",
    cta: "Claim Your Discount",
  },
];

const GENERATED_EMAILS: GeneratedEmail[] = [
  {
    emailNum: 1,
    subjectA: "Something special is coming for Mum 🌸",
    subjectB: "We've been keeping a secret…",
    preheader: "Get first access before we open to everyone else.",
    body: `Hi [First Name],

Mother's Day is just around the corner — and this year, we wanted to give our most loyal customers first dibs.

For the past few months, we've been putting together our most beautiful Mother's Day collection yet. Handcrafted pieces, new personalisation options, and a few surprises we think she'll absolutely love.

We're not ready to show everything just yet — but we wanted you to be the first to know.

Click below to get early access when we launch in 24 hours.

→ [Get Early Access]

Talk soon,
The Team at [Brand]

P.S. We're only holding early access for 48 hours. After that, it opens to everyone.`,
  },
  {
    emailNum: 2,
    subjectA: "She sacrificed everything. Give her something she'll treasure.",
    subjectB: "The gift she actually wants this Mother's Day",
    preheader: "Our heartfelt collection is now live — with free gift wrapping.",
    body: `Hi [First Name],

Think about everything she's done for you.

The early mornings. The late nights. The dinners made when she was exhausted. The quiet sacrifices nobody saw.

This Mother's Day, we believe she deserves something that says: *I see you. I appreciate you. I love you.*

Our new Mother's Day collection is now live — featuring:

✦ Handcrafted gifts made with genuine care
✦ Personalisation options to make it truly hers
✦ Free gift wrapping on every order
✦ Same-day dispatch if you order before 1pm

Every piece comes beautifully boxed, ready to make her smile.

→ [Shop the Mother's Day Collection]

With love,
[Brand]`,
  },
  {
    emailNum: 3,
    subjectA: "What 12,000 mums actually loved (our bestsellers revealed)",
    subjectB: "Last year these sold out in 48 hours. Stock is limited.",
    preheader: "Real reviews from real customers — see what's flying off the shelves.",
    body: `Hi [First Name],

We thought you'd want to know what's already selling fast.

Every year, a handful of gifts become absolute fan-favourites. Last year they sold out so fast we had to close our waitlist.

This year, we're giving you the inside scoop early:

⭐ The [Product Name] — "She cried happy tears. Best gift I've ever given." — Sarah M.

⭐ The [Product Name] — "Completely sold out last Mother's Day. Back by popular demand." — 4.9★ from 847 reviews

⭐ The [Product Name] — Our most personalised piece yet. Ships with a handwritten card.

Stock is genuinely limited this year. We can't make more.

→ [View Bestsellers Before They Sell Out]

Don't wait,
[Brand]`,
  },
  {
    emailNum: 4,
    subjectA: "⏰ 3 days left — will your gift arrive in time?",
    subjectB: "Ordering deadline: [Date] at 5pm",
    preheader: "Don't risk a late delivery. Order today with guaranteed dispatch.",
    body: `Hi [First Name],

Quick note — the clock is ticking.

To guarantee your gift arrives before Mother's Day, you need to order by [Date] at 5pm.

After that, we can't promise delivery in time.

Here's what you get when you order today:

✓ Guaranteed pre-Mother's Day delivery
✓ Free gift wrapping (just select at checkout)
✓ Personalised message included at no extra cost
✓ Tracked shipping with real-time updates

We've had customers email us every year saying they wish they'd ordered sooner. Don't be that person.

→ [Order Now — Beat the Deadline]

We've got you,
[Brand]

P.S. Use code MDAY20 for 20% off today only.`,
  },
  {
    emailNum: 5,
    subjectA: "Last chance: 20% off + free gift wrap ends at midnight",
    subjectB: "This is your final reminder (we mean it)",
    preheader: "Code MDAY20 expires in a few hours. Don't forget Mum.",
    body: `Hi [First Name],

This is the last email we'll send about Mother's Day.

Tonight at midnight, our 20% discount code expires and we can no longer guarantee delivery before the big day.

Use code: MDAY20

→ [Claim Your 20% Discount Now]

What you'll get:
• 20% off everything in the Mother's Day collection
• Free gift wrapping included
• Express shipping still available
• Handwritten card with every order

We know life gets busy. We know it's easy to forget. That's exactly why we sent this reminder.

She deserves to feel celebrated.

→ [Order Before Midnight]

From all of us at [Brand],
Happy Mother's Day. 💐`,
  },
];

// ─── Loading messages ────────────────────────────────────────────────

const LOADING_MESSAGES = [
  "Analyzing your website…",
  "Reading your product pages…",
  "Identifying your brand voice…",
  "Building your voice profile…",
  "Planning campaign strategy…",
  "Almost ready…",
];

// ─── Main component ──────────────────────────────────────────────────

const STEP_LABELS = ["Setup", "Voice Analysis", "Strategy", "Emails"];

const OCCASIONS = [
  "Mother's Day",
  "Christmas",
  "Valentine's Day",
  "Black Friday",
  "Product Launch",
  "Custom",
];

interface FormData {
  url: string;
  platform: string;
  occasion: string;
  offer: string;
  startDate: string;
  endDate: string;
  emailCount: number;
}

export default function AppPage() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormData>({
    url: "",
    platform: "klaviyo",
    occasion: "Mother's Day",
    offer: "",
    startDate: "",
    endDate: "",
    emailCount: 5,
  });
  const [loadingIdx, setLoadingIdx] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [strategy, setStrategy] = useState<StrategyRow[]>(STRATEGY_DATA);
  const [activeEmail, setActiveEmail] = useState(0);
  const [uploaded, setUploaded] = useState(false);

  // Cycle loading messages
  useEffect(() => {
    if (!isLoading) return;
    const id = setInterval(() => {
      setLoadingIdx((i) => (i + 1) % LOADING_MESSAGES.length);
    }, 900);
    return () => clearInterval(id);
  }, [isLoading]);

  const handleAnalyze = () => {
    setIsLoading(true);
    setShowProfile(false);
    setLoadingIdx(0);
    setStep(2);
    setTimeout(() => {
      setIsLoading(false);
      setShowProfile(true);
    }, 4500);
  };

  const platformLabel =
    platforms.find((p) => p.value === form.platform)?.label ?? "Platform";

  const displayUrl = form.url || "yourwebsite.com";

  return (
    <div className="min-h-screen" style={{ background: "#050A18" }}>
      {/* Nav */}
      <nav
        className="sticky top-0 z-50 border-b"
        style={{ borderColor: "#1A2744", background: "rgba(5,10,24,0.9)", backdropFilter: "blur(12px)" }}
      >
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/">
            <Logo size={28} />
          </Link>
          <span className="text-sm" style={{ color: "#475569" }}>
            Campaign Builder
          </span>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-4 py-10">
        {/* Step indicator */}
        <div className="mb-10">
          <StepIndicator currentStep={step} steps={STEP_LABELS} />
        </div>

        {/* ── STEP 1: Setup ── */}
        {step === 1 && (
          <div className="animate-fade-in space-y-8">
            <div>
              <h1 className="text-2xl font-bold mb-1" style={{ color: "#F8FAFC" }}>
                Set up your campaign
              </h1>
              <p className="text-sm" style={{ color: "#475569" }}>
                Tell us about your brand and campaign goals.
              </p>
            </div>

            <div className="space-y-6">
              {/* URL */}
              <Field label="Your website URL">
                <input
                  type="url"
                  placeholder="https://yourstore.com"
                  value={form.url}
                  onChange={(e) => setForm({ ...form, url: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl text-sm input-dark"
                />
              </Field>

              {/* Platform */}
              <Field label="Email platform">
                <PlatformSelector
                  value={form.platform}
                  onChange={(v) => setForm({ ...form, platform: v })}
                />
              </Field>

              {/* Occasion */}
              <Field label="Campaign occasion">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {OCCASIONS.map((occ) => (
                    <button
                      key={occ}
                      type="button"
                      onClick={() => setForm({ ...form, occasion: occ })}
                      className="px-4 py-3 rounded-xl text-sm font-medium text-left transition-all duration-200"
                      style={
                        form.occasion === occ
                          ? {
                              borderColor: "#2563EB",
                              background: "rgba(37,99,235,0.12)",
                              border: "1px solid #2563EB",
                              color: "#60A5FA",
                            }
                          : {
                              border: "1px solid #1A2744",
                              background: "#0A1628",
                              color: "#94A3B8",
                            }
                      }
                    >
                      {occ}
                    </button>
                  ))}
                </div>
              </Field>

              {/* Offer */}
              <Field label="Your offer or discount">
                <input
                  type="text"
                  placeholder="e.g. 20% off, free shipping, buy 2 get 1 free"
                  value={form.offer}
                  onChange={(e) => setForm({ ...form, offer: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl text-sm input-dark"
                />
              </Field>

              {/* Dates */}
              <div className="grid grid-cols-2 gap-4">
                <Field label="Campaign start date">
                  <input
                    type="date"
                    value={form.startDate}
                    onChange={(e) => setForm({ ...form, startDate: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl text-sm input-dark"
                  />
                </Field>
                <Field label="Campaign end date">
                  <input
                    type="date"
                    value={form.endDate}
                    onChange={(e) => setForm({ ...form, endDate: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl text-sm input-dark"
                  />
                </Field>
              </div>

              {/* Email count */}
              <Field label={`Number of emails in sequence: ${form.emailCount}`}>
                <div className="space-y-2">
                  <input
                    type="range"
                    min={3}
                    max={10}
                    value={form.emailCount}
                    onChange={(e) => setForm({ ...form, emailCount: +e.target.value })}
                    className="w-full accent-blue-600"
                  />
                  <div className="flex justify-between text-xs" style={{ color: "#475569" }}>
                    <span>3 emails</span>
                    <span>10 emails</span>
                  </div>
                </div>
              </Field>
            </div>

            <button
              type="button"
              onClick={handleAnalyze}
              className="btn-primary w-full py-4 rounded-xl font-semibold text-base"
            >
              Analyze My Website →
            </button>
          </div>
        )}

        {/* ── STEP 2: Voice Analysis ── */}
        {step === 2 && (
          <div className="animate-fade-in space-y-8">
            <div>
              <h1 className="text-2xl font-bold mb-1" style={{ color: "#F8FAFC" }}>
                Voice Analysis
              </h1>
              <p className="text-sm" style={{ color: "#475569" }}>
                We&apos;re analyzing {displayUrl} to build your brand voice profile.
              </p>
            </div>

            {isLoading && (
              <div className="flex flex-col items-center py-16 space-y-6">
                {/* Spinner */}
                <div className="relative w-16 h-16">
                  <div
                    className="absolute inset-0 rounded-full animate-spin-slow"
                    style={{
                      border: "3px solid #1A2744",
                      borderTopColor: "#2563EB",
                    }}
                  />
                  <div
                    className="absolute inset-2 rounded-full"
                    style={{ background: "rgba(37,99,235,0.1)" }}
                  />
                </div>

                <div className="text-center space-y-2">
                  <p
                    className="font-semibold text-base"
                    style={{ color: "#F8FAFC", minHeight: 28 }}
                  >
                    {LOADING_MESSAGES[loadingIdx]}
                  </p>
                  <p className="text-sm" style={{ color: "#475569" }}>
                    This takes about 10 seconds with the real API
                  </p>
                </div>

                {/* Skeleton cards */}
                <div className="w-full space-y-3 mt-4">
                  <div className="skeleton h-12 w-full" />
                  <div className="skeleton h-12 w-3/4" />
                  <div className="skeleton h-20 w-full" />
                </div>
              </div>
            )}

            {showProfile && (
              <div className="space-y-6">
                <VoiceProfileCard data={VOICE_PROFILE} url={displayUrl} />
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="btn-primary w-full py-4 rounded-xl font-semibold text-base"
                >
                  This looks right, generate strategy →
                </button>
                <button
                  type="button"
                  onClick={() => { setStep(1); setShowProfile(false); }}
                  className="w-full py-3 rounded-xl text-sm font-medium transition-colors"
                  style={{ color: "#475569", border: "1px solid #1A2744", background: "transparent" }}
                >
                  ← Back and adjust settings
                </button>
              </div>
            )}
          </div>
        )}

        {/* ── STEP 3: Campaign Strategy ── */}
        {step === 3 && (
          <div className="animate-fade-in space-y-8">
            <div>
              <h1 className="text-2xl font-bold mb-1" style={{ color: "#F8FAFC" }}>
                Campaign Strategy
              </h1>
              <p className="text-sm" style={{ color: "#475569" }}>
                Here&apos;s your {form.occasion} email strategy. Click any cell to edit.
              </p>
            </div>

            <div
              className="rounded-xl p-4 flex items-center gap-3"
              style={{ background: "rgba(37,99,235,0.08)", border: "1px solid rgba(37,99,235,0.2)" }}
            >
              <span className="text-2xl">🧠</span>
              <div>
                <p className="text-sm font-medium" style={{ color: "#F8FAFC" }}>
                  AI-generated strategy for {form.occasion}
                </p>
                <p className="text-xs" style={{ color: "#475569" }}>
                  Based on proven email marketing frameworks. All cells are editable.
                </p>
              </div>
            </div>

            <StrategyTable rows={strategy} onChange={setStrategy} />

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="py-3 px-6 rounded-xl text-sm font-medium transition-colors"
                style={{ color: "#475569", border: "1px solid #1A2744", background: "transparent" }}
              >
                ← Back
              </button>
              <button
                type="button"
                onClick={() => setStep(4)}
                className="btn-primary flex-1 py-4 rounded-xl font-semibold text-base"
              >
                Approve Strategy & Write Emails →
              </button>
            </div>
          </div>
        )}

        {/* ── STEP 4: Generated Emails ── */}
        {step === 4 && (
          <div className="animate-fade-in space-y-8">
            <div>
              <h1 className="text-2xl font-bold mb-1" style={{ color: "#F8FAFC" }}>
                Generated Emails
              </h1>
              <p className="text-sm" style={{ color: "#475569" }}>
                Your {form.occasion} sequence is ready. Review, copy, and upload.
              </p>
            </div>

            {/* Email tabs */}
            <div className="flex gap-2 overflow-x-auto pb-1">
              {GENERATED_EMAILS.slice(0, form.emailCount).map((e, i) => (
                <button
                  key={e.emailNum}
                  type="button"
                  onClick={() => setActiveEmail(i)}
                  className="shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                  style={
                    activeEmail === i
                      ? {
                          background: "#2563EB",
                          color: "#fff",
                          boxShadow: "0 0 12px rgba(37,99,235,0.4)",
                        }
                      : {
                          border: "1px solid #1A2744",
                          background: "#0A1628",
                          color: "#94A3B8",
                        }
                  }
                >
                  Email {e.emailNum}
                </button>
              ))}
            </div>

            {/* Email card */}
            <EmailCard email={GENERATED_EMAILS[activeEmail]} />

            {/* Navigation between emails */}
            <div className="flex justify-between">
              <button
                type="button"
                onClick={() => setActiveEmail(Math.max(0, activeEmail - 1))}
                disabled={activeEmail === 0}
                className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
                style={{
                  border: "1px solid #1A2744",
                  background: "#0A1628",
                  color: activeEmail === 0 ? "#1A2744" : "#94A3B8",
                  cursor: activeEmail === 0 ? "not-allowed" : "pointer",
                }}
              >
                ← Previous
              </button>
              <button
                type="button"
                onClick={() => setActiveEmail(Math.min(form.emailCount - 1, activeEmail + 1))}
                disabled={activeEmail === form.emailCount - 1}
                className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
                style={{
                  border: "1px solid #1A2744",
                  background: "#0A1628",
                  color: activeEmail === form.emailCount - 1 ? "#1A2744" : "#94A3B8",
                  cursor: activeEmail === form.emailCount - 1 ? "not-allowed" : "pointer",
                }}
              >
                Next →
              </button>
            </div>

            {/* Upload / success */}
            {!uploaded ? (
              <button
                type="button"
                onClick={() => setUploaded(true)}
                className="btn-primary w-full py-4 rounded-xl font-semibold text-base animate-pulse-glow"
              >
                Upload to {platformLabel} →
              </button>
            ) : (
              <div
                className="rounded-2xl p-8 text-center animate-fade-in"
                style={{ border: "1px solid rgba(16,185,129,0.3)", background: "rgba(16,185,129,0.08)" }}
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ background: "rgba(16,185,129,0.2)" }}
                >
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <path d="M6 16L13 23L26 9" stroke="#10B981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2" style={{ color: "#10B981" }}>
                  Your emails are ready to schedule!
                </h3>
                <p className="text-sm" style={{ color: "#475569" }}>
                  {form.emailCount} emails uploaded to {platformLabel} successfully.
                </p>
                <button
                  type="button"
                  onClick={() => { setStep(1); setUploaded(false); setActiveEmail(0); }}
                  className="mt-6 px-6 py-3 rounded-xl text-sm font-medium transition-colors"
                  style={{ border: "1px solid #1A2744", color: "#94A3B8", background: "transparent" }}
                >
                  Start a new campaign
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => setStep(3)}
              className="w-full py-3 rounded-xl text-sm font-medium transition-colors"
              style={{ color: "#475569", border: "1px solid #1A2744", background: "transparent" }}
            >
              ← Back to strategy
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

// ─── Helper ─────────────────────────────────────────────────────────

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium block" style={{ color: "#94A3B8" }}>
        {label}
      </label>
      {children}
    </div>
  );
}
