"use client";

import { useSyncExternalStore } from "react";
import { Clock } from "lucide-react";
import LiquidGlassCard from "../dashboard/LiquidGlassCard";

export type TokenUsage = {
  used: number; 
  limit: number; 
  inputTokens: number; 
  outputTokens: number; 
  resetsAt: string; 
};

type Props = {
  agent: string;
  color: string; 
  usage: TokenUsage;
  tone : "accent" | "ok" | "danger";
};



function subscribe(callback: () => void) {
  const id = setInterval(callback, 30_000);
  return () => clearInterval(id);
}
const useMinute = () =>
  useSyncExternalStore(subscribe, () => Math.floor(Date.now() / 60_000), () => 0);

const fmt = (n: number) => n.toLocaleString("en-US");


function timeLeft(resetsAt: string, minute: number) {
  const ms = new Date(resetsAt).getTime() - minute * 60_000;
  if (ms <= 0) return "Resetting now";
  const days = Math.floor(ms / 86_400_000);
  const hours = Math.floor((ms % 86_400_000) / 3_600_000);
  const mins = Math.floor((ms % 3_600_000) / 60_000);
  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${mins}m`;
  return `${mins}m`;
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

export default function TokenUsageCard({ agent, color, usage,tone }: Props) {
  const minute = useMinute();

  const percent = usage.limit === 0 ? 0 : Math.min(100, Math.round((usage.used / usage.limit) * 100));
  const left = Math.max(0, usage.limit - usage.used);

 
  const level = percent >= 85 ? "#f87171" : percent >= 60 ? "#fbbf24" : "#34d399";


  const size = 120;
  const stroke = 10;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const filled = (percent / 100) * circumference;

  const style = toneStyles[tone];

  return (
    <LiquidGlassCard className="p-5" glowColor={style.glow}>
    <section
      className="relative overflow-hidden rounded-[2rem] p-6"
    > 
      <div className="pointer-events-none absolute inset-0 ">
        <div
          className="absolute -right-10 -top-10 h-44 w-44 rounded-full opacity-40 blur-3xl"
          style={{ backgroundColor: color }}
        />
        <div className="absolute -left-[10%] -top-[58%] h-full w-[120%] rounded-[100%] bg-gradient-to-b from-white/20 to-transparent" />
      </div>

      <div className="relative">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="font-semibold text-white">Token usage</h2>
            <p className="mt-1 text-xs text-white/55">{agent} · your TaskPRO limit</p>
          </div>
          <span
            className="rounded-full border border-white/20 px-3 py-1 text-xs font-semibold backdrop-blur-md"
            style={{ backgroundColor: `${level}33`, color: level }}
          >
            {percent}% used
          </span>
        </div>

        <div className="mt-6 flex flex-col items-center gap-6 sm:flex-row">
         
          <div className="relative shrink-0" style={{ width: size, height: size }}>
            <svg width={size} height={size} className="-rotate-90">
              <circle cx={size / 2} cy={size / 2} r={radius} fill="none" strokeWidth={stroke} stroke="rgba(255,255,255,0.12)" />
              <circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                strokeWidth={stroke}
                strokeLinecap="round"
                strokeDasharray={`${filled} ${circumference}`}
                stroke={level}
                className="transition-all duration-700"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display text-3xl font-bold text-white">{percent}%</span>
              <span className="text-[11px] text-white/55">of limit</span>
            </div>
          </div>

          
          <dl className="w-full flex-1 divide-y divide-white/10 text-sm">
            <div className="flex justify-between py-2">
              <dt className="text-white/55">Used</dt>
              <dd className="font-medium text-white">
                {fmt(usage.used)} <span className="text-white/45">/ {fmt(usage.limit)}</span>
              </dd>
            </div>
            <div className="flex justify-between py-2">
              <dt className="text-white/55">Left</dt>
              <dd className="font-medium text-white">{fmt(left)}</dd>
            </div>
            <div className="flex justify-between py-2">
              <dt className="text-white/55">Sent to the AI</dt>
              <dd className="font-medium text-white">{fmt(usage.inputTokens)}</dd>
            </div>
            <div className="flex justify-between py-2">
              <dt className="text-white/55">Written by the AI</dt>
              <dd className="font-medium text-white">{fmt(usage.outputTokens)}</dd>
            </div>
          </dl>
        </div>

       
        <div className="mt-5 flex items-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm backdrop-blur-md">
          <Clock size={16} className="text-white/60" />
          {minute === 0 ? (
            <span className="text-white/50">Checking reset time...</span>
          ) : (
            <>
              <span className="text-white/60">Resets in</span>
              <span className="font-semibold text-white">{timeLeft(usage.resetsAt, minute)}</span>
              <span className="ml-auto text-xs text-white/45">
                {new Date(usage.resetsAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
              </span>
            </>
          )}
        </div>
      </div>
      
    </section>
    </LiquidGlassCard>
  );
}