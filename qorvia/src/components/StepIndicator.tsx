interface StepIndicatorProps {
  currentStep: number;
  steps: string[];
}

export default function StepIndicator({ currentStep, steps }: StepIndicatorProps) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between relative">
        {/* connector line */}
        <div
          className="absolute top-4 left-0 right-0 h-px"
          style={{ background: "#1A2744" }}
        />
        <div
          className="absolute top-4 left-0 h-px transition-all duration-500"
          style={{
            background: "linear-gradient(90deg, #2563EB, #60A5FA)",
            width: `${((currentStep - 1) / (steps.length - 1)) * 100}%`,
          }}
        />

        {steps.map((label, i) => {
          const step = i + 1;
          const isDone = step < currentStep;
          const isActive = step === currentStep;
          return (
            <div key={label} className="flex flex-col items-center gap-2 relative z-10">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300"
                style={
                  isDone
                    ? { background: "#2563EB", color: "#fff" }
                    : isActive
                    ? {
                        background: "#2563EB",
                        color: "#fff",
                        boxShadow: "0 0 16px rgba(37,99,235,0.6)",
                      }
                    : { background: "#0A1628", border: "1px solid #1A2744", color: "#475569" }
                }
              >
                {isDone ? (
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M2.5 7L5.5 10L11.5 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  step
                )}
              </div>
              <span
                className="text-xs font-medium hidden sm:block"
                style={{ color: isActive ? "#F8FAFC" : isDone ? "#60A5FA" : "#475569" }}
              >
                {label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
