import { AlertTriangle, CheckCircle2, CheckSquare, Zap } from "lucide-react";
import StatCard from "@/components/dashboard/StatCard";
import WeeklyProgressCard from "@/components/dashboard/WeeklyProgressCard";
import WeeklyActivityCard from "@/components/dashboard/WeeklyActivityCard";
import { tasks } from "@/lib/mock";
import ActiveTaskCard from "@/components/dashboard/ActiveTaskCard";
import ProjectCard from "@/components/dashboard/ProjectCard";
import { projects } from "@/lib/mock";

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
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Tasks" caption="Across all projects" icon={CheckSquare} tone="accent" value={tasks.length.toString()} />
        <StatCard label="Completed" caption="24% completion rate" icon={CheckCircle2} tone="ok" value={tasks.filter((task) => task.status === "Done").length.toString()} />
        <StatCard label="In Progress" value={tasks.filter((task) => task.status === "In Progress").length.toString()} caption="Active right now" icon={Zap} tone="accent" />
        <StatCard label="High Priority" value={tasks.filter((task) => task.priority === "High").length.toString()} caption="Needs attention" icon={AlertTriangle} tone="danger" />
      </div>

    
     <section className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
        <WeeklyActivityCard
          range={`${weekStart.toLocaleDateString("en-US", { month: "short", day: "numeric" })} – ${weekEnd.toLocaleDateString("en-US", { month: "short", day: "numeric" })}`}
          days={weeklyActivity}
        />
        <WeeklyProgressCard {...taskStatusCounts} />
      </section>

 <section className="rounded-xl border border-line bg-card p-6 transition-all hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/10">
  <div className="flex items-center justify-between">
    <h2 className="font-semibold">Active Tasks</h2>
    <a href="/list" className="text-sm text-accent hover:underline">
      View all →
    </a>
  </div>

  <div className="mt-3 divide-y divide-line">
    {tasks.filter((task) => task.status === "In Progress").map((task) => (
      <ActiveTaskCard key={task.id} task={task} />
    ))}
  </div>
  </section>

  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
    {projects.map((project) => (
      <ProjectCard key={project.id} {...project} />
    ))}
  </div>
    </div>
    
  );
}
