interface VoiceProfileData {
  tone: string;
  style: string;
  targetAudience: string;
  sellingPoints: string[];
  brandVoice: string;
}

interface VoiceProfileCardProps {
  data: VoiceProfileData;
  url: string;
}

export default function VoiceProfileCard({ data, url }: VoiceProfileCardProps) {
  return (
    <div
      className="rounded-2xl border p-6 space-y-5 animate-fade-in"
      style={{ borderColor: "#1A2744", background: "#0A1628" }}
    >
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-lg" style={{ color: "#F8FAFC" }}>
            Voice Profile
          </h3>
          <p className="text-sm mt-0.5" style={{ color: "#475569" }}>
            Analyzed from {url}
          </p>
        </div>
        <span
          className="text-xs px-3 py-1 rounded-full font-medium"
          style={{ background: "rgba(16,185,129,0.15)", color: "#10B981", border: "1px solid rgba(16,185,129,0.3)" }}
        >
          ✓ Analysis Complete
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <ProfileItem label="Tone" value={data.tone} icon="🎯" />
        <ProfileItem label="Writing Style" value={data.style} icon="✍️" />
        <ProfileItem label="Target Audience" value={data.targetAudience} icon="👥" />
        <ProfileItem label="Brand Voice" value={data.brandVoice} icon="💬" />
      </div>

      <div>
        <div className="flex items-center gap-2 mb-3">
          <span>🌟</span>
          <span className="text-sm font-medium" style={{ color: "#94A3B8" }}>
            Key Selling Points
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {data.sellingPoints.map((point) => (
            <span
              key={point}
              className="text-xs px-3 py-1.5 rounded-full font-medium"
              style={{
                background: "rgba(37,99,235,0.12)",
                color: "#60A5FA",
                border: "1px solid rgba(37,99,235,0.25)",
              }}
            >
              {point}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProfileItem({ label, value, icon }: { label: string; value: string; icon: string }) {
  return (
    <div
      className="rounded-xl p-4"
      style={{ background: "rgba(26,39,68,0.5)", border: "1px solid #1A2744" }}
    >
      <div className="flex items-center gap-2 mb-1.5">
        <span className="text-base">{icon}</span>
        <span className="text-xs font-medium uppercase tracking-wider" style={{ color: "#475569" }}>
          {label}
        </span>
      </div>
      <p className="text-sm font-medium" style={{ color: "#F8FAFC" }}>
        {value}
      </p>
    </div>
  );
}
