"use client";

import ProgressCards from "@/components/myTask/StatCards";
import MyTaskCard from "@/components/myTask/MyTaskCard";
import { useState } from "react";
import ProjectPieCard from "@/components/myTask/ProjectCard";
import OtherActivity, { type props } from "@/components/myTask/OtherActivity";
import { tasks as mockTasks, projects, type Task } from "@/lib/mock";
import LiquidGlassCard from "@/components/dashboard/LiquidGlassCard";

const colorOf: Record<string, string> = {
  "bg-accent": "var(--accent)",
  "bg-ok": "var(--ok)",
  "bg-warn": "var(--warn)",
  "bg-pink": "var(--pink)",
};

const initialOtherActivity: props[] = [
  { Activity: "World cup match", Date: "2026/12/21", Time: "9:30 AM" },
];

export default function MyTaskPage() {
  const [tasks, setTasks] = useState<Task[]>(mockTasks);

  const toggleStar = (id: number) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, starred: !t.starred } : t)));

  const deleteTask = (id: number) => setTasks((prev) => prev.filter((t) => t.id !== id));

  const editTask = (id: number, updatedFields: Partial<Task> = {}) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, ...updatedFields } : task)),
    );
  };

  const taskStatusCounts = {
    backlog: tasks.filter((task) => task.status === "Backlog").length,
    inProgress: tasks.filter((task) => task.status === "In Progress").length,
    inReview: tasks.filter((task) => task.status === "In Review").length,
    done: tasks.filter((task) => task.status === "Done").length,
  };

  const Projects = projects.map((project) => ({
    ...project,
    openTasks: tasks.filter((task) => task.projectId === project.id && task.status !== "Done")
      .length,
  }));

  return (
    <div className="relative -m-6 min-h-[calc(100%+3rem)] overflow-x-clip bg-[#070614] p-6">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-[10%] -top-[8%] h-[36rem] w-[36rem] animate-liquid-a bg-gradient-to-br from-indigo-500/70 via-violet-500/60 to-fuchsia-500/65 opacity-65 blur-[110px] motion-reduce:animate-none" />
        <div className="absolute -right-[8%] top-[18%] h-[34rem] w-[34rem] animate-liquid-b bg-gradient-to-tr from-cyan-400/65 via-sky-500/60 to-blue-600/70 opacity-60 blur-[110px] motion-reduce:animate-none" />
        <div className="absolute bottom-[6%] left-[24%] h-[32rem] w-[32rem] animate-liquid-c bg-gradient-to-br from-fuchsia-500/55 via-pink-500/50 to-amber-400/45 opacity-50 blur-[115px] motion-reduce:animate-none" />
        <div className="absolute -bottom-[10%] right-[10%] h-[28rem] w-[28rem] animate-liquid-a bg-gradient-to-tl from-indigo-500/60 to-cyan-400/55 opacity-50 blur-[110px] motion-reduce:animate-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.06),transparent_60%)]" />
      </div>

      <div className="relative z-10 space-y-6">
        <section>
          <ProgressCards {...taskStatusCounts} />
        </section>

        <LiquidGlassCard
          as="section"
          className="p-6"
          glowColor="radial-gradient(circle, rgba(99,102,241,0.4) 0%, transparent 70%)"
        >
          <div className="mb-5 flex items-center justify-between gap-4">
            <h1 className="font-display text-lg font-semibold tracking-tight text-white">
              My Tasks
            </h1>
            <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold tabular-nums text-white/85 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]">
              {tasks.length} Tasks
            </span>
          </div>
          <MyTaskCard
            tasks={tasks}
            onToggleStar={toggleStar}
            onDelete={deleteTask}
            onEdit={editTask}
          />
        </LiquidGlassCard>

        <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <ProjectPieCard
            data={Projects.map((p) => ({
              name: p.name,
              value: p.openTasks,
              color: colorOf[p.color] ?? "var(--muted)",
            }))}
          />
          <OtherActivity activities={initialOtherActivity} />
        </section>
      </div>
    </div>
  );
}
