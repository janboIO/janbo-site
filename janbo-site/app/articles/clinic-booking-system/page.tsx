import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StarfieldBackground from "@/components/StarfieldBackground";
import CustomCursor from "@/components/CustomCursor";

export const metadata: Metadata = {
  title: "I Built a Clinic Booking System with a Single Prompt. Here's What Actually Happened.",
  description:
    "A complete Oslo clinic booking app — four-step patient flow, admin dashboard, Resend emails, SQLite database — scaffolded in one Claude Code session. Honest notes on what worked and where I had to push back.",
  openGraph: {
    title: "I Built a Clinic Booking System with a Single Prompt.",
    description:
      "Complete Oslo clinic booking system built in a single vibe coding session. Honest notes on design decisions and where Claude Code needed correction.",
    type: "article",
  },
};

/* ─── Hero SVG ────────────────────────────────────────────────────────────── */
function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 1200 480"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full"
      aria-hidden="true"
    >
      {/* Background */}
      <rect width="1200" height="480" fill="#050A18" />

      {/* Subtle grid */}
      {Array.from({ length: 13 }).map((_, i) => (
        <line
          key={`vg-${i}`}
          x1={i * 100}
          y1="0"
          x2={i * 100}
          y2="480"
          stroke="rgba(0,245,212,0.04)"
          strokeWidth="1"
        />
      ))}
      {Array.from({ length: 6 }).map((_, i) => (
        <line
          key={`hg-${i}`}
          x1="0"
          y1={i * 96}
          x2="1200"
          y2={i * 96}
          stroke="rgba(0,245,212,0.04)"
          strokeWidth="1"
        />
      ))}

      {/* Glow orb behind calendar */}
      <ellipse cx="600" cy="240" rx="340" ry="200" fill="rgba(0,245,212,0.04)" />
      <ellipse cx="600" cy="240" rx="200" ry="120" fill="rgba(0,245,212,0.06)" />

      {/* ─── Calendar card ─────────────────────────────────────────── */}
      <rect x="320" y="60" width="560" height="360" rx="20" fill="#0D1526" stroke="rgba(0,245,212,0.15)" strokeWidth="1.5" />

      {/* Calendar header bar */}
      <rect x="320" y="60" width="560" height="64" rx="20" fill="#0D1526" />
      <rect x="320" y="104" width="560" height="20" fill="#0D1526" />
      {/* Round top corners only via clip */}
      <rect x="320" y="104" width="560" height="20" fill="#111D33" />

      {/* Month label */}
      <text x="396" y="100" fontFamily="system-ui, sans-serif" fontSize="18" fontWeight="700" fill="#E8EDF5">
        April 2025
      </text>

      {/* Nav arrows */}
      <circle cx="356" cy="92" r="16" fill="rgba(0,245,212,0.08)" />
      <path d="M360 92 L352 92 M355 88 L351 92 L355 96" stroke="#00F5D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="844" cy="92" r="16" fill="rgba(0,245,212,0.08)" />
      <path d="M840 92 L848 92 M845 88 L849 92 L845 96" stroke="#00F5D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Day headers */}
      {["Mon", "Tue", "Wed", "Thu", "Fri"].map((d, i) => (
        <text
          key={d}
          x={396 + i * 84}
          y="148"
          fontFamily="system-ui, sans-serif"
          fontSize="11"
          fontWeight="600"
          fill="rgba(232,237,245,0.4)"
          textAnchor="middle"
        >
          {d}
        </text>
      ))}

      {/* Slot rows — 3 rows of 5 days */}
      {[0, 1, 2].map((row) =>
        [0, 1, 2, 3, 4].map((col) => {
          const x = 356 + col * 84;
          const y = 168 + row * 68;
          const isSelected = row === 0 && col === 1;
          const isBooked = (row === 0 && col === 3) || (row === 1 && col === 0) || (row === 2 && col === 2);
          const isToday = row === 0 && col === 0;

          return (
            <g key={`slot-${row}-${col}`}>
              <rect
                x={x - 28}
                y={y - 22}
                width="56"
                height="44"
                rx="10"
                fill={
                  isSelected
                    ? "rgba(0,245,212,0.18)"
                    : isBooked
                    ? "rgba(232,237,245,0.04)"
                    : "rgba(255,255,255,0.04)"
                }
                stroke={
                  isSelected
                    ? "#00F5D4"
                    : isToday
                    ? "rgba(245,166,35,0.5)"
                    : "rgba(232,237,245,0.07)"
                }
                strokeWidth={isSelected || isToday ? "1.5" : "1"}
              />
              <text
                x={x}
                y={y - 4}
                fontFamily="system-ui, sans-serif"
                fontSize="14"
                fontWeight="600"
                fill={isSelected ? "#00F5D4" : isBooked ? "rgba(232,237,245,0.2)" : "#E8EDF5"}
                textAnchor="middle"
              >
                {1 + row * 5 + col}
              </text>
              {isBooked && (
                <text
                  x={x}
                  y={y + 12}
                  fontFamily="system-ui, sans-serif"
                  fontSize="9"
                  fill="rgba(232,237,245,0.2)"
                  textAnchor="middle"
                >
                  Full
                </text>
              )}
              {isSelected && (
                <text
                  x={x}
                  y={y + 12}
                  fontFamily="system-ui, sans-serif"
                  fontSize="9"
                  fontWeight="600"
                  fill="#00F5D4"
                  textAnchor="middle"
                >
                  09:30
                </text>
              )}
              {isToday && !isSelected && (
                <circle cx={x} cy={y + 12} r="2.5" fill="#F5A623" />
              )}
            </g>
          );
        })
      )}

      {/* ─── Booking card (right side overlay) ─────────────────────── */}
      <rect x="720" y="200" width="220" height="170" rx="14" fill="#0A1628" stroke="rgba(0,245,212,0.2)" strokeWidth="1.5" />
      <text x="740" y="230" fontFamily="system-ui, sans-serif" fontSize="11" fontWeight="600" fill="rgba(0,245,212,0.7)">
        BOOKING CONFIRMED
      </text>
      <text x="740" y="254" fontFamily="system-ui, sans-serif" fontSize="13" fontWeight="700" fill="#E8EDF5">
        Dr. Ingrid Hansen
      </text>
      <text x="740" y="272" fontFamily="system-ui, sans-serif" fontSize="11" fill="rgba(232,237,245,0.45)">
        Cardiologist
      </text>
      <line x1="740" y1="285" x2="920" y2="285" stroke="rgba(0,245,212,0.1)" strokeWidth="1" />
      <text x="740" y="305" fontFamily="system-ui, sans-serif" fontSize="11" fill="rgba(232,237,245,0.45)">
        Tue 2 April · 09:30
      </text>
      <text x="740" y="323" fontFamily="system-ui, sans-serif" fontSize="11" fill="rgba(232,237,245,0.45)">
        Sentrum Klinikk
      </text>
      {/* Checkmark badge */}
      <circle cx="900" cy="225" r="14" fill="rgba(0,245,212,0.15)" />
      <path d="M892 225 L897 230 L908 219" stroke="#00F5D4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      {/* Step badges — bottom left */}
      {["Location", "Doctor", "Date & Time", "Details"].map((label, i) => (
        <g key={label}>
          <circle
            cx={356 + i * 110}
            cy={430}
            r="12"
            fill={i < 3 ? "rgba(0,245,212,0.15)" : "rgba(232,237,245,0.06)"}
            stroke={i < 3 ? "#00F5D4" : "rgba(232,237,245,0.12)"}
            strokeWidth="1"
          />
          <text
            x={356 + i * 110}
            y={434}
            fontFamily="system-ui, sans-serif"
            fontSize="10"
            fontWeight="700"
            fill={i < 3 ? "#00F5D4" : "rgba(232,237,245,0.3)"}
            textAnchor="middle"
          >
            {i < 3 ? "✓" : i + 1}
          </text>
          {i < 3 && (
            <line
              x1={368 + i * 110}
              y1={430}
              x2={444 + i * 110}
              y2={430}
              stroke="rgba(0,245,212,0.25)"
              strokeWidth="1"
              strokeDasharray="3 2"
            />
          )}
          <text
            x={356 + i * 110}
            y={454}
            fontFamily="system-ui, sans-serif"
            fontSize="9"
            fill={i < 3 ? "rgba(0,245,212,0.6)" : "rgba(232,237,245,0.2)"}
            textAnchor="middle"
          >
            {label}
          </text>
        </g>
      ))}

      {/* Subtle gold accent dots */}
      <circle cx="180" cy="120" r="3" fill="rgba(245,166,35,0.4)" />
      <circle cx="200" cy="200" r="2" fill="rgba(245,166,35,0.25)" />
      <circle cx="1020" cy="340" r="3" fill="rgba(245,166,35,0.4)" />
      <circle cx="1000" cy="150" r="2" fill="rgba(0,245,212,0.3)" />
      <circle cx="160" cy="350" r="2" fill="rgba(0,245,212,0.3)" />
    </svg>
  );
}

