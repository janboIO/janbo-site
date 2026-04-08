"use client";

import { useState } from "react";

export interface GeneratedEmail {
  emailNum: number;
  subjectA: string;
  subjectB: string;
  preheader: string;
  body: string;
}

interface EmailCardProps {
  email: GeneratedEmail;
}

export default function EmailCard({ email }: EmailCardProps) {
  const [copied, setCopied] = useState<string | null>(null);

  const copyText = (text: string, key: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(key);
      setTimeout(() => setCopied(null), 2000);
    });
  };

  const fullEmail = `Subject A: ${email.subjectA}\nSubject B: ${email.subjectB}\nPreheader: ${email.preheader}\n\n${email.body}`;

  return (
    <div
      className="rounded-2xl border p-6 space-y-5 animate-fade-in"
      style={{ borderColor: "#1A2744", background: "#0A1628" }}
    >
      {/* Subjects */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <SubjectField
          label="Subject Line A"
          value={email.subjectA}
          onCopy={() => copyText(email.subjectA, "subA")}
          copied={copied === "subA"}
        />
        <SubjectField
          label="Subject Line B"
          value={email.subjectB}
          onCopy={() => copyText(email.subjectB, "subB")}
          copied={copied === "subB"}
        />
      </div>

      {/* Preheader */}
      <div>
        <label className="text-xs font-medium uppercase tracking-wider mb-2 block" style={{ color: "#475569" }}>
          Preheader
        </label>
        <div
          className="flex items-center justify-between px-4 py-3 rounded-xl"
          style={{ background: "rgba(26,39,68,0.5)", border: "1px solid #1A2744" }}
        >
          <p className="text-sm flex-1 pr-4" style={{ color: "#94A3B8" }}>
            {email.preheader}
          </p>
          <CopyButton onCopy={() => copyText(email.preheader, "pre")} copied={copied === "pre"} />
        </div>
      </div>

      {/* Email body */}
      <div>
        <label className="text-xs font-medium uppercase tracking-wider mb-2 block" style={{ color: "#475569" }}>
          Email Body
        </label>
        <div
          className="rounded-xl p-5 relative"
          style={{ background: "rgba(5,10,24,0.8)", border: "1px solid #1A2744" }}
        >
          <div
            className="text-sm leading-relaxed whitespace-pre-wrap mb-4"
            style={{ color: "#F8FAFC" }}
          >
            {email.body}
          </div>
          <div className="flex justify-end">
            <CopyButton onCopy={() => copyText(email.body, "body")} copied={copied === "body"} label="Copy Body" />
          </div>
        </div>
      </div>

      {/* Copy all */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => copyText(fullEmail, "all")}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
          style={{
            border: "1px solid #2563EB",
            color: "#60A5FA",
            background: copied === "all" ? "rgba(37,99,235,0.15)" : "transparent",
          }}
        >
          {copied === "all" ? "✓ Copied!" : "Copy All Fields"}
        </button>
      </div>
    </div>
  );
}

function SubjectField({
  label,
  value,
  onCopy,
  copied,
}: {
  label: string;
  value: string;
  onCopy: () => void;
  copied: boolean;
}) {
  return (
    <div>
      <label className="text-xs font-medium uppercase tracking-wider mb-2 block" style={{ color: "#475569" }}>
        {label}
      </label>
      <div
        className="flex items-center justify-between px-4 py-3 rounded-xl gap-3"
        style={{ background: "rgba(37,99,235,0.08)", border: "1px solid rgba(37,99,235,0.2)" }}
      >
        <p className="text-sm font-medium flex-1" style={{ color: "#F8FAFC" }}>
          {value}
        </p>
        <CopyButton onCopy={onCopy} copied={copied} />
      </div>
    </div>
  );
}

function CopyButton({
  onCopy,
  copied,
  label,
}: {
  onCopy: () => void;
  copied: boolean;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={onCopy}
      className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200"
      style={{
        background: copied ? "rgba(16,185,129,0.15)" : "rgba(37,99,235,0.15)",
        color: copied ? "#10B981" : "#60A5FA",
        border: `1px solid ${copied ? "rgba(16,185,129,0.3)" : "rgba(37,99,235,0.3)"}`,
      }}
    >
      {copied ? "✓" : "⎘"} {label ?? "Copy"}
    </button>
  );
}
