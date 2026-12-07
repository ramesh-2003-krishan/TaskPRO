import { Star, Trash2 } from "lucide-react";
import type { Priority, Status } from "@/components/board/TaskCard";
import LiquidGlassCard from "@/components/dashboard/LiquidGlassCard";

export type ListTask = {
  id: number;
  title: string;
  starred: boolean;
  project: { name: string; color: string };
  priority: Priority;
  status: Status;
  due: string;
  assignee: { initials: string; color: string };
};

type Props = {
  tasks: ListTask[];
  onToggleStar: (id: number) => void;
  onDelete: (id: number) => void;
};

const priorityStyle: Record<Priority, { badge: string; dot: string }> = {
  High: {
    badge: "border-rose-300/35 bg-rose-400/15 text-rose-100",
    dot: "bg-rose-300 shadow-[0_0_8px_rgba(253,164,175,0.9)]",
  },
  Medium: {
    badge: "border-amber-300/35 bg-amber-400/15 text-amber-100",
    dot: "bg-amber-300 shadow-[0_0_8px_rgba(252,211,77,0.9)]",
  },
  Low: {
    badge: "border-emerald-300/35 bg-emerald-400/15 text-emerald-100",
    dot: "bg-emerald-300 shadow-[0_0_8px_rgba(110,231,183,0.9)]",
  },
};

const statusStyle: Record<Status, string> = {
  "In Progress": "border-cyan-300/35 bg-cyan-400/15 text-cyan-100",
  "In Review": "border-amber-300/35 bg-amber-400/15 text-amber-100",
  Backlog: "border-white/20 bg-white/10 text-white/75",
  Done: "border-emerald-300/35 bg-emerald-400/15 text-emerald-100",
};

const projectDotGlow: Record<string, string> = {
  "bg-accent": "bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.9)]",
  "bg-ok": "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]",
  "bg-warn": "bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.9)]",
  "bg-pink": "bg-pink-400 shadow-[0_0_8px_rgba(244,114,182,0.9)]",
};

const headers = ["TASK", "PROJECT", "PRIORITY", "STATUS", "DUE", "ASSIGNEE"];

export default function TaskTable({ tasks, onToggleStar, onDelete }: Props) {
  return (
    <LiquidGlassCard
      as="section"
      className="p-6"
      interactive={false}
      glowColor="radial-gradient(circle, rgba(99,102,241,0.42) 0%, transparent 70%)"
    >
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-lg font-semibold tracking-tight text-white">
            Task List
          </h1>
          <p className="mt-0.5 text-xs text-white/55">
            All tasks across projects in one unified view
          </p>
        </div>
        <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold tabular-nums text-white/85 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]">
          {tasks.length} Tasks
        </span>
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/[0.04] backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] text-left">
            <thead>
              <tr className="border-b border-white/12 bg-white/[0.04]">
                {headers.map((h) => (
                  <th
                    key={h}
                    className="px-4 py-3.5 text-[11px] font-semibold tracking-wider text-white/55 first:pl-5"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {tasks.map((t) => {
                const p = priorityStyle[t.priority];
                return (
                  <tr
                    key={t.id}
                    className="group border-b border-white/10 last:border-b-0 transition-colors duration-200 hover:bg-white/[0.08]"
                  >
                    <td className="py-3.5 pl-5 pr-4">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => onToggleStar(t.id)}
                          aria-label={t.starred ? "Remove star" : "Add star"}
                          className={`transition-opacity ${
                            t.starred ? "opacity-100" : "opacity-35 group-hover:opacity-100"
                          }`}
                        >
                          <Star
                            size={15}
                            className={
                              t.starred
                                ? "fill-amber-300 text-amber-300 drop-shadow-[0_0_6px_rgba(252,211,77,0.75)]"
                                : "text-white/50 hover:text-amber-300"
                            }
                          />
                        </button>
                        <span className="text-[14px] font-medium text-white">{t.title}</span>
                      </div>
                    </td>

                    <td className="px-4 py-3.5">
                      <span className="flex items-center gap-2 text-sm text-white/75">
                        <span
                          className={`h-2 w-2 rounded-full ${
                            projectDotGlow[t.project.color] ?? projectDotGlow["bg-accent"]
                          }`}
                        />
                        {t.project.name}
                      </span>
                    </td>

                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] ${p.badge}`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${p.dot}`} />
                        {t.priority}
                      </span>
                    </td>

                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] ${statusStyle[t.status]}`}
                      >
                        {t.status}
                      </span>
                    </td>

                    <td className="px-4 py-3.5 text-xs font-medium text-white/60">{t.due}</td>

                    <td className="px-4 py-3.5">
                      <div className="flex items-center justify-between gap-3 pr-1">
                        <span
                          className={`flex h-8 w-8 items-center justify-center rounded-full border border-white/35 text-[11px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_6px_14px_-4px_rgba(0,0,0,0.6)] ${t.assignee.color}`}
                        >
                          {t.assignee.initials}
                        </span>
                        <button
                          onClick={() => onDelete(t.id)}
                          aria-label="Delete task"
                          className="flex h-7 w-7 items-center justify-center rounded-full border border-transparent text-white/55 opacity-0 transition-all hover:border-rose-300/35 hover:bg-rose-400/15 hover:text-rose-200 group-hover:opacity-100"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {tasks.length === 0 && (
          <p className="p-8 text-center text-sm text-white/55">No tasks yet.</p>
        )}
      </div>
    </LiquidGlassCard>
  );
}
