import type { Project } from "@/lib/mock";

export default function ProjectCard({ id, name, description, color }: Project){
    return(
       <div className="rounded-xl border border-line bg-card p-5 transition-all hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/10">
      <div className="flex items-start justify-between">
        <span className="text-sm text-muted">{name}</span>
        <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${color}/15`}>
        </div>
      </div>
      <div className="mt-3 font-display text-[32px] font-bold leading-none">{id}</div>
      <div className="mt-2 text-xs text-muted">{description}</div>
    </div>
    );
}
