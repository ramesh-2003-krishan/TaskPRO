"use client";

import { useState } from "react";
import TaskCard, { type BoardTask, type Status } from "@/components/board/TaskCard";
import { tasks as mockTasks, teamMembers } from "@/lib/mock";

const columns: { status: Status; dot: string; glow: string }[] = [
  {
    status: "Backlog",
    dot: "bg-slate-300/80 shadow-[0_0_8px_rgba(203,213,225,0.8)]",
    glow: "radial-gradient(circle, rgba(148,163,184,0.35) 0%, transparent 70%)",
  },
  {
    status: "In Progress",
    dot: "bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.95)]",
    glow: "radial-gradient(circle, rgba(99,102,241,0.45) 0%, transparent 70%)",
  },
  {
    status: "In Review",
    dot: "bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.9)]",
    glow: "radial-gradient(circle, rgba(245,158,11,0.4) 0%, transparent 70%)",
  },
  {
    status: "Done",
    dot: "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]",
    glow: "radial-gradient(circle, rgba(34,197,94,0.4) 0%, transparent 70%)",
  },
];

const initialTasks: BoardTask[] = mockTasks.map((task) => {
  const member = teamMembers.find((teamMember) => teamMember.id === task.assignedTo);
  if (!member) {
    throw new Error(`No team member found for task ${task.id}`);
  }

  return {
    id: task.id,
    title: task.title,
    tags: task.tags,
    priority: task.priority,
    date: task.dueDate,
    status: task.status,
    assignee: {
      initials: member.name
        .split(/\s+/)
        .map((namePart) => namePart[0])
        .join("")
        .slice(0, 2)
        .toUpperCase(),
      color: member.color,
    },
  };
});

export default function BoardPage() {
  const [tasks, setTasks] = useState<BoardTask[]>(initialTasks);

  const moveTask = (id: number, status: Status) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));

  const deleteTask = (id: number) =>
    setTasks((prev) => prev.filter((t) => t.id !== id));

  return (
    <div className="relative -m-6 min-h-[calc(100%+3rem)] overflow-x-clip bg-[#070614] p-6">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-[10%] -top-[8%] h-[36rem] w-[36rem] animate-liquid-a bg-gradient-to-br from-indigo-500/70 via-violet-500/60 to-fuchsia-500/65 opacity-65 blur-[110px] motion-reduce:animate-none" />
        <div className="absolute -right-[8%] top-[18%] h-[34rem] w-[34rem] animate-liquid-b bg-gradient-to-tr from-cyan-400/65 via-sky-500/60 to-blue-600/70 opacity-60 blur-[110px] motion-reduce:animate-none" />
        <div className="absolute bottom-[6%] left-[24%] h-[32rem] w-[32rem] animate-liquid-c bg-gradient-to-br from-fuchsia-500/55 via-pink-500/50 to-amber-400/45 opacity-50 blur-[115px] motion-reduce:animate-none" />
        <div className="absolute -bottom-[10%] right-[10%] h-[28rem] w-[28rem] animate-liquid-a bg-gradient-to-tl from-indigo-500/60 to-cyan-400/55 opacity-50 blur-[110px] motion-reduce:animate-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.06),transparent_60%)]" />
      </div>

      <section className="relative z-10 flex items-start gap-5 overflow-x-auto pb-4">
        {columns.map((col) => {
          const items = tasks.filter((t) => t.status === col.status);
          return (
            <div
              key={col.status}
              className="relative w-[360px] shrink-0 rounded-[1.75rem] p-4"
              style={{
                background:
                  "linear-gradient(160deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.04) 50%, rgba(255,255,255,0.08) 100%)",
                backdropFilter: "blur(24px) saturate(185%)",
                WebkitBackdropFilter: "blur(24px) saturate(185%)",
                boxShadow:
                  "inset 1.5px 1.5px 1px rgba(255,255,255,0.38), inset -1px -1px 1px rgba(255,255,255,0.12), inset 0 1px 0 rgba(255,255,255,0.24), 0 24px 55px -24px rgba(0,0,0,0.65), 0 0 0 1px rgba(255,255,255,0.12)",
              }}
            >
              <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
                <div
                  className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-40 blur-2xl"
                  style={{ background: col.glow }}
                />
                <div className="absolute -left-[12%] -top-[40%] h-44 w-[124%] rounded-[100%] bg-gradient-to-b from-white/16 to-transparent" />
              </div>

              <div className="relative z-10">
                <div className="mb-4 flex items-center justify-between px-1">
                  <div className="flex items-center gap-2.5">
                    <span className={`h-2.5 w-2.5 rounded-full ${col.dot}`} />
                    <h1 className="font-display text-base font-semibold tracking-tight text-white">
                      {col.status}
                    </h1>
                  </div>
                  <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-white/85 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]">
                    {items.length}
                  </span>
                </div>

                <div className="flex flex-col gap-3">
                  {items.map((task) => (
                    <TaskCard
                      key={task.id}
                      {...task}
                      onMove={(status) => moveTask(task.id, status)}
                      onDelete={() => deleteTask(task.id)}
                    />
                  ))}
                  {items.length === 0 && (
                    <div className="rounded-2xl border border-dashed border-white/20 bg-white/[0.04] p-8 text-center text-sm text-white/50 backdrop-blur-md">
                      No tasks
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