/* ─── Inline Diagram 1: 4-step booking flow ──────────────────────────────── */
function BookingFlowDiagram() {
  const steps = [
    { n: "1", label: "Choose Location", sub: "3 Oslo clinics" },
    { n: "2", label: "Pick a Doctor", sub: "6 specialists" },
    { n: "3", label: "Select a Slot", sub: "30-min windows" },
    { n: "4", label: "Your Details", sub: "Name, email, reason" },
  ];

  return (
    <div
      className="my-10 rounded-2xl p-8 overflow-x-auto"
      style={{ background: "rgba(13,21,38,0.8)", border: "1px solid rgba(0,245,212,0.1)" }}
    >
      <p className="font-dm text-xs text-cyan/50 uppercase tracking-widest mb-6">
        Patient booking flow
      </p>
      <svg viewBox="0 0 720 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full min-w-[480px]">
        {steps.map((step, i) => {
          const cx = 80 + i * 186;
          return (
            <g key={step.n}>
              {/* Connector line */}
              {i < steps.length - 1 && (
                <line
                  x1={cx + 32}
                  y1={44}
                  x2={cx + 186 - 32}
                  y2={44}
                  stroke="rgba(0,245,212,0.25)"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                />
              )}
              {/* Circle */}
              <circle cx={cx} cy={44} r={28} fill="rgba(0,245,212,0.1)" stroke="#00F5D4" strokeWidth="1.5" />
              <text x={cx} y={49} fontFamily="system-ui" fontSize="18" fontWeight="700" fill="#00F5D4" textAnchor="middle">
                {step.n}
              </text>
              {/* Label */}
              <text x={cx} y={88} fontFamily="system-ui" fontSize="12" fontWeight="600" fill="#E8EDF5" textAnchor="middle">
                {step.label}
              </text>
              <text x={cx} y={104} fontFamily="system-ui" fontSize="10" fill="rgba(232,237,245,0.4)" textAnchor="middle">
                {step.sub}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/* ─── Inline Diagram 2: Admin dashboard wireframe ────────────────────────── */
function AdminWireframeDiagram() {
  return (
    <div
      className="my-10 rounded-2xl p-8 overflow-x-auto"
      style={{ background: "rgba(13,21,38,0.8)", border: "1px solid rgba(0,245,212,0.1)" }}
    >
      <p className="font-dm text-xs text-cyan/50 uppercase tracking-widest mb-6">
        Admin dashboard layout
      </p>
      <svg viewBox="0 0 680 340" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full min-w-[480px]">
        {/* Outer frame */}
        <rect x="10" y="10" width="660" height="320" rx="12" fill="rgba(5,10,24,0.8)" stroke="rgba(0,245,212,0.15)" strokeWidth="1" />

        {/* Header bar */}
        <rect x="10" y="10" width="660" height="44" rx="12" fill="rgba(0,245,212,0.06)" />
        <rect x="10" y="44" width="660" height="10" fill="rgba(0,245,212,0.06)" />
        <text x="30" y="37" fontFamily="system-ui" fontSize="12" fontWeight="700" fill="rgba(232,237,245,0.7)">
          Clinic Dashboard
        </text>
        <rect x="560" y="20" width="80" height="22" rx="5" fill="rgba(232,237,245,0.06)" stroke="rgba(232,237,245,0.1)" strokeWidth="1" />
        <text x="600" y="35" fontFamily="system-ui" fontSize="9" fill="rgba(232,237,245,0.4)" textAnchor="middle">
          Log out
        </text>

        {/* Today badge */}
        <rect x="30" y="68" width="140" height="56" rx="10" fill="rgba(0,245,212,0.08)" stroke="rgba(0,245,212,0.2)" strokeWidth="1" />
        <text x="50" y="88" fontFamily="system-ui" fontSize="9" fill="rgba(0,245,212,0.6)">TODAY'S BOOKINGS</text>
        <text x="50" y="112" fontFamily="system-ui" fontSize="28" fontWeight="700" fill="#00F5D4">12</text>

        {/* View toggle */}
        <rect x="190" y="68" width="92" height="32" rx="7" fill="rgba(0,245,212,0.12)" stroke="#00F5D4" strokeWidth="1" />
        <text x="236" y="88" fontFamily="system-ui" fontSize="9" fontWeight="600" fill="#00F5D4" textAnchor="middle">
          List View
        </text>
        <rect x="290" y="68" width="92" height="32" rx="7" fill="rgba(232,237,245,0.04)" stroke="rgba(232,237,245,0.1)" strokeWidth="1" />
        <text x="336" y="88" fontFamily="system-ui" fontSize="9" fill="rgba(232,237,245,0.4)" textAnchor="middle">
          Calendar
        </text>

        {/* Filter pills */}
        <rect x="400" y="68" width="110" height="32" rx="7" fill="rgba(232,237,245,0.04)" stroke="rgba(232,237,245,0.1)" strokeWidth="1" />
        <text x="455" y="88" fontFamily="system-ui" fontSize="9" fill="rgba(232,237,245,0.35)" textAnchor="middle">
          Filter: Doctor ▾
        </text>
        <rect x="520" y="68" width="120" height="32" rx="7" fill="rgba(232,237,245,0.04)" stroke="rgba(232,237,245,0.1)" strokeWidth="1" />
        <text x="580" y="88" fontFamily="system-ui" fontSize="9" fill="rgba(232,237,245,0.35)" textAnchor="middle">
          Filter: Location ▾
        </text>

        {/* Booking list rows */}
        {[
          { name: "Emma Larsen", doc: "Dr. Hansen", time: "09:00", status: "confirmed", color: "#22c55e" },
          { name: "Ole Bakken", doc: "Dr. Eriksen", time: "09:30", status: "pending", color: "#eab308" },
          { name: "Nora Vik", doc: "Dr. Berg", time: "10:00", status: "confirmed", color: "#22c55e" },
        ].map((row, i) => (
          <g key={row.name}>
            <rect x="30" y={138 + i * 38} width="380" height="30" rx="6" fill="rgba(232,237,245,0.03)" stroke="rgba(232,237,245,0.06)" strokeWidth="1" />
            <text x="46" y={157 + i * 38} fontFamily="system-ui" fontSize="10" fontWeight="600" fill="rgba(232,237,245,0.7)">
              {row.name}
            </text>
            <text x="170" y={157 + i * 38} fontFamily="system-ui" fontSize="9" fill="rgba(232,237,245,0.4)">
              {row.doc}
            </text>
            <text x="290" y={157 + i * 38} fontFamily="system-ui" fontSize="9" fill="rgba(232,237,245,0.4)">
              {row.time}
            </text>
            <rect x="350" y={143 + i * 38} width="50" height="17" rx="4" fill={`${row.color}22`} />
            <text x="375" y={155 + i * 38} fontFamily="system-ui" fontSize="8" fill={row.color} textAnchor="middle">
              {row.status}
            </text>
            {/* Action buttons */}
            <rect x="420" y={143 + i * 38} width="48" height="17" rx="4" fill="rgba(0,245,212,0.08)" stroke="rgba(0,245,212,0.2)" strokeWidth="1" />
            <text x="444" y={155 + i * 38} fontFamily="system-ui" fontSize="8" fill="#00F5D4" textAnchor="middle">
              Confirm
            </text>
            <rect x="474" y={143 + i * 38} width="40" height="17" rx="4" fill="rgba(239,68,68,0.08)" stroke="rgba(239,68,68,0.2)" strokeWidth="1" />
            <text x="494" y={155 + i * 38} fontFamily="system-ui" fontSize="8" fill="rgba(239,68,68,0.8)" textAnchor="middle">
              Cancel
            </text>
          </g>
        ))}

        {/* Bar chart */}
        <rect x="30" y="258" width="300" height="60" rx="8" fill="rgba(232,237,245,0.02)" stroke="rgba(232,237,245,0.06)" strokeWidth="1" />
        <text x="46" y="274" fontFamily="system-ui" fontSize="8" fill="rgba(232,237,245,0.35)">
          Bookings per day — this week
        </text>
        {[28, 42, 35, 50, 22].map((h, i) => (
          <rect
            key={i}
            x={52 + i * 48}
            y={324 - h * 0.6}
            width="28"
            height={h * 0.6}
            rx="3"
            fill="rgba(0,245,212,0.35)"
          />
        ))}
        {["M", "T", "W", "T", "F"].map((d, i) => (
          <text key={d + i} x={66 + i * 48} y={330} fontFamily="system-ui" fontSize="8" fill="rgba(232,237,245,0.3)" textAnchor="middle">
            {d}
          </text>
        ))}

        {/* Donut chart */}
        <rect x="350" y="258" width="300" height="60" rx="8" fill="rgba(232,237,245,0.02)" stroke="rgba(232,237,245,0.06)" strokeWidth="1" />
        <text x="366" y="274" fontFamily="system-ui" fontSize="8" fill="rgba(232,237,245,0.35)">
          Bookings per doctor
        </text>
        <circle cx="420" cy="305" r="18" fill="none" stroke="rgba(0,245,212,0.6)" strokeWidth="8" strokeDasharray="45 28" />
        <circle cx="420" cy="305" r="18" fill="none" stroke="rgba(245,166,35,0.6)" strokeWidth="8" strokeDasharray="28 45" strokeDashoffset="-45" />
        {["Dr. Hansen", "Dr. Eriksen", "Dr. Berg"].map((n, i) => (
          <g key={n}>
            <circle cx="452" cy={288 + i * 14} r="4" fill={["rgba(0,245,212,0.8)", "rgba(245,166,35,0.8)", "rgba(99,102,241,0.8)"][i]} />
            <text x="460" y={292 + i * 14} fontFamily="system-ui" fontSize="8" fill="rgba(232,237,245,0.4)">
              {n}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

/* ─── Page ────────────────────────────────────────────────────────────────── */
export default function ClinicBookingArticle() {
  return (
    <main className="relative" style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <CustomCursor />
      <StarfieldBackground />

      <div className="relative" style={{ zIndex: 1 }}>
        <Navbar />

        {/* Hero illustration */}
        <div className="w-full overflow-hidden" style={{ marginTop: "80px" }}>
          <HeroIllustration />
        </div>

        <article className="max-w-3xl mx-auto px-6 pt-16 pb-24">
          {/* Back link */}
          <Link
            href="/#articles"
            className="inline-flex items-center gap-2 font-dm text-sm text-white/40 hover:text-cyan transition-colors mb-10"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M12 7H2M6 3l-4 4 4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Back to articles
          </Link>

          {/* Meta */}
          <div className="flex items-center gap-3 mb-6">
            <span className="font-dm text-xs text-cyan/60 uppercase tracking-widest">6 min read</span>
            <div className="w-1 h-1 rounded-full bg-white/20" />
            <span className="font-dm text-xs text-white/30">April 2025</span>
          </div>

          {/* Title */}
          <h1
            className="font-syne font-black text-3xl sm:text-4xl md:text-5xl text-white leading-tight mb-8"
            style={{ letterSpacing: "-0.03em" }}
          >
            I Built a Clinic Booking System with a Single Prompt. Here&apos;s What Actually Happened.
          </h1>

          {/* Excerpt */}
          <p className="font-dm text-white/55 text-xl leading-relaxed mb-10 pb-10 border-b border-white/8">
            A complete Oslo clinic booking app — four-step patient flow, admin dashboard, Resend emails,
            SQLite database — scaffolded in one Claude Code session. Honest notes on what worked and where
            I had to push back.
          </p>

          {/* ─── Article content ─────────────────────────────────────── */}
          <div className="article-prose space-y-0">

            <p>
              The prompt was 847 words long. I know because I counted it afterwards, slightly embarrassed about it.
            </p>

            <p>
              It was a Tuesday afternoon in Oslo. I&apos;d been thinking about a gap that&apos;s common for
              small medical practices here: the distance between &ldquo;we have a website&rdquo; and &ldquo;patients
              can actually book online.&rdquo; Most clinics use expensive SaaS platforms with mediocre UX, or
              they&apos;re still taking bookings by phone. I wanted to see how close I could get to a complete,
              deployable booking system in a single Claude Code session.
            </p>

            <p>
              So I wrote the prompt. I specified the tech stack — Next.js 14, TypeScript, Tailwind, Framer Motion,
              better-sqlite3, Resend — three Oslo clinic locations, six Norwegian doctors with different specialties,
              a four-step patient booking flow, an admin dashboard with password protection, pure-SVG charts,
              and HTML email notifications. Then I hit enter.
            </p>

            <p>
              Four minutes later, I had 32 files.
            </p>

            <p>
              That&apos;s still strange to type. Not 32 stubs. A working application with a real SQLite database
              pre-populated with dummy appointments, Framer Motion transitions between booking steps, SVG doctor
              avatars generated from initials, and HTML email templates. I ran <code style={{ color: "#00F5D4", fontFamily: "monospace", fontSize: "0.9em" }}>npm run dev</code> and
              it loaded on the first try.
            </p>

            <BookingFlowDiagram />

            <h2>The design decisions that translated</h2>

            <p>
              The step indicator was something I&apos;d thought about before writing the prompt. A row of four
              circles connected by an animated progress bar — active step filled blue, completed steps showing a
              checkmark, future steps grayed out. The intent was to reduce patient uncertainty: always know where
              you are, always know how much is left. It came out exactly as I&apos;d described. When I reviewed
              the code, I found a Framer Motion <code style={{ color: "#00F5D4", fontFamily: "monospace", fontSize: "0.9em" }}>pathLength</code> animation on
              the checkmark that I hadn&apos;t specified. Good call.
            </p>

            <p>
              The doctor cards use generated SVG avatars: a circle coloured deterministically from the doctor&apos;s
              name, initials in white text. It&apos;s a small decision but a correct one. No placeholder images,
              no photo shoot needed, the UI looks complete. The calendar shows the next 14 weekdays in a scrollable
              row. Available slots are blue buttons. Booked slots are grayed out with a line-through. Unavailability
              is legible at a glance. These are obvious design choices in retrospect — but the point is they
              appeared correctly without me labelling them as &ldquo;obvious.&rdquo;
            </p>

            <h2>Where it surprised me</h2>

            <p>
              The admin dashboard. I&apos;d asked for a bar chart and donut chart built in pure SVG — no Recharts,
              no D3, no external charting library — to keep the dependency footprint small. Both came back working.
              The donut chart calculates arc segments correctly, renders a legend, handles the case where one doctor
              has zero bookings. I would have reached for a library. Claude didn&apos;t.
            </p>

            <p>
              The email confirmation template also came back cleaner than I expected. Table-based layout, inline
              styles, all the booking details in a properly formatted block. It renders correctly in Gmail.
            </p>

            <AdminWireframeDiagram />

            <h2>Where I had to push back</h2>

            <p>
              Database initialization. The first version tried to open the SQLite connection at module import time,
              which breaks in Next.js because server modules can be initialized in contexts where native binaries
              aren&apos;t available. I had to be explicit: wrap the connection in a <code style={{ color: "#00F5D4", fontFamily: "monospace", fontSize: "0.9em" }}>getDb()</code> function
              called lazily inside each exported function, never at the module top level. One correction, one
              iteration, fixed. The mistake wasn&apos;t surprising — it requires understanding how Next.js evaluates
              server modules, which isn&apos;t obvious from the surface of the problem.
            </p>

            <p>
              I also had to push on the email templates specifically. The first pass used <code style={{ color: "#00F5D4", fontFamily: "monospace", fontSize: "0.9em" }}>&lt;link&gt;</code> tags
              for web fonts, which email clients strip silently.{" "}
              <a href="https://resend.com/docs/send-with-nextjs" target="_blank" rel="noopener noreferrer">
                Resend&apos;s documentation
              </a>{" "}
              is worth reading before you generate email templates — knowing what constraints exist helps you
              specify around them. I asked for inline styles only, table-based layout, no external resources.
              That version renders correctly.
            </p>

            <h2>What this means in practice</h2>

            <p>
              <a href="https://x.com/karpathy/status/1886192184808149026" target="_blank" rel="noopener noreferrer">
                Andrej Karpathy coined &ldquo;vibe coding&rdquo;
              </a>{" "}
              in early 2025 to describe this mode of working: you describe at the level of intent, the AI
              implements, you stay in product-thinking mode rather than syntax mode. A{" "}
              <a href="https://github.blog/news-insights/research/research-quantifying-github-copilots-impact-on-developer-productivity-and-happiness/" target="_blank" rel="noopener noreferrer">
                GitHub study on AI-assisted development
              </a>{" "}
              found developers completed tasks 55% faster on average. For scaffold-heavy work like
              this — routing, database schema, form state, email templates, chart rendering — I&apos;d estimate
              higher. For subtle async state management or anything requiring real architectural judgment, much lower.
            </p>

            <p>
              The honest version: this app took real thought. The prompt was 847 words long because the spec was
              precise. Vague prompts produce vague code, and vague code in a booking system means patients seeing
              wrong available slots or confirmation emails going to the wrong address. You still need to know what a
              good booking system looks like, which constraints actually matter (mobile-first, server-only database
              imports, email-safe HTML), and where the AI is likely to take shortcuts. The thinking doesn&apos;t
              disappear. The typing does.
            </p>

            <p>
              A complete, deployable clinic booking system in one session. It&apos;s not magic. It&apos;s a
              very fast implementation of a precise specification.
            </p>

            <p>
              What&apos;s the version of this in your industry — the tool that everyone knows would be useful,
              but nobody has built because it always seemed too small to justify the cost?
            </p>

          </div>
        </article>

        {/* ─── See It Live CTA section ─────────────────────────────── */}
        <style>{`
          @keyframes ctaFloat {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
          }
          @keyframes ctaGlowPulse {
            0%, 100% { opacity: 0.5; }
            50% { opacity: 1; }
          }
          @keyframes ctaScanLine {
            0% { transform: translateY(0px); opacity: 0; }
            5% { opacity: 1; }
            95% { opacity: 1; }
            100% { transform: translateY(420px); opacity: 0; }
          }
          @keyframes ctaShimmer {
            0% { background-position: -200% center; }
            100% { background-position: 200% center; }
          }
          .cta-float { animation: ctaFloat 5s ease-in-out infinite; }
          .cta-glow-pulse { animation: ctaGlowPulse 2.5s ease-in-out infinite; }
          .cta-scan { animation: ctaScanLine 7s linear infinite; }
          .cta-btn-shimmer {
            background-size: 200% auto;
            animation: ctaShimmer 3s linear infinite;
          }
        `}</style>

        <div className="max-w-5xl mx-auto px-6 pb-24">
          <div
            className="relative rounded-3xl overflow-hidden"
            style={{
              background: "linear-gradient(135deg, #060D1F 0%, #0D1526 60%, #060D1F 100%)",
              border: "1px solid rgba(0,245,212,0.2)",
              boxShadow: "0 0 100px rgba(0,245,212,0.07), 0 0 200px rgba(0,245,212,0.03)",
            }}
          >
            {/* Background glow orbs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
              <div
                className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full cta-glow-pulse"
                style={{ background: "radial-gradient(circle, rgba(0,245,212,0.07) 0%, transparent 70%)" }}
              />
              <div
                className="absolute -top-20 right-0 w-80 h-80 rounded-full"
                style={{ background: "radial-gradient(circle, rgba(245,166,35,0.06) 0%, transparent 70%)" }}
              />
              <div
                className="absolute bottom-0 right-1/3 w-64 h-64 rounded-full"
                style={{ background: "radial-gradient(circle, rgba(0,245,212,0.04) 0%, transparent 70%)" }}
              />
              {/* Subtle grid */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
                {Array.from({ length: 9 }).map((_, i) => (
                  <line key={`vg-${i}`} x1={i * 100} y1="0" x2={i * 100} y2="500" stroke="rgba(0,245,212,0.025)" strokeWidth="1" />
                ))}
                {Array.from({ length: 6 }).map((_, i) => (
                  <line key={`hg-${i}`} x1="0" y1={i * 100} x2="800" y2={i * 100} stroke="rgba(0,245,212,0.025)" strokeWidth="1" />
                ))}
              </svg>
            </div>

            {/* Content grid */}
            <div className="relative grid grid-cols-1 lg:grid-cols-2 items-center">

              {/* Left: Text + CTA */}
              <div className="px-10 py-14 lg:py-16">
                <div className="flex items-center gap-3 mb-7">
                  <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: "#00F5D4" }} />
                  <span className="font-dm text-xs uppercase tracking-widest" style={{ color: "rgba(0,245,212,0.7)" }}>Try It Live</span>
                </div>

                <h2
                  className="font-syne font-black leading-tight mb-5"
                  style={{ fontSize: "clamp(2.5rem, 5vw, 3.75rem)", letterSpacing: "-0.03em", color: "#E8EDF5" }}
                >
                  See It{" "}
                  <span style={{ color: "#00F5D4" }}>Live</span>
                </h2>

                <p className="font-dm text-lg leading-relaxed mb-10" style={{ color: "rgba(232,237,245,0.55)" }}>
                  A fully functional clinic booking system — built with a single prompt.
                </p>

                <a
                  href="https://clinic.janbo.io"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-btn-shimmer inline-flex items-center gap-3 font-dm font-bold text-base px-8 py-4 rounded-full transition-transform hover:scale-105 active:scale-100"
                  style={{
                    background: "linear-gradient(90deg, #00F5D4 0%, #00C4AA 40%, #F5A623 80%, #00F5D4 100%)",
                    boxShadow: "0 0 40px rgba(0,245,212,0.45), 0 8px 32px rgba(0,245,212,0.25)",
                    color: "#050A18",
                    textDecoration: "none",
                  }}
                >
                  Open the Demo
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                    <path d="M3.5 9h11M10 4.5l4.5 4.5-4.5 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>

                {/* Feature pills */}
                <div className="flex flex-wrap gap-2 mt-8">
                  {["4-step booking", "Admin dashboard", "Email notifications", "SQLite"].map((f) => (
                    <span
                      key={f}
                      className="font-dm text-xs px-3 py-1.5 rounded-full"
                      style={{
                        background: "rgba(0,245,212,0.06)",
                        border: "1px solid rgba(0,245,212,0.12)",
                        color: "rgba(232,237,245,0.45)",
                      }}
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right: Browser mockup SVG */}
              <div className="relative flex items-center justify-center px-6 pb-10 lg:pb-0 lg:pr-10 lg:py-10 cta-float">
                <div className="relative w-full max-w-[460px]">
                  {/* Glow behind mockup */}
                  <div
                    className="absolute inset-0 rounded-2xl -z-10 blur-2xl cta-glow-pulse"
                    style={{ background: "rgba(0,245,212,0.12)", margin: "20px" }}
                  />
                  {/* Browser chrome + app SVG */}
                  <svg
                    viewBox="0 0 460 420"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-full drop-shadow-2xl"
                    aria-label="Clinic booking app preview"
                  >
                    {/* Browser chrome */}
                    <rect width="460" height="420" rx="16" fill="#0A1628" stroke="rgba(0,245,212,0.2)" strokeWidth="1.5" />
                    {/* Title bar */}
                    <rect width="460" height="44" rx="16" fill="#0D1A2E" />
                    <rect y="28" width="460" height="16" fill="#0D1A2E" />
                    {/* Traffic lights */}
                    <circle cx="22" cy="22" r="6" fill="rgba(239,68,68,0.5)" />
                    <circle cx="40" cy="22" r="6" fill="rgba(245,166,35,0.5)" />
                    <circle cx="58" cy="22" r="6" fill="rgba(34,197,94,0.35)" />
                    {/* Address bar */}
                    <rect x="80" y="10" width="300" height="24" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(0,245,212,0.12)" strokeWidth="1" />
                    <circle cx="96" cy="22" r="4" fill="rgba(0,245,212,0.3)" />
                    <text x="108" y="26" fontFamily="system-ui, monospace, sans-serif" fontSize="9" fill="rgba(232,237,245,0.4)">
                      clinic.janbo.io
                    </text>

                    {/* App content area */}
                    <rect x="0" y="44" width="460" height="376" rx="0" fill="#050A18" />
                    <rect x="0" y="396" width="460" height="24" rx="16" fill="#050A18" />

                    {/* App header */}
                    <rect x="0" y="44" width="460" height="52" fill="rgba(13,21,38,0.95)" />
                    <text x="24" y="76" fontFamily="system-ui, sans-serif" fontSize="15" fontWeight="700" fill="#00F5D4">
                      Sentrum Klinikk
                    </text>
                    <rect x="350" y="56" width="88" height="28" rx="8" fill="rgba(0,245,212,0.1)" stroke="rgba(0,245,212,0.2)" strokeWidth="1" />
                    <text x="394" y="74" fontFamily="system-ui, sans-serif" fontSize="10" fontWeight="600" fill="#00F5D4" textAnchor="middle">
                      Book Now
                    </text>

                    {/* Step progress bar */}
                    <rect x="24" y="106" width="412" height="2" rx="1" fill="rgba(255,255,255,0.06)" />
                    <rect x="24" y="106" width="270" height="2" rx="1" fill="#00F5D4" />
                    {[
                      { label: "Location", x: 24, done: true },
                      { label: "Doctor", x: 140, done: true },
                      { label: "Date & Time", x: 256, done: true },
                      { label: "Details", x: 390, done: false },
                    ].map((s) => (
                      <g key={s.label}>
                        <circle
                          cx={s.x}
                          cy={107}
                          r="6"
                          fill={s.done ? "#00F5D4" : "rgba(255,255,255,0.08)"}
                          stroke={s.done ? "#00F5D4" : "rgba(255,255,255,0.15)"}
                          strokeWidth="1"
                        />
                        {s.done && (
                          <path
                            d={`M${s.x - 3} 107 L${s.x - 0.5} 110 L${s.x + 4} 104`}
                            stroke="#050A18"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        )}
                        <text x={s.x} y="123" fontFamily="system-ui, sans-serif" fontSize="8" fill={s.done ? "rgba(0,245,212,0.7)" : "rgba(232,237,245,0.25)"} textAnchor="middle">
                          {s.label}
                        </text>
                      </g>
                    ))}

                    {/* Calendar section */}
                    <text x="24" y="152" fontFamily="system-ui, sans-serif" fontSize="12" fontWeight="600" fill="rgba(232,237,245,0.6)">
                      April 2025
                    </text>
                    <path d="M414 146 L420 152 L414 158" stroke="rgba(0,245,212,0.5)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M428 146 L434 152 L428 158" stroke="rgba(0,245,212,0.3)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

                    {/* Day headers */}
                    {["Mon", "Tue", "Wed", "Thu", "Fri"].map((d, i) => (
                      <text
                        key={d}
                        x={42 + i * 78}
                        y="174"
                        fontFamily="system-ui, sans-serif"
                        fontSize="9"
                        fontWeight="600"
                        fill="rgba(232,237,245,0.35)"
                        textAnchor="middle"
                      >
                        {d}
                      </text>
                    ))}

                    {/* Calendar slots */}
                    {[0, 1, 2].map((row) =>
                      [0, 1, 2, 3, 4].map((col) => {
                        const x = 42 + col * 78;
                        const y = 192 + row * 56;
                        const isSelected = row === 0 && col === 1;
                        const isBooked = (row === 0 && col === 3) || (row === 1 && col === 0) || (row === 2 && col === 2);
                        const isToday = row === 0 && col === 0;
                        return (
                          <g key={`s-${row}-${col}`}>
                            <rect
                              x={x - 26}
                              y={y - 20}
                              width="52"
                              height="38"
                              rx="9"
                              fill={isSelected ? "rgba(0,245,212,0.18)" : isBooked ? "rgba(232,237,245,0.03)" : "rgba(255,255,255,0.04)"}
                              stroke={isSelected ? "#00F5D4" : isToday ? "rgba(245,166,35,0.55)" : "rgba(232,237,245,0.07)"}
                              strokeWidth={isSelected || isToday ? "1.5" : "1"}
                            />
                            <text
                              x={x}
                              y={y - 3}
                              fontFamily="system-ui, sans-serif"
                              fontSize="13"
                              fontWeight="600"
                              fill={isSelected ? "#00F5D4" : isBooked ? "rgba(232,237,245,0.18)" : "#E8EDF5"}
                              textAnchor="middle"
                            >
                              {1 + row * 5 + col}
                            </text>
                            {isBooked && (
                              <text x={x} y={y + 11} fontFamily="system-ui, sans-serif" fontSize="8" fill="rgba(232,237,245,0.18)" textAnchor="middle">Full</text>
                            )}
                            {isSelected && (
                              <text x={x} y={y + 11} fontFamily="system-ui, sans-serif" fontSize="8" fontWeight="600" fill="#00F5D4" textAnchor="middle">09:30</text>
                            )}
                            {isToday && !isSelected && (
                              <circle cx={x} cy={y + 9} r="2.5" fill="#F5A623" />
                            )}
                          </g>
                        );
                      })
                    )}

                    {/* Booking confirmed card */}
                    <rect x="24" y="368" width="412" height="44" rx="10" fill="rgba(0,245,212,0.08)" stroke="rgba(0,245,212,0.2)" strokeWidth="1" />
                    <circle cx="46" cy="390" r="10" fill="rgba(0,245,212,0.15)" />
                    <path d="M40 390 L44.5 394.5 L52 386" stroke="#00F5D4" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    <text x="64" y="387" fontFamily="system-ui, sans-serif" fontSize="10" fontWeight="700" fill="#00F5D4">
                      Tue 2 Apr · 09:30 confirmed
                    </text>
                    <text x="64" y="401" fontFamily="system-ui, sans-serif" fontSize="9" fill="rgba(232,237,245,0.4)">
                      Dr. Ingrid Hansen · Sentrum Klinikk
                    </text>

                    {/* Scan line overlay */}
                    <rect x="0" y="44" width="460" height="3" rx="1" fill="rgba(0,245,212,0.18)" className="cta-scan" />

                    {/* Screen edge vignette */}
                    <rect x="0" y="44" width="460" height="40" fill="url(#topFade)" />
                    <defs>
                      <linearGradient id="topFade" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="rgba(5,10,24,0.3)" />
                        <stop offset="100%" stopColor="rgba(5,10,24,0)" />
                      </linearGradient>
                    </defs>
                  </svg>

                  {/* Gold accent dot decorations */}
                  <div className="absolute -top-3 -right-3 w-3 h-3 rounded-full cta-glow-pulse" style={{ background: "#F5A623", boxShadow: "0 0 12px rgba(245,166,35,0.8)" }} />
                  <div className="absolute -bottom-2 -left-2 w-2 h-2 rounded-full" style={{ background: "rgba(0,245,212,0.7)", boxShadow: "0 0 8px rgba(0,245,212,0.6)" }} />
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="max-w-3xl mx-auto px-6 pb-24">
          <div
            className="rounded-2xl p-8 text-center"
            style={{
              background: "rgba(0,245,212,0.04)",
              border: "1px solid rgba(0,245,212,0.12)",
            }}
          >
            <h3 className="font-syne font-bold text-white text-2xl mb-3">
              Ready to build something?
            </h3>
            <p className="font-dm text-white/50 mb-6">
              Let&apos;s explore what&apos;s possible with your idea.
            </p>
            <Link
              href="/#showcase"
              className="inline-flex items-center gap-2 font-dm font-semibold text-midnight bg-cyan px-6 py-3 rounded-full btn-glow transition-all hover:scale-105"
            >
              See the showcase
            </Link>
          </div>
        </div>

        <Footer />
      </div>
    </main>
  );
}
