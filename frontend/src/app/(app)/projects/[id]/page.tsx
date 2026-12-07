import { notFound } from "next/navigation";
import { CalendarDays, CheckCircle2, Clock3 } from "lucide-react";
import ProjectDetail from "@/components/sidebar/ProjectDetail";
import LiquidGlassCard from "@/components/dashboard/LiquidGlassCard";
import { projects, tasks, type TaskPriority, type TaskStatus } from "@/lib/mock";

const statusStyles: Record<TaskStatus, string> = {
  Backlog: "bg-slate-400/15 text-slate-200",
  "In Progress": "bg-blue-400/15 text-blue-200",
  "In Review": "bg-violet-400/15 text-violet-200",
  Done: "bg-emerald-400/15 text-emerald-200",
};

const priorityStyles: Record<TaskPriority, string> = {
  High: "text-rose-300",
  Medium: "text-amber-300",
  Low: "text-emerald-300",
};

export function generateStaticParams() {
  return projects.map(({ id }) => ({ id }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = projects.find((item) => item.id === id);

  if (!project) {
    notFound();
  }

  const projectTasks = tasks.filter((task) => task.projectId === project.id);
  const completedTasks = projectTasks.filter((task) => task.status === "Done").length;
  const remainingTasks = projectTasks.length - completedTasks;

  return (
    <div className="relative -m-6 min-h-[calc(100%+3rem)] overflow-x-clip bg-[#070614] p-6">
      <div className="pointer-events-none absolute -left-[10%] -top-[8%] h-[34rem] w-[34rem] rounded-full bg-indigo-500/20 blur-[110px]" />
      <div className="pointer-events-none absolute -bottom-[10%] right-[8%] h-[30rem] w-[30rem] rounded-full bg-cyan-400/10 blur-[110px]" />

      <div className="relative z-10 mx-auto max-w-6xl space-y-6">
        <ProjectDetail details={[project]} />

        <section className="grid gap-4 sm:grid-cols-3" aria-label="Project task summary">
          <LiquidGlassCard
            as="section"
            className="p-5"
            interactive={false}
            glowColor="radial-gradient(circle, rgba(99,102,241,0.42) 0%, transparent 70%)"
          >
            <div className="flex items-center gap-3 text-white/60">
              <CalendarDays size={18} />
              <span className="text-sm">Total tasks</span>
            </div>
            <p className="mt-3 text-3xl font-semibold text-white">{projectTasks.length}</p>
          </LiquidGlassCard>
          <LiquidGlassCard
            as="section"
            className="p-5"
            interactive={false}
            glowColor="radial-gradient(circle, rgba(52,211,153,0.38) 0%, transparent 70%)"
          >
            <div className="flex items-center gap-3 text-emerald-200/75">
              <CheckCircle2 size={18} />
              <span className="text-sm">Completed</span>
            </div>
            <p className="mt-3 text-3xl font-semibold text-white">{completedTasks}</p>
          </LiquidGlassCard>
          <LiquidGlassCard
            as="section"
            className="p-5"
            interactive={false}
            glowColor="radial-gradient(circle, rgba(251,191,36,0.36) 0%, transparent 70%)"
          >
            <div className="flex items-center gap-3 text-amber-200/75">
              <Clock3 size={18} />
              <span className="text-sm">Remaining</span>
            </div>
            <p className="mt-3 text-3xl font-semibold text-white">{remainingTasks}</p>
          </LiquidGlassCard>
        </section>

        <LiquidGlassCard
          as="section"
          className="p-5 sm:p-6"
          interactive={false}
          glowColor="radial-gradient(circle, rgba(56,189,248,0.35) 0%, transparent 70%)"
        >
          <div className="mb-5">
            <h2 className="text-xl font-semibold text-white">Project tasks</h2>
            <p className="mt-1 text-sm text-white/50">
              Tasks currently assigned to this project
            </p>
          </div>

          {projectTasks.length === 0 ? (
            <p className="py-10 text-center text-sm text-white/55">
              No tasks have been added to this project yet.
            </p>
          ) : (
            <ul className="divide-y divide-white/10">
              {projectTasks.map((task) => (
                <li
                  key={task.id}
                  className="flex flex-col gap-3 rounded-2xl px-3 py-4 transition-colors hover:bg-white/[0.06] sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <h3 className="truncate font-medium text-white">{task.title}</h3>
                    <p className="mt-1 text-xs text-white/50">
                      Due{" "}
                      {new Date(`${task.dueDate}T00:00:00`).toLocaleDateString(
                        "en-US",
                        { month: "short", day: "numeric", year: "numeric" },
                      )}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <span
                      className={`rounded-full border border-white/10 px-3 py-1 text-xs backdrop-blur-md ${statusStyles[task.status]}`}
                    >
                      {task.status}
                    </span>
                    <span className={`rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs font-medium backdrop-blur-md ${priorityStyles[task.priority]}`}>
                      {task.priority} priority
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </LiquidGlassCard>
      </div>
    </div>
  );
}
