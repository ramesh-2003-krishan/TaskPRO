import LiquidGlassCard from "@/components/dashboard/LiquidGlassCard";

type props = {
  backlog: number;
  inProgress: number;
  inReview: number;
  done: number;
};

export default function WeeklyProgressCard({ backlog, inProgress, inReview, done }: props) {
  const total = backlog + inProgress + inReview + done;
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);

  const size = 116;
  const stroke = 10;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const filled = (percent / 100) * circumference;

  const rows = [
    {
      label: "Backlog",
      value: backlog,
      bar: "bg-gradient-to-r from-slate-400/70 to-slate-300/80",
      dot: "bg-slate-300/70",
    },
    {
      label: "In Progress",
      value: inProgress,
      bar: "bg-gradient-to-r from-indigo-500 to-cyan-400 shadow-[0_0_10px_rgba(99,102,241,0.6)]",
      dot: "bg-indigo-400",
    },
    {
      label: "In Review",
      value: inReview,
      bar: "bg-gradient-to-r from-amber-500 to-yellow-300 shadow-[0_0_10px_rgba(245,158,11,0.55)]",
      dot: "bg-amber-400",
    },
    {
      label: "Done",
      value: done,
      bar: "bg-gradient-to-r from-emerald-500 to-teal-300 shadow-[0_0_10px_rgba(34,197,94,0.55)]",
      dot: "bg-emerald-400",
    },
  ];

  return (
    <LiquidGlassCard
      as="section"
      className="p-6"
      glowColor="radial-gradient(circle, rgba(168,85,247,0.45) 0%, transparent 70%)"
    >
      <h2 className="font-display text-base font-semibold tracking-tight text-white">Progress</h2>

      <div className="mt-5 flex justify-center">
        <div
          className="relative flex items-center justify-center rounded-full border border-white/20 bg-white/[0.06] p-2 shadow-[inset_0_2px_8px_rgba(255,255,255,0.2),0_12px_28px_-8px_rgba(0,0,0,0.5)] backdrop-blur-md"
          style={{ width: size + 16, height: size + 16 }}
        >
          <svg width={size} height={size} className="-rotate-90 overflow-visible">
            <defs>
              <linearGradient id="liquidProgressGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#818cf8" />
                <stop offset="50%" stopColor="#c084fc" />
                <stop offset="100%" stopColor="#38bdf8" />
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
              stroke="url(#liquidProgressGrad)"
              style={{
                filter: "drop-shadow(0 0 8px rgba(129,140,248,0.75))",
              }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-display text-2xl font-bold leading-none text-white">
              {percent}%
            </span>
            <span className="mt-1 text-[11px] font-medium text-white/60">complete</span>
          </div>
        </div>
      </div>

      <ul className="mt-6 space-y-3.5">
        {rows.map((r) => (
          <li key={r.label} className="flex items-center gap-3 text-sm">
            <span className="flex w-24 shrink-0 items-center gap-2 text-xs font-medium text-white/75">
              <span className={`h-1.5 w-1.5 rounded-full ${r.dot}`} />
              {r.label}
            </span>
            <div className="h-2 flex-1 overflow-hidden rounded-full border border-white/10 bg-white/[0.08] shadow-[inset_0_1px_3px_rgba(0,0,0,0.35)]">
              <div
                className={`h-full rounded-full ${r.bar}`}
                style={{ width: `${total === 0 ? 0 : (r.value / total) * 100}%` }}
              />
            </div>
            <span className="w-6 text-right text-xs font-semibold tabular-nums text-white/85">
              {r.value}
            </span>
          </li>
        ))}
      </ul>
    </LiquidGlassCard>
  );
}
