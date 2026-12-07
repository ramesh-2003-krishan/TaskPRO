"use client";

import { useRef } from "react";

type LiquidGlassCardProps = {
  children: React.ReactNode;
  className?: string;
  contentClassName?: string;
  as?: "div" | "section";
  glowColor?: string;
  interactive?: boolean;
};

export default function LiquidGlassCard({
  children,
  className = "",
  contentClassName = "",
  as = "div",
  glowColor,
  interactive = true,
}: LiquidGlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    if (!interactive) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }

  const Tag = as;

  return (
    <Tag
      ref={cardRef as React.RefObject<HTMLDivElement & HTMLElement>}
      onMouseMove={handleMouseMove}
      className={`group/glass relative rounded-[1.75rem] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        interactive ? "hover:-translate-y-1" : ""
      } ${className}`}
      style={{
        background:
          "linear-gradient(135deg, rgba(255,255,255,0.17) 0%, rgba(255,255,255,0.05) 48%, rgba(255,255,255,0.11) 100%)",
        backdropFilter: "blur(28px) saturate(190%)",
        WebkitBackdropFilter: "blur(28px) saturate(190%)",
        boxShadow:
          "inset 1.5px 1.5px 1px rgba(255,255,255,0.45), inset -1px -1px 1px rgba(255,255,255,0.14), inset 0 1px 0 rgba(255,255,255,0.3), 0 24px 55px -20px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.14)",
      }}
    >
      {/* Clipped internal optical layers (specular dome, tinted aura, cursor refraction) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
        {/* Top curved glass reflection */}
        <div className="absolute -left-[12%] -top-[62%] h-full w-[124%] rounded-[100%] bg-gradient-to-b from-white/22 via-white/[0.06] to-transparent" />

        {/* Subtle bottom rim bounce light */}
        <div className="absolute inset-x-6 bottom-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />

        {/* Optional subtle chromatic refraction aura */}
        {glowColor && (
          <div
            className="absolute -right-10 -top-10 h-36 w-36 rounded-full opacity-35 blur-2xl transition-opacity duration-500 group-hover/glass:opacity-55"
            style={{ background: glowColor }}
          />
        )}

        {/* Dynamic iOS Liquid Glass cursor specular light */}
        {interactive && (
          <div
            className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/glass:opacity-100"
            style={{
              background:
                "radial-gradient(280px circle at var(--mx, 50%) var(--my, 0%), rgba(255,255,255,0.20), transparent 62%)",
            }}
          />
        )}
      </div>

      <div className={`relative z-10 ${contentClassName}`}>{children}</div>
    </Tag>
  );
}
