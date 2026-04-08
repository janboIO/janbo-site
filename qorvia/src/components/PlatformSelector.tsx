interface PlatformSelectorProps {
  value: string;
  onChange: (val: string) => void;
}

const platforms = [
  { value: "bento", label: "Bento", icon: "🍱" },
  { value: "klaviyo", label: "Klaviyo", icon: "📧" },
  { value: "mailchimp", label: "Mailchimp", icon: "🐒" },
  { value: "kit", label: "Kit", icon: "⚡" },
  { value: "manual", label: "Manual Export", icon: "📄" },
];

export default function PlatformSelector({ value, onChange }: PlatformSelectorProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
      {platforms.map((p) => (
        <button
          key={p.value}
          type="button"
          onClick={() => onChange(p.value)}
          className="flex flex-col items-center gap-2 p-4 rounded-xl border transition-all duration-200 cursor-pointer"
          style={
            value === p.value
              ? {
                  borderColor: "#2563EB",
                  background: "rgba(37,99,235,0.1)",
                  boxShadow: "0 0 0 1px #2563EB, 0 0 16px rgba(37,99,235,0.2)",
                }
              : {
                  borderColor: "#1A2744",
                  background: "#0A1628",
                }
          }
        >
          <span className="text-2xl">{p.icon}</span>
          <span
            className="text-sm font-medium"
            style={{ color: value === p.value ? "#60A5FA" : "#94A3B8" }}
          >
            {p.label}
          </span>
        </button>
      ))}
    </div>
  );
}

export { platforms };
