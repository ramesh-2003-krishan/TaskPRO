import { TeamMember } from "@/lib/mock";
import { TrendingUp, CheckCircle2, ClipboardList } from "lucide-react";
import LiquidGlassCard from "@/components/dashboard/LiquidGlassCard";

type Props = {
  members: TeamMember[];
};

export default function PerformanceDetail({ members }: Props) {
  return (
    <LiquidGlassCard
      as="section"
      className="p-6"
      glowColor="radial-gradient(circle, rgba(56,189,248,0.45) 0%, transparent 70%)"
    >
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold tracking-tight text-white">
            Performance Rate
          </h2>
          <p className="mt-1 text-sm text-white/60">Individual task completion overview</p>
        </div>

        <div
          className="flex h-11 w-11 items-center justify-center rounded-[1rem] border border-white/35 text-white"
          style={{
            background: "linear-gradient(155deg, rgba(255,255,255,0.42), rgba(6,182,212,0.75))",
            boxShadow:
              "inset 0 1.5px 0 rgba(255,255,255,0.7), 0 10px 24px -8px rgba(6,182,212,0.8)",
          }}
        >
          <TrendingUp size={20} />
        </div>
      </div>

      <div className="space-y-4">
        {members.length === 0 && (
          <p className="py-8 text-center text-sm text-white/55">No performance data available.</p>
        )}

        {members.map((m, i) => {
          const percent =
            m.assignedTask === 0 ? 0 : Math.round((m.completedTask / m.assignedTask) * 100);

          return (
            <div
              key={m.id}
              className="group animate-card-in rounded-2xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.11] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.38),0_14px_30px_-14px_rgba(0,0,0,0.6)] motion-reduce:animate-none"
              style={{ animationDelay: `${i * 90}ms` }}
            >
              <div className="mb-3 flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[0.9rem] border border-white/30 font-semibold text-white"
                    style={{
                      background:
                        "linear-gradient(155deg, rgba(255,255,255,0.35), rgba(99,102,241,0.65))",
                      boxShadow: "inset 0 1px 0 rgba(255,255,255,0.55)",
                    }}
                  >
                    {m.name.charAt(0).toUpperCase()}
                  </div>

                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-semibold text-white">{m.name}</h3>
                    <p className="text-xs text-white/50">Team Member</p>
                  </div>
                </div>

                <span className="shrink-0 rounded-full border border-white/25 bg-white/12 px-3 py-1 text-xs font-semibold tabular-nums text-white backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]">
                  {percent}%
                </span>
              </div>

              <div className="h-2 overflow-hidden rounded-full border border-white/10 bg-white/10 shadow-[inset_0_1px_3px_rgba(0,0,0,0.35)]">
                <div
                  className="h-full origin-left animate-bar-grow rounded-full bg-gradient-to-r from-indigo-500 via-violet-400 to-cyan-300 shadow-[0_0_12px_rgba(99,102,241,0.65)] transition-all duration-700 motion-reduce:animate-none"
                  style={{
                    width: `${Math.min(100, Math.max(0, percent))}%`,
                  }}
                />
              </div>

              <div className="mt-3 flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 text-white/60">
                  <ClipboardList size={14} className="text-white/50" />
                  Assigned: {m.assignedTask}
                </span>

                <span className="flex items-center gap-1.5 text-white/75">
                  <CheckCircle2 size={14} className="text-emerald-300" />
                  Completed: {m.completedTask}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </LiquidGlassCard>
  );
}
