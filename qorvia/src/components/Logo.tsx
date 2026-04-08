export default function Logo({ size = 32 }: { size?: number }) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="q-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#A78BFA" />
          </linearGradient>
        </defs>
        <circle cx="16" cy="16" r="15" fill="url(#q-grad)" opacity="0.15" />
        <circle cx="16" cy="16" r="15" stroke="url(#q-grad)" strokeWidth="1.5" fill="none" />
        <text
          x="16"
          y="22"
          textAnchor="middle"
          fontSize="18"
          fontWeight="700"
          fontFamily="Inter, system-ui, sans-serif"
          fill="url(#q-grad)"
        >
          Q
        </text>
        <circle cx="21" cy="21" r="3" fill="url(#q-grad)" />
      </svg>
      <span
        style={{
          fontSize: size * 0.6,
          fontWeight: 700,
          letterSpacing: "-0.02em",
          background: "linear-gradient(135deg, #F8FAFC 0%, #94A3B8 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        Qorvia
      </span>
    </div>
  );
}
