"use client";

import { Edit, FolderKanban, Trash2 } from "lucide-react";
import type { Project } from "@/lib/mock";
import LiquidGlassCard from "@/components/dashboard/LiquidGlassCard";

type Props = {
  details: Project[];
  onDelete?: (id: string) => void;
  onEdit?: (id: string) => void;
};

const projectStyles: Record<
  string,
  { iconBg: string; glow: string; badge: string }
> = {
  "bg-accent": {
    iconBg: "linear-gradient(155deg, rgba(255,255,255,0.42), rgba(99,102,241,0.78))",
    glow: "radial-gradient(circle, rgba(99,102,241,0.5) 0%, transparent 70%)",
    badge: "border-indigo-300/30 bg-indigo-400/15 text-indigo-100",
  },
  "bg-ok": {
    iconBg: "linear-gradient(155deg, rgba(255,255,255,0.42), rgba(34,197,94,0.75))",
    glow: "radial-gradient(circle, rgba(34,197,94,0.48) 0%, transparent 70%)",
    badge: "border-emerald-300/30 bg-emerald-400/15 text-emerald-100",
  },
  "bg-warn": {
    iconBg: "linear-gradient(155deg, rgba(255,255,255,0.45), rgba(245,158,11,0.78))",
    glow: "radial-gradient(circle, rgba(245,158,11,0.48) 0%, transparent 70%)",
    badge: "border-amber-300/30 bg-amber-400/15 text-amber-100",
  },
  "bg-pink": {
    iconBg: "linear-gradient(155deg, rgba(255,255,255,0.42), rgba(236,72,153,0.78))",
    glow: "radial-gradient(circle, rgba(236,72,153,0.48) 0%, transparent 70%)",
    badge: "border-pink-300/30 bg-pink-400/15 text-pink-100",
  },
};

export default function ProjectDetail({
  details,
  onDelete,
  onEdit,
}: Props) {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6">
      {details.length === 0 && (
        <p className="col-span-full py-10 text-center text-sm text-white/60">
          No projects yet.
        </p>
      )}

      {details.map((project, index) => {
        const style = projectStyles[project.color] ?? projectStyles["bg-accent"];

        return (
          <div
            key={project.id}
            className="animate-card-in motion-reduce:animate-none"
            style={{ animationDelay: `${index * 90}ms` }}
          >
            <LiquidGlassCard className="p-5" glowColor={style.glow}>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium backdrop-blur-md ${style.badge}`}
                  >
                    Project {project.id.padStart(2, "0")}
                  </span>
                  <h3 className="mt-2.5 truncate font-display text-base font-semibold tracking-tight text-white">
                    {project.name}
                  </h3>
                </div>

                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[0.95rem] border border-white/35 text-white transition-transform duration-300 group-hover/glass:scale-105"
                  style={{
                    background: style.iconBg,
                    boxShadow:
                      "inset 0 1.5px 0 rgba(255,255,255,0.7), 0 10px 24px -8px rgba(0,0,0,0.55)",
                  }}
                >
                  <FolderKanban size={18} />
                </div>
              </div>

              <dl className="mt-4 divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.05] px-4 backdrop-blur-md">
                <div className="flex items-center justify-between gap-4 py-2.5 text-sm">
                  <dt className="text-white/55">ID</dt>
                  <dd className="font-medium text-white">{project.id}</dd>
                </div>
                <div className="flex items-start justify-between gap-4 py-2.5 text-sm">
                  <dt className="shrink-0 text-white/55">Name</dt>
                  <dd className="min-w-0 text-right font-medium text-white">
                    {project.name}
                  </dd>
                </div>
              </dl>

              <p
                className="mt-3 line-clamp-3 text-xs leading-relaxed text-white/65"
                title={project.description}
              >
                {project.description}
              </p>

              {(onEdit || onDelete) && (
                <div className="mt-4 flex gap-2.5">
                  {onEdit && (
                    <button
                      type="button"
                      onClick={() => onEdit(project.id)}
                      aria-label={`Edit ${project.name}`}
                      className="flex flex-1 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/12 py-2.5 text-sm font-medium text-white backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] transition-all duration-200 hover:border-white/40 hover:bg-white/20 active:scale-95"
                    >
                      <Edit size={13} />
                      Edit
                    </button>
                  )}
                  {onDelete && (
                    <button
                      type="button"
                      onClick={() => onDelete(project.id)}
                      aria-label={`Delete ${project.name}`}
                      className="flex flex-1 items-center justify-center gap-2 rounded-full border border-rose-300/35 bg-rose-400/15 py-2.5 text-sm font-medium text-rose-100 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] transition-all duration-200 hover:border-rose-300/50 hover:bg-rose-400/25 active:scale-95"
                    >
                      <Trash2 size={13} />
                      Delete
                    </button>
                  )}
                </div>
              )}
            </LiquidGlassCard>
          </div>
        );
      })}
    </div>
  );
}