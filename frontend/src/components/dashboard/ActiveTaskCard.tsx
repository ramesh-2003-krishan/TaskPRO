import type { Task } from "@/lib/mock";

const statusStyles = {
  "In Progress": {
    badge: "border-cyan-300/35 bg-cyan-400/15 text-cyan-100",
    dot: "bg-cyan-300 shadow-[0_0_8px_rgba(103,232,249,0.9)]",
  },
  "In Review": {
    badge: "border-amber-300/35 bg-amber-400/15 text-amber-100",
    dot: "bg-amber-300 shadow-[0_0_8px_rgba(252,211,77,0.9)]",
  },
  Done: {
    badge: "border-emerald-300/35 bg-emerald-400/15 text-emerald-100",
    dot: "bg-emerald-300 shadow-[0_0_8px_rgba(110,231,183,0.9)]",
  },
  Backlog: {
    badge: "border-white/25 bg-white/10 text-white/80",
    dot: "bg-white/60",
  },
};

export default function ActiveTaskCard({ task }: { task: Task }) {
  const style = statusStyles[task.status] ?? statusStyles["In Progress"];

  return (
    <div className="group flex items-center gap-4 rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3.5 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.12] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_12px_28px_-12px_rgba(0,0,0,0.55)]">
      <div className="min-w-0 flex-1">
        <h3 className="truncate font-medium text-white transition-colors group-hover:text-white">
          {task.title}
        </h3>
        <p className="mt-0.5 text-xs text-white/55">Due {task.dueDate}</p>
      </div>
      <span
        className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] ${style.badge}`}
      >
        <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
        {task.status}
      </span>
    </div>
  );
}
