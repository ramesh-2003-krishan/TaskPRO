"use client";

import { useState } from "react";
import LiquidGlassCard from "@/components/dashboard/LiquidGlassCard";

export type ProjectSlice = {
  name: string;
  value: number;
  color: string;
};

type Props = {
  data: ProjectSlice[];
  donut?: boolean;
};

export default function ProjectPieCard({ data, donut = true }: Props) {
  const [active, setActive] = useState<number | null>(null);

  const total = data.reduce((sum, d) => sum + d.value, 0);

  const size = 200;
  const thickness = donut ? 26 : size / 2;
  const radius = (size - thickness) / 2 - 4;
  const circumference = 2 * Math.PI * radius;
  const gap = data.length > 1 ? 2 : 0;

  const lengthOf = (value: number) => (total === 0 ? 0 : (value / total) * circumference);

  const slices = data.map((d, i) => ({
    ...d,
    length: lengthOf(d.value),
    offset: data.slice(0, i).reduce((sum, prev) => sum + lengthOf(prev.value), 0),
    percent: total === 0 ? 0 : Math.round((d.value / total) * 100),
  }));

  const current = active === null ? null : slices[active];

  return (
    <LiquidGlassCard
      as="section"
      className="p-6"
      glowColor="radial-gradient(circle, rgba(168,85,247,0.45) 0%, transparent 70%)"
    >
      <h2 className="font-display text-base font-semibold tracking-tight text-white">
        Tasks by Project
      </h2>
      <p className="mt-1 text-xs font-medium text-white/60">Share of all work in each project</p>

      {total === 0 ? (
        <p className="py-10 text-center text-sm text-white/55">No tasks yet.</p>
      ) : (
        <div className="mt-6 flex flex-col items-center gap-7 sm:flex-row">
          <div
            className="relative flex shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] p-3 shadow-[inset_0_2px_10px_rgba(255,255,255,0.18),0_16px_36px_-12px_rgba(0,0,0,0.55)] backdrop-blur-md"
            style={{ width: size + 24, height: size + 24 }}
          >
            <svg
              width={size}
              height={size}
              viewBox={`0 0 ${size} ${size}`}
              className="-rotate-90 overflow-visible"
              role="img"
              aria-label="Tasks by project"
            >
              {slices.map((s, i) => (
                <circle
                  key={s.name}
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  fill="none"
                  stroke={s.color}
                  strokeDasharray={`${Math.max(s.length - gap, 0)} ${circumference}`}
                  strokeDashoffset={-s.offset}
                  style={{
                    strokeWidth: active === i ? thickness + 7 : thickness,
                    opacity: active === null || active === i ? 1 : 0.3,
                    filter: active === i ? `drop-shadow(0 0 10px ${s.color})` : undefined,
                  }}
                  className="cursor-pointer transition-all duration-200"
                  onMouseEnter={() => setActive(i)}
                  onMouseLeave={() => setActive(null)}
                />
              ))}
            </svg>

            {donut && (
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-display text-3xl font-bold leading-none text-white">
                  {current ? `${current.percent}%` : total}
                </span>
                <span className="mt-1.5 max-w-[110px] truncate text-xs font-medium text-white/60">
                  {current ? current.name : "total tasks"}
                </span>
              </div>
            )}
          </div>

          <ul className="w-full flex-1 space-y-1.5">
            {slices.map((s, i) => (
              <li
                key={s.name}
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                className={`flex cursor-default items-center gap-3 rounded-2xl border px-3.5 py-2.5 text-sm transition-all duration-200 ${
                  active === i
                    ? "border-white/25 bg-white/[0.12] shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]"
                    : "border-white/10 bg-white/[0.04]"
                }`}
              >
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: s.color, boxShadow: `0 0 8px ${s.color}` }}
                />
                <span className="flex-1 truncate font-medium text-white">{s.name}</span>
                <span className="text-xs text-white/55">{s.value} tasks</span>
                <span className="rounded-full border border-white/20 bg-white/10 px-2 py-0.5 text-xs font-semibold tabular-nums text-white">
                  {s.percent}%
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </LiquidGlassCard>
  );
}
