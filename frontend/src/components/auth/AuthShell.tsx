"use client";

import { useRef } from "react";
import { Zap } from "lucide-react";

type Props = {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
};

export default function AuthShell({ title, subtitle, children, footer }: Props) {
  const cardRef = useRef<HTMLDivElement>(null);


  function moveLight(e: React.MouseEvent<HTMLDivElement>) {
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#070614] p-4">
     
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-[8%] -top-[12%] h-[55vmin] w-[55vmin] animate-liquid-a bg-gradient-to-br from-indigo-500 to-fuchsia-500 opacity-80 blur-3xl motion-reduce:animate-none" />
        <div className="absolute -bottom-[14%] -right-[6%] h-[60vmin] w-[60vmin] animate-liquid-b bg-gradient-to-tr from-cyan-400 to-blue-600 opacity-75 blur-3xl motion-reduce:animate-none" />
        <div className="absolute left-[38%] top-[48%] h-[42vmin] w-[42vmin] animate-liquid-c bg-gradient-to-br from-pink-500 to-orange-400 opacity-60 blur-3xl motion-reduce:animate-none" />
      </div>

  
      <div
        ref={cardRef}
        onMouseMove={moveLight}
        className="group relative z-10 w-full max-w-md overflow-hidden rounded-[2.25rem] p-8 sm:p-10"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.20) 0%, rgba(255,255,255,0.06) 45%, rgba(255,255,255,0.12) 100%)",
          backdropFilter: "blur(28px) saturate(180%)",
          WebkitBackdropFilter: "blur(28px) saturate(180%)",
          boxShadow:
            "inset 1.5px 1.5px 1px rgba(255,255,255,0.55), inset -1px -1px 1px rgba(255,255,255,0.18), 0 30px 80px -20px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.12)",
        }}
      >
    
        <div className="pointer-events-none absolute -top-[58%] -left-[10%] h-full w-[120%] rounded-[100%] bg-gradient-to-b from-white/25 to-transparent" />

      
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(340px circle at var(--mx, 50%) var(--my, 0%), rgba(255,255,255,0.22), transparent 60%)",
          }}
        />

        <div className="relative">
        
          <div
            className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-[1.1rem] border border-white/30"
            style={{
              background: "linear-gradient(160deg, rgba(255,255,255,0.45), rgba(99,102,241,0.75))",
              boxShadow: "inset 0 1.5px 0 rgba(255,255,255,0.7), 0 12px 28px -8px rgba(99,102,241,0.8)",
            }}
          >
            <Zap size={24} className="text-white" />
          </div>

          <h1 className="text-center font-display text-3xl font-bold text-white">{title}</h1>
          <p className="mt-2 text-center text-sm text-white/60">{subtitle}</p>

          <div className="mt-8">{children}</div>

          {footer && <div className="mt-6 text-center text-sm text-white/60">{footer}</div>}
        </div>
      </div>
    </main>
  );
}