import type { Task } from "@/lib/mock";

export default function ActiveTaskCard({ task }: { task: Task }) {
  return (
    <div className="flex items-center gap-4 rounded-lg border border-line bg-card p-4 transition-all hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/10">
        <div className="flex-1">
            <h3 className="font-semibold">{task.title}</h3>
            <p className="text-sm text-muted">{task.dueDate}</p>
        </div>
        <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
            task.status === "In Progress" ? "bg-blue-100 text-blue-800" :
            task.status === "In Review" ? "bg-yellow-100 text-yellow-800" :
            "bg-green-100 text-green-800"
        }`}>
            {task.status}
        </span>
    </div>
  );
}
