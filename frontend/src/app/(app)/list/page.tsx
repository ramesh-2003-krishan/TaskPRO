"use client";

import { useState } from "react";
import TaskTable, { type ListTask } from "@/components/list/TaskTable";
import { projects, tasks as mockTasks, teamMembers } from "@/lib/mock";

const initialTasks: ListTask[] = mockTasks.map((task) => {
  const project = projects.find((item) => item.id === task.projectId);
  if (!project) {
    throw new Error(`Unknown project ID: ${task.projectId}`);
  }

  const member = teamMembers.find((item) => item.id === task.assignedTo);
  if (!member) {
    throw new Error(`Unknown assignee ID: ${task.assignedTo}`);
  }

  const initials = member.name
    .split(/\s+/)
    .map((namePart) => namePart[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return {
    id: task.id,
    title: task.title,
    starred: task.starred,
    project: { name: project.name, color: project.color },
    priority: task.priority,
    status: task.status,
    due: task.dueDate,
    assignee: { initials, color: member.color },
  };
});

export default function ListPage() {
  const [tasks, setTasks] = useState<ListTask[]>(initialTasks);

  const toggleStar = (id: number) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, starred: !t.starred } : t)));

  const deleteTask = (id: number) => setTasks((prev) => prev.filter((t) => t.id !== id));

  return (
    <div className="relative -m-6 min-h-[calc(100%+3rem)] overflow-x-clip bg-[#070614] p-6">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-[10%] -top-[8%] h-[36rem] w-[36rem] animate-liquid-a bg-gradient-to-br from-indigo-500/70 via-violet-500/60 to-fuchsia-500/65 opacity-65 blur-[110px] motion-reduce:animate-none" />
        <div className="absolute -right-[8%] top-[18%] h-[34rem] w-[34rem] animate-liquid-b bg-gradient-to-tr from-cyan-400/65 via-sky-500/60 to-blue-600/70 opacity-60 blur-[110px] motion-reduce:animate-none" />
        <div className="absolute bottom-[6%] left-[24%] h-[32rem] w-[32rem] animate-liquid-c bg-gradient-to-br from-fuchsia-500/55 via-pink-500/50 to-amber-400/45 opacity-50 blur-[115px] motion-reduce:animate-none" />
        <div className="absolute -bottom-[10%] right-[10%] h-[28rem] w-[28rem] animate-liquid-a bg-gradient-to-tl from-indigo-500/60 to-cyan-400/55 opacity-50 blur-[110px] motion-reduce:animate-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.06),transparent_60%)]" />
      </div>

      <div className="relative z-10">
        <TaskTable tasks={tasks} onToggleStar={toggleStar} onDelete={deleteTask} />
      </div>
    </div>
  );
}
