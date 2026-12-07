"use client";

import { useState, useRef, useEffect } from "react";
import { Star, MoreHorizontal } from "lucide-react";

export type Priority = "High" | "Medium" | "Low";
export type Status = "Backlog" | "In Progress" | "In Review" | "Done";
export const allStatuses: Status[] = ["Backlog", "In Progress", "In Review", "Done"];

export type BoardTask = {
  id: number;
  title: string;
  tags: string[];
  priority: Priority;
  date: string;
  status: Status;
  assignee: { initials: string; color: string };
};

type Props = BoardTask & {
  onMove: (status: Status) => void;
  onDelete: () => void;
};

const priorityStyle: Record<Priority, { badge: string; dot: string }> = {
  High: {
    badge: "border-rose-300/35 bg-rose-400/15 text-rose-100",
    dot: "bg-rose-300 shadow-[0_0_8px_rgba(253,164,175,0.9)]",
  },
  Medium: {
    badge: "border-amber-300/35 bg-amber-400/15 text-amber-100",
    dot: "bg-amber-300 shadow-[0_0_8px_rgba(252,211,77,0.9)]",
  },
  Low: {
    badge: "border-emerald-300/35 bg-emerald-400/15 text-emerald-100",
    dot: "bg-emerald-300 shadow-[0_0_8px_rgba(110,231,183,0.9)]",
  },
};

export default function TaskCard({
  title,
  tags,
  priority,
  status,
  date,
  assignee,
  onMove,
  onDelete,
}: Props) {
  const p = priorityStyle[priority];
  const [open, setOpen] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`group/task relative rounded-[1.4rem] p-5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 ${
        open ? "z-30" : ""
      }`}
      style={{
        background:
          "linear-gradient(135deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.05) 48%, rgba(255,255,255,0.11) 100%)",
        backdropFilter: "blur(24px) saturate(185%)",
        WebkitBackdropFilter: "blur(24px) saturate(185%)",
        boxShadow:
          "inset 1.5px 1.5px 1px rgba(255,255,255,0.42), inset -1px -1px 1px rgba(255,255,255,0.12), inset 0 1px 0 rgba(255,255,255,0.28), 0 18px 40px -18px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.14)",
      }}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
        <div className="absolute -left-[12%] -top-[65%] h-full w-[124%] rounded-[100%] bg-gradient-to-b from-white/20 via-white/[0.05] to-transparent" />
        <div className="absolute inset-x-5 bottom-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
        <div
          className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/task:opacity-100"
          style={{
            background:
              "radial-gradient(240px circle at var(--mx, 50%) var(--my, 0%), rgba(255,255,255,0.18), transparent 62%)",
          }}
        />
      </div>

      <div className="relative z-10">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-[15px] font-medium leading-snug text-white">{title}</h3>

          <div ref={menuRef} className="relative shrink-0">
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label="Task actions"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-transparent text-white/60 transition-all duration-200 hover:border-white/25 hover:bg-white/12 hover:text-white"
            >
              <MoreHorizontal size={17} />
            </button>

            {open && (
              <div
                className="absolute right-0 top-9.5 z-40 w-52 rounded-2xl border border-white/25 p-1.5"
                style={{
                  background:
                    "linear-gradient(145deg, rgba(24,23,46,0.92), rgba(14,13,30,0.86))",
                  backdropFilter: "blur(28px) saturate(190%)",
                  WebkitBackdropFilter: "blur(28px) saturate(190%)",
                  boxShadow:
                    "inset 0 1px 0 rgba(255,255,255,0.42), 0 22px 48px -12px rgba(0,0,0,0.75)",
                }}
              >
                {allStatuses
                  .filter((s) => s !== status)
                  .map((s) => (
                    <button
                      key={s}
                      onClick={() => {
                        onMove(s);
                        setOpen(false);
                      }}
                      className="block w-full rounded-xl px-3 py-2 text-left text-sm text-white/75 transition-colors hover:bg-white/12 hover:text-white"
                    >
                      Move to {s}
                    </button>
                  ))}

                <div className="my-1.5 border-t border-white/15" />

                <button
                  onClick={() => {
                    onDelete();
                    setOpen(false);
                  }}
                  className="block w-full rounded-xl px-3 py-2 text-left text-sm text-rose-300 transition-colors hover:bg-rose-400/15 hover:text-rose-200"
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-indigo-300/30 bg-indigo-400/15 px-3 py-0.5 text-xs font-medium text-indigo-100 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-full border border-white/35 text-xs font-semibold text-white shadow-[inset_0_1.5px_0_rgba(255,255,255,0.55),0_8px_18px_-6px_rgba(0,0,0,0.65)] ${assignee.color}`}
            >
              {assignee.initials}
            </span>

            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] ${p.badge}`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${p.dot}`} />
              {priority}
            </span>
          </div>

          <div className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-1 text-xs text-white/65 backdrop-blur-md">
            <Star size={13} className="text-white/55" />
            {date}
          </div>
        </div>
      </div>
    </div>
  );
}
