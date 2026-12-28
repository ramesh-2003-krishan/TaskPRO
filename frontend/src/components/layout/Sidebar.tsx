"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Calendar,
  CheckSquare,
  LayoutDashboard,
  LayoutGrid,
  Plus,
  Settings,
  User,
  Zap,
  Ghost,
} from "lucide-react";
import { projects as initialProjects, mockUser, type Project } from "@/lib/mock";
import ProjectForm from "@/components/sidebar/ProjectForm";


const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "MyTasks", href: "/myTask", icon: CheckSquare },
  { name: "Board", href: "/board", icon: LayoutGrid },
  { name: "Team", href: "/team", icon: User },
  { name: "Calendar", href: "/calendar", icon: Calendar },
  { name: "Settings", href: "/settings", icon: Settings },
  { name: "Agents", href: "/agents", icon: Ghost },
];

const projectDotGlow: Record<string, string> = {
  "bg-accent": "bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.9)]",
  "bg-ok": "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]",
  "bg-warn": "bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.9)]",
  "bg-pink": "bg-pink-400 shadow-[0_0_8px_rgba(244,114,182,0.9)]",
};

export default function Sidebar() {
  const pathname = usePathname();
  const asideRef = useRef<HTMLElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [sidebarProjects, setSidebarProjects] = useState(initialProjects);

  function handleProjectCreated(project: Project) {
    setSidebarProjects((currentProjects) => [
      ...currentProjects.filter((current) => current.id !== project.id),
      project,
    ]);
    setShowProjectForm(false);
  }

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const el = asideRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }

  return (
    <div className="flex h-full shrink-0 bg-[#070614] py-3 pl-3 pr-2">
      <aside
        ref={asideRef}
        onMouseEnter={() => setExpanded(true)}
        onMouseLeave={() => setExpanded(false)}
        onMouseMove={handleMouseMove}
        className={`group/sidebar relative flex h-full shrink-0 flex-col overflow-hidden rounded-[1.75rem] transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          expanded ? "w-55" : "w-[72px]"
        }`}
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
          <div className="absolute -left-16 -top-12 h-56 w-56 animate-liquid-a bg-gradient-to-br from-indigo-500/60 via-violet-500/50 to-fuchsia-500/50 opacity-60 blur-[75px] motion-reduce:animate-none" />
          <div className="absolute -right-20 top-[42%] h-52 w-52 animate-liquid-b bg-gradient-to-tr from-cyan-400/55 to-blue-600/55 opacity-55 blur-[80px] motion-reduce:animate-none" />
          <div className="absolute -bottom-16 -left-12 h-48 w-48 animate-liquid-c bg-gradient-to-tr from-pink-500/50 to-amber-400/40 opacity-50 blur-[75px] motion-reduce:animate-none" />
          <div className="absolute -left-[25%] -top-[20%] h-56 w-[150%] rounded-[100%] bg-gradient-to-b from-white/22 via-white/[0.06] to-transparent" />
          <div className="absolute inset-x-4 bottom-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
          <div
            className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/sidebar:opacity-100"
            style={{
              background:
                "radial-gradient(240px circle at var(--mx, 50%) var(--my, 20%), rgba(255,255,255,0.20), transparent 65%)",
            }}
          />
        </div>

        <div className="relative z-10 flex h-15.5 items-center border-b border-white/15 px-3">
          <div className="flex w-12 shrink-0 items-center justify-center">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-[0.8rem] border border-white/35 text-white"
              style={{
                background:
                  "linear-gradient(155deg, rgba(255,255,255,0.45), rgba(99,102,241,0.8))",
                boxShadow:
                  "inset 0 1.5px 0 rgba(255,255,255,0.7), 0 8px 20px -6px rgba(99,102,241,0.85)",
              }}
            >
              <Zap size={16} />
            </div>
          </div>
          <div
            className={`flex flex-1 items-center justify-between overflow-hidden whitespace-nowrap pr-1 transition-all duration-300 ${
              expanded ? "ml-1 opacity-100" : "w-0 opacity-0"
            }`}
          >
            <span className="font-display text-[15px] font-semibold tracking-tight text-white">
              TaskPRO
            </span>
            <span className="rounded-full border border-indigo-300/35 bg-indigo-400/20 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-indigo-100 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]">
              PRO
            </span>
          </div>
        </div>

        <nav className="relative z-10 space-y-1 px-3 pt-3">
          {navigation.map(({ href, name, icon: Icon }) => {
            const active = pathname === href || pathname.startsWith(href + "/");
            return (
              <Link
                key={href}
                href={href}
                title={expanded ? undefined : name}
                className={`flex h-10 items-center overflow-hidden rounded-2xl border text-sm transition-all duration-200 ${
                  active
                    ? "border-white/30 font-medium text-white"
                    : "border-transparent text-white/65 hover:border-white/15 hover:bg-white/[0.08] hover:text-white"
                }`}
                style={
                  active
                    ? {
                        background:
                          "linear-gradient(135deg, rgba(255,255,255,0.22) 0%, rgba(99,102,241,0.28) 100%)",
                        boxShadow:
                          "inset 0 1px 0 rgba(255,255,255,0.5), 0 8px 22px -10px rgba(99,102,241,0.75)",
                      }
                    : undefined
                }
              >
                <span className="flex h-10 w-12 shrink-0 items-center justify-center">
                  <Icon size={17} className={active ? "text-white" : "text-white/65"} />
                </span>
                <span
                  className={`whitespace-nowrap pr-3 transition-all duration-300 ${
                    expanded ? "opacity-100" : "w-0 opacity-0"
                  }`}
                >
                  {name}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="relative z-10 mt-5 flex-1 overflow-y-auto overflow-x-hidden px-3">
          <div className="mb-2 flex h-6 items-center">
            {expanded ? (
              <div className="flex w-full items-center justify-between px-3">
                <span className="whitespace-nowrap text-[11px] font-semibold tracking-wider text-white/50">
                  PROJECTS
                </span>
                
                <button
                  aria-label="New project"
                  onClick={() => setShowProjectForm(true)}
                  className="flex h-6 w-6 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white/65 transition-all hover:border-white/30 hover:bg-white/[0.15] hover:text-white"
                >

                  <Plus size={13} />
                </button>
               
              </div>
            ) : (
              <div className="flex w-12 shrink-0 items-center justify-center">
                <button
                  aria-label="New project"
                  title="New project"
                  onClick={() => setShowProjectForm(true)}
                  className="flex h-6 w-6 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white/65 transition-all hover:border-white/30 hover:bg-white/[0.15] hover:text-white"
                >
                  <Plus size={13} />
                </button>
              </div>
            )}
          </div>
          <ul className="space-y-1">
            {sidebarProjects.map((p) => {
              const href = `/projects/${p.id}`;
              const active = pathname === href;
              return (
                <li key={p.id}>
                  <Link
                    title={expanded ? undefined : p.name}
                    className={`flex h-9 w-full items-center overflow-hidden rounded-xl border text-left text-sm transition-all duration-200 ${
                      active
                        ? "border-white/25 bg-white/[0.12] text-white"
                        : "border-transparent text-white/70 hover:border-white/15 hover:bg-white/[0.08] hover:text-white"
                    }`}
                    href={href}
                  >
                    <span className="flex w-12 shrink-0 items-center justify-center">
                      <span
                        className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                          projectDotGlow[p.color] ?? projectDotGlow["bg-accent"]
                        }`}
                      />
                    </span>
                    <span
                      className={`truncate whitespace-nowrap pr-3 transition-all duration-300 ${
                        expanded ? "opacity-100" : "w-0 opacity-0"
                      }`}
                    >
                      {p.name}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="relative z-10 border-t border-white/15 px-3 py-3">
          <Link
            href="/settings"
            title={expanded ? undefined : "Settings"}
            className="flex h-10 w-full items-center overflow-hidden rounded-2xl border border-transparent text-sm text-white/65 transition-all duration-200 hover:border-white/15 hover:bg-white/[0.08] hover:text-white"
          >
            <span className="flex h-10 w-12 shrink-0 items-center justify-center">
              <Settings size={17} />
            </span>
            <span
              className={`whitespace-nowrap pr-3 transition-all duration-300 ${
                expanded ? "opacity-100" : "w-0 opacity-0"
              }`}
            >
              Settings
            </span>
          </Link>

          <div
            title={expanded ? undefined : mockUser.name}
            className="mt-2 flex items-center overflow-hidden rounded-2xl border border-white/18 bg-white/[0.08] py-2 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]"
          >
            <div className="flex w-12 shrink-0 items-center justify-center">
              <div
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/35 text-xs font-semibold text-white"
                style={{
                  background:
                    "linear-gradient(155deg, rgba(255,255,255,0.42), rgba(99,102,241,0.82))",
                  boxShadow:
                    "inset 0 1px 0 rgba(255,255,255,0.65), 0 6px 16px -6px rgba(99,102,241,0.85)",
                }}
              >
                {mockUser.name
                  .split(" ")
                  .map((part) => part[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase()}
              </div>
            </div>
            <div
              className={`min-w-0 whitespace-nowrap pr-3 leading-tight transition-all duration-300 ${
                expanded ? "opacity-100" : "w-0 opacity-0"
              }`}
            >
              <div className="truncate text-sm font-medium text-white">{mockUser.name}</div>
              <div className="text-xs text-white/55">{mockUser.plan}</div>
            </div>
          </div>
        </div>
      </aside>
      {showProjectForm && (
        <ProjectForm
          onCancel={() => setShowProjectForm(false)}
          onCreated={handleProjectCreated}
        />
      )}
    </div>
  );
}
