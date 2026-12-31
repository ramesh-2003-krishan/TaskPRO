"use client";

import { LucideIcon } from "lucide-react";
import LiquidGlassCard from "../dashboard/LiquidGlassCard";
import Link from "next/link";

type props = {
    agent : string;
    progress : string;
    icon : LucideIcon;
    activity : string;
    tone : "accent" | "ok" | "danger";
    
}

const toneStyles = {
  accent: {
    iconBg: "linear-gradient(155deg, rgba(255,255,255,0.42), rgba(99,102,241,0.75))",
    iconShadow:
      "inset 0 1.5px 0 rgba(255,255,255,0.7), 0 10px 24px -8px rgba(99,102,241,0.85)",
    glow: "radial-gradient(circle, rgba(99,102,241,0.55) 0%, transparent 70%)",
    pill: "border-indigo-300/25 bg-indigo-400/15 text-indigo-100/90",
  },
  ok: {
    iconBg: "linear-gradient(155deg, rgba(255,255,255,0.42), rgba(34,197,94,0.72))",
    iconShadow:
      "inset 0 1.5px 0 rgba(255,255,255,0.7), 0 10px 24px -8px rgba(34,197,94,0.8)",
    glow: "radial-gradient(circle, rgba(34,197,94,0.5) 0%, transparent 70%)",
    pill: "border-emerald-300/25 bg-emerald-400/15 text-emerald-100/90",
  },
  danger: {
    iconBg: "linear-gradient(155deg, rgba(255,255,255,0.42), rgba(239,68,68,0.76))",
    iconShadow:
      "inset 0 1.5px 0 rgba(255,255,255,0.7), 0 10px 24px -8px rgba(239,68,68,0.8)",
    glow: "radial-gradient(circle, rgba(239,68,68,0.5) 0%, transparent 70%)",
    pill: "border-rose-300/25 bg-rose-400/15 text-rose-100/90",
  },
};

export type UsageLevel = "High" | "Medium" | "Low";

export default function AgentPlatform({agent,progress,icon:Icon,activity,tone}:props) {
    const style = toneStyles[tone];
     return (
      <Link href={`/agents/${agent.toLowerCase()}`}>
        <LiquidGlassCard className="p-5" glowColor={style.glow}>
          <div className="flex items-start justify-between gap-3">
            <span className="text-sm font-medium text-white/70">{agent}</span>
            <div
              className="flex h-10 w-10 items-center justify-center rounded-[0.95rem] border border-white/35 text-white transition-transform duration-300 group-hover/glass:scale-105"
              style={{
                background: style.iconBg,
                boxShadow: style.iconShadow,
              }}
            >
              <Icon size={18} />
            </div>
          </div>
    
          <div className="mt-3 font-display text-[34px] font-bold leading-none tracking-tight text-white drop-shadow-[0_2px_12px_rgba(255,255,255,0.18)]">
            {progress}
          </div>
    
          <div className="mt-3">
            <span
              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium backdrop-blur-md ${style.pill}`}
            >
              {activity}
            </span>
          </div>
        </LiquidGlassCard>
        </Link>
      );
    }