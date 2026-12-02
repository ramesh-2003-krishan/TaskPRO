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

  return <TaskTable tasks={tasks} onToggleStar={toggleStar} onDelete={deleteTask} />;
}