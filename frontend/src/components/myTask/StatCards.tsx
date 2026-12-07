import LiquidGlassCard from "@/components/dashboard/LiquidGlassCard";

type props = {
  backlog: number;
  inProgress: number;
  inReview: number;
  done: number;
};

export default function ProgressCards({ backlog, inProgress, inReview, done }: props) {
  const total = backlog + inProgress + inReview + done;
  const size = 112;
  const stroke = 10;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;

  const cards = [
    {
      title: "Backlog Progress",
      count: backlog,
      percent: total === 0 ? 0 : Math.round((backlog / total) * 100),
      gradId: "myTaskBacklogGrad",
      from: "#cbd5e1",
      to: "#64748b",
      shadow: "rgba(148,163,184,0.65)",
      glow: "radial-gradient(circle, rgba(148,163,184,0.4) 0%, transparent 70%)",
      pill: "border-white/20 bg-white/10 text-white/80",
    },
    {
      title: "InProgress Progress",
      count: inProgress,
      percent: total === 0 ? 0 : Math.round((inProgress / total) * 100),
      gradId: "myTaskProgressGrad",
      from: "#818cf8",
      to: "#38bdf8",
      shadow: "rgba(129,140,248,0.75)",
      glow: "radial-gradient(circle, rgba(99,102,241,0.5) 0%, transparent 70%)",
      pill: "border-indigo-300/30 bg-indigo-400/15 text-indigo-100",
    },
    {
      title: "InReview Progress",
      count: inReview,
      percent: total === 0 ? 0 : Math.round((inReview / total) * 100),
      gradId: "myTaskReviewGrad",
      from: "#fbbf24",
      to: "#f97316",
      shadow: "rgba(251,191,36,0.7)",
      glow: "radial-gradient(circle, rgba(245,158,11,0.48) 0%, transparent 70%)",
      pill: "border-amber-300/30 bg-amber-400/15 text-amber-100",
    },
    {
      title: "Done Progress",
      count: done,
      percent: total === 0 ? 0 : Math.round((done / total) * 100),
      gradId: "myTaskDoneGrad",
      from: "#4ade80",
      to: "#2dd4bf",
      shadow: "rgba(52,211,153,0.7)",
      glow: "radial-gradient(circle, rgba(34,197,94,0.48) 0%, transparent 70%)",
      pill: "border-emerald-300/30 bg-emerald-400/15 text-emerald-100",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const filled = (card.percent / 100) * circumference;
        return (
          <LiquidGlassCard key={card.title} as="section" className="p-6" glowColor={card.glow}>
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-sm font-semibold tracking-tight text-white">
                {card.title}
              </h2>
              <span
                className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tabular-nums backdrop-blur-md ${card.pill}`}
              >
                {card.count}
              </span>
            </div>

            <div className="mt-5 flex justify-center">
              <div
                className="relative flex items-center justify-center rounded-full border border-white/20 bg-white/[0.06] p-2 shadow-[inset_0_2px_8px_rgba(255,255,255,0.2),0_12px_28px_-8px_rgba(0,0,0,0.5)] backdrop-blur-md"
                style={{ width: size + 16, height: size + 16 }}
              >
                <svg width={size} height={size} className="-rotate-90 overflow-visible">
                  <defs>
                    <linearGradient id={card.gradId} x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor={card.from} />
                      <stop offset="100%" stopColor={card.to} />
                    </linearGradient>
                  </defs>
                  <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    strokeWidth={stroke}
                    stroke="rgba(255,255,255,0.12)"
                  />
                  <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    strokeWidth={stroke}
                    strokeLinecap="round"
                    strokeDasharray={`${filled} ${circumference}`}
                    stroke={`url(#${card.gradId})`}
                    style={{ filter: `drop-shadow(0 0 8px ${card.shadow})` }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-display text-2xl font-bold leading-none text-white">
                    {card.percent}%
                  </span>
                  <span className="mt-1 text-[11px] font-medium text-white/60">complete</span>
                </div>
              </div>
            </div>
          </LiquidGlassCard>
        );
      })}
    </div>
  );
}
