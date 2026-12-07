import LiquidGlassCard from "@/components/dashboard/LiquidGlassCard";

type Day = { day: string; completed: number; added: number };

type Props = {
  range: string;
  days: Day[];
};

export default function WeeklyActivityCard({ range, days }: Props) {
  const max = Math.max(...days.map((d) => Math.max(d.completed, d.added)), 1);

  return (
    <LiquidGlassCard
      as="section"
      className="flex flex-col p-6"
      contentClassName="flex flex-1 flex-col"
      glowColor="radial-gradient(circle, rgba(56,189,248,0.4) 0%, transparent 70%)"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-base font-semibold tracking-tight text-white">
            Weekly Activity
          </h2>
          <p className="mt-1 text-xs font-medium text-white/60">{range}</p>
        </div>

        <div className="flex items-center gap-2 text-xs text-white/75">
          <span className="flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.08] px-3 py-1 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]">
            <span className="h-2 w-2 rounded-full bg-gradient-to-tr from-indigo-400 to-cyan-300 shadow-[0_0_8px_rgba(99,102,241,0.9)]" />
            Completed
          </span>
          <span className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
            <span className="h-2 w-2 rounded-full bg-white/35" />
            Added
          </span>
        </div>
      </div>

      <div className="relative mt-6 flex min-h-44 flex-1 items-stretch justify-between gap-2 rounded-2xl border border-white/12 bg-white/[0.04] px-4 pb-3 pt-6 shadow-[inset_0_2px_10px_rgba(0,0,0,0.25),inset_0_-1px_0_rgba(255,255,255,0.12)]">
        {/* Subtle horizontal glass grid lines */}
        <div className="pointer-events-none absolute inset-x-4 bottom-10 top-6 flex flex-col justify-between">
          <div className="h-px bg-white/[0.07]" />
          <div className="h-px bg-white/[0.07]" />
          <div className="h-px bg-white/[0.07]" />
        </div>

        {days.map((d) => (
          <div key={d.day} className="group relative z-10 flex flex-1 flex-col items-center">
            <div className="relative flex w-full flex-1 items-end justify-center">
              {/* Added glass capsule */}
              <div
                className="absolute bottom-0 w-3.5 rounded-full border border-white/25 bg-white/15 backdrop-blur-sm transition-all duration-300 group-hover:bg-white/25"
                style={{ height: `${(d.added / max) * 100}%` }}
              />

              {/* iOS Liquid Glass floating tooltip */}
              <div
                className="pointer-events-none absolute left-1/2 z-30 -translate-x-1/2 translate-y-2 scale-90 whitespace-nowrap rounded-2xl border border-white/30 px-3.5 py-2.5 text-xs text-white opacity-0 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100"
                style={{
                  bottom: `calc(${(Math.max(d.completed, d.added) / max) * 100}% + 10px)`,
                  background:
                    "linear-gradient(145deg, rgba(25,24,48,0.88), rgba(15,15,32,0.78))",
                  backdropFilter: "blur(24px) saturate(180%)",
                  WebkitBackdropFilter: "blur(24px) saturate(180%)",
                  boxShadow:
                    "inset 0 1px 0 rgba(255,255,255,0.45), 0 16px 36px -8px rgba(0,0,0,0.65)",
                }}
              >
                <div className="mb-1.5 font-semibold text-white">{d.day}</div>
                <div className="flex items-center gap-2 text-white/70">
                  <span className="h-2 w-2 rounded-full bg-gradient-to-tr from-indigo-400 to-cyan-300" />
                  Completed
                  <span className="ml-auto pl-3 font-semibold text-white">{d.completed}</span>
                </div>
                <div className="mt-0.5 flex items-center gap-2 text-white/70">
                  <span className="h-2 w-2 rounded-full bg-white/40" />
                  Added
                  <span className="ml-auto pl-3 font-semibold text-white">{d.added}</span>
                </div>
              </div>

              {/* Completed luminous liquid bar */}
              <div
                className="absolute bottom-0 w-3.5 rounded-full bg-gradient-to-t from-indigo-500 via-indigo-400 to-cyan-300 transition-all duration-300 group-hover:brightness-115"
                style={{
                  height: `${(d.completed / max) * 100}%`,
                  boxShadow:
                    d.completed > 0
                      ? "inset 0 1.5px 1px rgba(255,255,255,0.7), 0 0 18px rgba(99,102,241,0.55)"
                      : "none",
                }}
              />
            </div>

            <span className="mt-3 text-[11px] font-medium text-white/60 transition-colors group-hover:text-white">
              {d.day.slice(0, 3)}
            </span>
          </div>
        ))}
      </div>
    </LiquidGlassCard>
  );
}
