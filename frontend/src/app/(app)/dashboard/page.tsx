import { AlertTriangle, CheckCircle2, CheckSquare, Zap } from "lucide-react";
import StatCard from "@/components/dashboard/StatCard";
import WeeklyProgressCard from "@/components/dashboard/WeeklyProgressCard";
import WeeklyActivityCard from "@/components/dashboard/WeeklyActivityCard";
import { tasks, projects } from "@/lib/mock";
import ActiveTaskCard from "@/components/dashboard/ActiveTaskCard";
import ProjectCard from "@/components/dashboard/ProjectCard";
import LiquidGlassCard from "@/components/dashboard/LiquidGlassCard";

export default function DashboardPage() {
  const taskActivityDates = tasks.flatMap(({ createdDate, completedDate }) =>
    completedDate ? [createdDate, completedDate] : [createdDate],
  );
  const latestActivityDate = taskActivityDates.reduce(
    (latest, date) => (date > latest ? date : latest),
    "",
  );
  const [year, month, day] = latestActivityDate.split("-").map(Number);
  const latestDate = new Date(year, month - 1, day);
  const weekStart = new Date(latestDate);
  weekStart.setDate(latestDate.getDate() - ((latestDate.getDay() + 6) % 7));
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 6);
  const dateKey = (date: Date) =>
    `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  const weeklyActivity = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(weekStart);
    date.setDate(weekStart.getDate() + index);
    const key = dateKey(date);

    return {
      day: date.toLocaleDateString("en-US", { weekday: "long" }),
      completed: tasks.filter((task) => task.completedDate === key).length,
      added: tasks.filter((task) => task.createdDate === key).length,
    };
  });
  const taskStatusCounts = {
    backlog: tasks.filter((task) => task.status === "Backlog").length,
    inProgress: tasks.filter((task) => task.status === "In Progress").length,
    inReview: tasks.filter((task) => task.status === "In Review").length,
    done: tasks.filter((task) => task.status === "Done").length,
  };

  return (
    <div className="relative -m-6 min-h-[calc(100%+3rem)] overflow-x-clip bg-[#070614] p-6">
      {/* Ambient iOS Liquid Glass backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-[10%] -top-[8%] h-[36rem] w-[36rem] animate-liquid-a bg-gradient-to-br from-indigo-500/70 via-violet-500/60 to-fuchsia-500/65 opacity-65 blur-[110px] motion-reduce:animate-none" />
        <div className="absolute -right-[8%] top-[18%] h-[34rem] w-[34rem] animate-liquid-b bg-gradient-to-tr from-cyan-400/65 via-sky-500/60 to-blue-600/70 opacity-60 blur-[110px] motion-reduce:animate-none" />
        <div className="absolute bottom-[6%] left-[24%] h-[32rem] w-[32rem] animate-liquid-c bg-gradient-to-br from-fuchsia-500/55 via-pink-500/50 to-amber-400/45 opacity-50 blur-[115px] motion-reduce:animate-none" />
        <div className="absolute -bottom-[10%] right-[10%] h-[28rem] w-[28rem] animate-liquid-a bg-gradient-to-tl from-indigo-500/60 to-cyan-400/55 opacity-50 blur-[110px] motion-reduce:animate-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.06),transparent_60%)]" />
      </div>

      <div className="relative z-10 space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Total Tasks"
            caption="Across all projects"
            icon={CheckSquare}
            tone="accent"
            value={tasks.length.toString()}
          />
          <StatCard
            label="Completed"
            caption="24% completion rate"
            icon={CheckCircle2}
            tone="ok"
            value={tasks.filter((task) => task.status === "Done").length.toString()}
          />
          <StatCard
            label="In Progress"
            value={tasks.filter((task) => task.status === "In Progress").length.toString()}
            caption="Active right now"
            icon={Zap}
            tone="accent"
          />
          <StatCard
            label="High Priority"
            value={tasks.filter((task) => task.priority === "High").length.toString()}
            caption="Needs attention"
            icon={AlertTriangle}
            tone="danger"
          />
        </div>

        <section className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
          <WeeklyActivityCard
            range={`${weekStart.toLocaleDateString("en-US", { month: "short", day: "numeric" })} – ${weekEnd.toLocaleDateString("en-US", { month: "short", day: "numeric" })}`}
            days={weeklyActivity}
          />
          <WeeklyProgressCard {...taskStatusCounts} />
        </section>

        <LiquidGlassCard
          as="section"
          className="p-6"
          glowColor="radial-gradient(circle, rgba(99,102,241,0.4) 0%, transparent 70%)"
        >
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-base font-semibold tracking-tight text-white">
              Active Tasks
            </h2>
            <a
              href="/list"
              className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] transition-all duration-200 hover:border-white/40 hover:bg-white/20 active:scale-95"
            >
              View all →
            </a>
          </div>

          <div className="mt-4 space-y-2.5">
            {tasks
              .filter((task) => task.status === "In Progress")
              .map((task) => (
                <ActiveTaskCard key={task.id} task={task} />
              ))}
          </div>
        </LiquidGlassCard>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {projects.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      </div>
    </div>
  );
}
