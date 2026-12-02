"use client";

import ProgressCards from "@/components/myTask/StatCards";
import MyTaskCard from "@/components/myTask/MyTaskCard"
import {  useState,useRef } from "react";
import ProjectPieCard from "@/components/myTask/ProjectCard";
import OtherActivity,{type props} from "@/components/myTask/OtherActivity";
import { tasks as mockTasks,type Task } from "@/lib/mock";
import { projects } from "@/lib/mock";

const colorOf: Record<string, string> = {
  "bg-accent": "var(--accent)",
  "bg-ok": "var(--ok)",
  "bg-warn": "var(--warn)",
  "bg-pink": "var(--pink)",
};

const initialOtherActivity: props[] = [
  { Activity: "World cup match", Date: "2026/12/21", Time: "9:30 AM" },
];

export default function myTaskPage (){
    
    const[tasks,setTasks] = useState<Task[]>(mockTasks);
  
    const formRef = useRef<HTMLDivElement>(null);
     
    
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
        openTasks: tasks.filter((task) => task.projectId === project.id && task.status !== "Done").length,
      }));

    return(
        <div className="space-y-6">
              <section className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4">
                <ProgressCards {...taskStatusCounts} />
              </section>

              <section className="rounded-xl border border-line bg-card p-6 transition-transform duration-100 hover:scale+[0.5] hover:shadow-lg hover:shadow-accent">
                <h1 className="font-semibold mb-6">My Tasks</h1>
                <MyTaskCard tasks={tasks} onToggleStar={toggleStar} onDelete={deleteTask} onEdit={editTask} />
              </section>

              <section className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4">
                <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4">
                     <ProjectPieCard
                    data={Projects.map((p) => ({
                    name: p.name,
                    value: p.openTasks,
                    color: colorOf[p.color] ?? "var(--muted)",
                     }))}
                   />
                </div>
                <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4 ">
                  
                   <OtherActivity activities={initialOtherActivity} />
                </div>
             
              </section>

        </div>
      
    );
}