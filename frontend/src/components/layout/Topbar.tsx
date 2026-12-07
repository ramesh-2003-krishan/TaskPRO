"use client";

import { useEffect, useRef, useState } from "react";
import { Bell, Plus, Search } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import NotificationsPanel from "../notification/NotificationBar";
import TaskForm from "../form/TaskForm";

const views = ["Dashboard", "Board", "List"] as const;

export default function Topbar() {
  const [view, setView] = useState<(typeof views)[number]>();
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const notificationsRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const el = headerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }

  useEffect(() => {
    if (!notificationsOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !notificationsRef.current?.contains(event.target)) {
        setNotificationsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [notificationsOpen]);

  useEffect(() => {
    if (!formOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !formRef.current?.contains(event.target)) {
        setFormOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [formOpen]);

  return (
    <div className="relative z-30 shrink-0 bg-[#070614] px-3 pt-3 pb-1">
      <header
        ref={headerRef}
        onMouseMove={handleMouseMove}
        className="group/topbar relative flex h-15.5 items-center justify-between gap-4 rounded-[1.75rem] px-5"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.17) 0%, rgba(255,255,255,0.05) 48%, rgba(255,255,255,0.11) 100%)",
          backdropFilter: "blur(28px) saturate(190%)",
          WebkitBackdropFilter: "blur(28px) saturate(190%)",
          boxShadow:
            "inset 1.5px 1.5px 1px rgba(255,255,255,0.45), inset -1px -1px 1px rgba(255,255,255,0.14), inset 0 1px 0 rgba(255,255,255,0.3), 0 24px 55px -20px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.14)",
        }}
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
          <div className="absolute -left-16 -top-24 h-56 w-80 rounded-full bg-gradient-to-r from-indigo-500/55 via-violet-500/45 to-fuchsia-500/45 blur-3xl" />
          <div className="absolute right-[18%] -top-20 h-52 w-72 rounded-full bg-gradient-to-r from-cyan-400/45 to-blue-500/50 blur-3xl" />
          <div className="absolute -right-12 -top-20 h-48 w-64 rounded-full bg-gradient-to-l from-pink-500/40 to-indigo-500/45 blur-3xl" />
          <div className="absolute -left-[10%] -top-[62%] h-full w-[120%] rounded-[100%] bg-gradient-to-b from-white/22 via-white/[0.06] to-transparent" />
          <div className="absolute inset-x-8 bottom-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
          <div
            className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/topbar:opacity-100"
            style={{
              background:
                "radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.20), transparent 65%)",
            }}
          />
        </div>

        <div className="relative z-10 flex h-9.5 w-full max-w-[340px] items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.08] px-4 shadow-[inset_0_2px_6px_rgba(0,0,0,0.28),inset_0_-1px_0_rgba(255,255,255,0.16)] backdrop-blur-xl transition-all focus-within:border-white/45 focus-within:bg-white/[0.14] focus-within:ring-4 focus-within:ring-white/10">
          <Search size={15} className="shrink-0 text-white/55" />
          <input
            placeholder="Search tasks, projects, tags..."
            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/45"
          />
        </div>

        <div className="relative z-10 flex items-center gap-3.5">
          <div
            className="flex items-center gap-0.5 rounded-full border border-white/20 bg-white/[0.07] p-1 backdrop-blur-xl"
            style={{
              boxShadow:
                "inset 0 1.5px 4px rgba(0,0,0,0.32), inset 0 -1px 0 rgba(255,255,255,0.16)",
            }}
          >
            {views.map((v) => {
              const href =
                v === "Board"
                  ? "/board"
                  : v === "Dashboard"
                    ? "/dashboard"
                    : v === "List"
                      ? "/list"
                      : null;
              const active = href
                ? pathname === href || pathname.startsWith(`${href}/`)
                : view === v;
              const className = `rounded-full px-3.5 py-1 text-xs font-medium transition-all duration-200 ${
                active
                  ? "border border-white/35 text-white"
                  : "border border-transparent text-white/65 hover:bg-white/[0.08] hover:text-white"
              }`;
              const activeStyle = active
                ? {
                    background:
                      "linear-gradient(180deg, rgba(129,140,248,0.85), rgba(99,102,241,0.72))",
                    boxShadow:
                      "inset 0 1.5px 0 rgba(255,255,255,0.6), 0 6px 18px -6px rgba(99,102,241,0.85)",
                  }
                : undefined;

              return href ? (
                <Link key={v} href={href} className={className} style={activeStyle}>
                  {v}
                </Link>
              ) : (
                <button
                  key={v}
                  onClick={() => setView(v)}
                  className={className}
                  style={activeStyle}
                >
                  {v}
                </button>
              );
            })}
          </div>

          <div ref={notificationsRef} className="relative">
            <button
              aria-label="Notifications"
              aria-expanded={notificationsOpen}
              className="relative flex h-9.5 w-9.5 items-center justify-center rounded-full border border-white/22 bg-white/[0.09] text-white/80 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_8px_20px_-10px_rgba(0,0,0,0.6)] transition-all duration-200 hover:border-white/40 hover:bg-white/[0.16] hover:text-white active:scale-95"
              onClick={() => setNotificationsOpen((open) => !open)}
            >
              <Bell size={16} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(103,232,249,0.95)]" />
            </button>
            {notificationsOpen && (
              <div className="absolute right-0 top-full z-50 mt-2.5 w-[min(24rem,calc(100vw-2rem))]">
                <NotificationsPanel />
              </div>
            )}
          </div>

          <div ref={formRef} className="relative">
            <button
              aria-label="form"
              aria-expanded={formOpen}
              className="group relative flex h-9.5 items-center gap-1.5 overflow-hidden rounded-full border border-white/35 px-4 text-sm font-semibold text-white transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:brightness-110 active:scale-[0.96]"
              style={{
                background:
                  "linear-gradient(180deg, rgba(129,140,248,0.92), rgba(99,102,241,0.82))",
                boxShadow:
                  "inset 0 1.5px 0 rgba(255,255,255,0.62), inset 0 -2px 6px rgba(0,0,0,0.22), 0 10px 26px -8px rgba(99,102,241,0.85)",
              }}
              onClick={() => setFormOpen((open) => !open)}
            >
              <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-shine bg-gradient-to-r from-transparent via-white/35 to-transparent motion-reduce:hidden" />
              <Plus size={15} className="relative" />
              <span className="relative">Add Task</span>
            </button>
            {formOpen && (
              <div className="absolute right-0 top-full z-50 mt-2.5 w-[min(24rem,calc(100vw-2rem))]">
                <TaskForm />
              </div>
            )}
          </div>
        </div>
      </header>
    </div>
  );
}
