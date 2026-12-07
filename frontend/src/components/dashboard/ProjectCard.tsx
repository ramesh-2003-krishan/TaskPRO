import { FolderKanban } from "lucide-react";
import type { Project } from "@/lib/mock";
import LiquidGlassCard from "@/components/dashboard/LiquidGlassCard";

const projectColorMap: Record<
  string,
  { iconBg: string; iconShadow: string; glow: string; badge: string }
> = {
  "bg-accent": {
    iconBg: "linear-gradient(155deg, rgba(255,255,255,0.42), rgba(99,102,241,0.78))",
    iconShadow:
      "inset 0 1.5px 0 rgba(255,255,255,0.7), 0 10px 24px -8px rgba(99,102,241,0.85)",
    glow: "radial-gradient(circle, rgba(99,102,241,0.5) 0%, transparent 70%)",
    badge: "border-indigo-300/30 bg-indigo-400/15 text-indigo-100",
  },
  "bg-ok": {
    iconBg: "linear-gradient(155deg, rgba(255,255,255,0.42), rgba(34,197,94,0.75))",
    iconShadow:
      "inset 0 1.5px 0 rgba(255,255,255,0.7), 0 10px 24px -8px rgba(34,197,94,0.8)",
    glow: "radial-gradient(circle, rgba(34,197,94,0.48) 0%, transparent 70%)",
    badge: "border-emerald-300/30 bg-emerald-400/15 text-emerald-100",
  },
  "bg-warn": {
    iconBg: "linear-gradient(155deg, rgba(255,255,255,0.45), rgba(245,158,11,0.78))",
    iconShadow:
      "inset 0 1.5px 0 rgba(255,255,255,0.7), 0 10px 24px -8px rgba(245,158,11,0.8)",
    glow: "radial-gradient(circle, rgba(245,158,11,0.48) 0%, transparent 70%)",
    badge: "border-amber-300/30 bg-amber-400/15 text-amber-100",
  },
  "bg-pink": {
    iconBg: "linear-gradient(155deg, rgba(255,255,255,0.42), rgba(236,72,153,0.78))",
    iconShadow:
      "inset 0 1.5px 0 rgba(255,255,255,0.7), 0 10px 24px -8px rgba(236,72,153,0.8)",
    glow: "radial-gradient(circle, rgba(236,72,153,0.48) 0%, transparent 70%)",
    badge: "border-pink-300/30 bg-pink-400/15 text-pink-100",
  },
};

const defaultStyle = projectColorMap["bg-accent"];

export default function ProjectCard({ id, name, description, color }: Project) {
  const style = projectColorMap[color] ?? defaultStyle;

  return (
    <LiquidGlassCard className="p-5" glowColor={style.glow}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium backdrop-blur-md ${style.badge}`}
          >
            Project 0{id}
          </span>
          <h3 className="mt-2.5 font-display text-base font-semibold tracking-tight text-white">
            {name}
          </h3>
        </div>
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[0.95rem] border border-white/35 text-white transition-transform duration-300 group-hover/glass:scale-105"
          style={{
            background: style.iconBg,
            boxShadow: style.iconShadow,
          }}
        >
          <FolderKanban size={18} />
        </div>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-white/65">{description}</p>
    </LiquidGlassCard>
  );
}
