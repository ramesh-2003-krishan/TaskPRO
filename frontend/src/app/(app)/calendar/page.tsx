"use client";

import { useEffect, useState } from "react";
import { tasks, type TaskPriority, type TaskStatus } from "@/lib/mock";
import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  Clock3,
  CheckCircle2,
  Plus,
  ArrowUpRight,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import LiquidGlassCard from "@/components/dashboard/LiquidGlassCard";

const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 10, 26));
  const [selectedDate, setSelectedDate] = useState("2026-11-26");

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const formatDate = (day: number) => {
    const m = String(month + 1).padStart(2, "0");
    const d = String(day).padStart(2, "0");
    return `${year}-${m}-${d}`;
  };

  const selectedTasks = tasks.filter((task) => task.createdDate === selectedDate);

  const [todayString, setTodayString] = useState("");

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      const today = new Date();
      setTodayString(
        [
          today.getFullYear(),
          String(today.getMonth() + 1).padStart(2, "0"),
          String(today.getDate()).padStart(2, "0"),
        ].join("-"),
      );
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  const changeMonth = (direction: number) => {
    setCurrentDate(new Date(year, month + direction, 1));
  };

  const statusColor: Record<TaskStatus, string> = {
    Backlog: "bg-slate-300/80 shadow-[0_0_8px_rgba(203,213,225,0.8)]",
    Done: "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]",
    "In Progress": "bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.9)]",
    "In Review": "bg-violet-400 shadow-[0_0_8px_rgba(167,139,250,0.9)]",
  };

  const priorityColor: Record<TaskPriority, string> = {
    High: "border-rose-300/35 bg-rose-400/15 text-rose-100",
    Medium: "border-amber-300/35 bg-amber-400/15 text-amber-100",
    Low: "border-emerald-300/35 bg-emerald-400/15 text-emerald-100",
  };

  const completed = tasks.filter((task) => task.status === "Done").length;

  const statCards = [
    {
      label: "Total Tasks",
      value: tasks.length,
      iconBg: "linear-gradient(155deg, rgba(255,255,255,0.42), rgba(99,102,241,0.78))",
      iconShadow:
        "inset 0 1.5px 0 rgba(255,255,255,0.7), 0 10px 24px -8px rgba(99,102,241,0.85)",
      glow: "radial-gradient(circle, rgba(99,102,241,0.5) 0%, transparent 70%)",
      icon: <CalendarDays size={18} />,
    },
    {
      label: "Completed",
      value: completed,
      iconBg: "linear-gradient(155deg, rgba(255,255,255,0.42), rgba(34,197,94,0.75))",
      iconShadow:
        "inset 0 1.5px 0 rgba(255,255,255,0.7), 0 10px 24px -8px rgba(34,197,94,0.8)",
      glow: "radial-gradient(circle, rgba(34,197,94,0.48) 0%, transparent 70%)",
      icon: <CheckCircle2 size={18} />,
    },
    {
      label: "Remaining",
      value: tasks.length - completed,
      iconBg: "linear-gradient(155deg, rgba(255,255,255,0.45), rgba(245,158,11,0.78))",
      iconShadow:
        "inset 0 1.5px 0 rgba(255,255,255,0.7), 0 10px 24px -8px rgba(245,158,11,0.8)",
      glow: "radial-gradient(circle, rgba(245,158,11,0.48) 0%, transparent 70%)",
      icon: <Clock3 size={18} />,
    },
  ];

  return (
    <div className="relative -m-6 min-h-[calc(100%+3rem)] overflow-x-clip bg-[#070614] p-6 text-white">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-[10%] -top-[8%] h-[36rem] w-[36rem] animate-liquid-a bg-gradient-to-br from-indigo-500/70 via-violet-500/60 to-fuchsia-500/65 opacity-65 blur-[110px] motion-reduce:animate-none" />
        <div className="absolute -right-[8%] top-[18%] h-[34rem] w-[34rem] animate-liquid-b bg-gradient-to-tr from-cyan-400/65 via-sky-500/60 to-blue-600/70 opacity-60 blur-[110px] motion-reduce:animate-none" />
        <div className="absolute bottom-[6%] left-[24%] h-[32rem] w-[32rem] animate-liquid-c bg-gradient-to-br from-fuchsia-500/55 via-pink-500/50 to-amber-400/45 opacity-50 blur-[115px] motion-reduce:animate-none" />
        <div className="absolute -bottom-[10%] right-[10%] h-[28rem] w-[28rem] animate-liquid-a bg-gradient-to-tl from-indigo-500/60 to-cyan-400/55 opacity-50 blur-[110px] motion-reduce:animate-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.06),transparent_60%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl space-y-6">
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col justify-between gap-5 md:flex-row md:items-center"
        >
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-300/30 bg-indigo-400/15 px-3 py-1 text-indigo-100 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]">
              <CalendarDays size={14} />
              <span className="text-[11px] font-semibold uppercase tracking-widest">
                Workspace / Calendar
              </span>
            </div>

            <h1 className="font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
              My Calendar
            </h1>

            <p className="mt-1.5 text-sm text-white/60">
              Organize your schedule and stay on top of your tasks.
            </p>
          </div>

          <button
            className="group relative flex items-center justify-center gap-2 overflow-hidden rounded-full border border-white/35 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:brightness-110 active:scale-[0.96]"
            style={{
              background:
                "linear-gradient(180deg, rgba(129,140,248,0.92), rgba(99,102,241,0.82))",
              boxShadow:
                "inset 0 1.5px 0 rgba(255,255,255,0.62), inset 0 -2px 6px rgba(0,0,0,0.22), 0 12px 30px -8px rgba(99,102,241,0.85)",
            }}
          >
            <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-shine bg-gradient-to-r from-transparent via-white/35 to-transparent motion-reduce:hidden" />
            <Plus size={17} className="relative" />
            <span className="relative">Add New Task</span>
          </button>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {statCards.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
            >
              <LiquidGlassCard className="p-5" glowColor={stat.glow}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-white/70">{stat.label}</p>
                    <h2 className="mt-2.5 font-display text-[34px] font-bold leading-none tracking-tight text-white drop-shadow-[0_2px_12px_rgba(255,255,255,0.18)]">
                      {stat.value}
                    </h2>
                  </div>
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-[0.95rem] border border-white/35 text-white transition-transform duration-300 group-hover/glass:scale-105"
                    style={{
                      background: stat.iconBg,
                      boxShadow: stat.iconShadow,
                    }}
                  >
                    {stat.icon}
                  </div>
                </div>
              </LiquidGlassCard>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-2"
          >
            <LiquidGlassCard
              as="section"
              className="p-5 md:p-7"
              interactive={false}
              glowColor="radial-gradient(circle, rgba(99,102,241,0.4) 0%, transparent 70%)"
            >
              <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-2xl font-bold tracking-tight text-white">
                    {currentDate.toLocaleString("en-US", {
                      month: "long",
                      year: "numeric",
                    })}
                  </h2>
                  <p className="mt-1 text-xs font-medium text-white/55">
                    Select a date to view tasks
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentDate(new Date())}
                    className="hidden rounded-full border border-white/22 bg-white/[0.08] px-4 py-2 text-xs font-semibold text-white backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] transition-all hover:border-white/40 hover:bg-white/[0.16] active:scale-95 sm:block"
                  >
                    Today
                  </button>

                  <button
                    onClick={() => changeMonth(-1)}
                    aria-label="Previous month"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/22 bg-white/[0.08] text-white/85 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] transition-all hover:border-white/40 hover:bg-white/[0.16] hover:text-white active:scale-95"
                  >
                    <ChevronLeft size={18} />
                  </button>

                  <button
                    onClick={() => changeMonth(1)}
                    aria-label="Next month"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/22 bg-white/[0.08] text-white/85 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] transition-all hover:border-white/40 hover:bg-white/[0.16] hover:text-white active:scale-95"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>

              <div className="mb-2 grid grid-cols-7">
                {weekDays.map((day) => (
                  <div
                    key={day}
                    className="py-2.5 text-center text-xs font-semibold uppercase tracking-wider text-white/50"
                  >
                    {day}
                  </div>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`${year}-${month}`}
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.2 }}
                  className="grid grid-cols-7 gap-1.5 sm:gap-2"
                >
                  {Array.from({ length: firstDay }).map((_, index) => (
                    <div key={`empty-${index}`} className="aspect-square" />
                  ))}

                  {Array.from({ length: daysInMonth }).map((_, index) => {
                    const day = index + 1;
                    const dateString = formatDate(day);
                    const dayTasks = tasks.filter((task) => task.createdDate === dateString);

                    const isToday = dateString === todayString;
                    const isSelected = dateString === selectedDate;

                    return (
                      <motion.button
                        key={day}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setSelectedDate(dateString)}
                        className={`flex aspect-square flex-col items-center justify-center gap-1 rounded-2xl border transition-all duration-200 ${
                          isSelected
                            ? "border-white/40 text-white"
                            : isToday
                              ? "border-indigo-300/45 bg-indigo-400/20 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]"
                              : "border-white/10 bg-white/[0.04] text-white/80 hover:border-white/25 hover:bg-white/[0.11] hover:text-white"
                        }`}
                        style={
                          isSelected
                            ? {
                                background:
                                  "linear-gradient(155deg, rgba(129,140,248,0.75), rgba(99,102,241,0.55))",
                                boxShadow:
                                  "inset 0 1.5px 0 rgba(255,255,255,0.6), 0 10px 24px -8px rgba(99,102,241,0.85)",
                              }
                            : undefined
                        }
                      >
                        <span className="text-sm font-semibold sm:text-base">{day}</span>

                        <div className="flex h-2 items-center gap-1">
                          {dayTasks.slice(0, 3).map((task) => (
                            <span
                              key={task.id}
                              className={`h-1.5 w-1.5 rounded-full ${statusColor[task.status]}`}
                            />
                          ))}
                        </div>
                      </motion.button>
                    );
                  })}
                </motion.div>
              </AnimatePresence>

              <div className="mt-7 flex flex-wrap gap-2.5 border-t border-white/15 pt-5">
                {Object.entries(statusColor).map(([status, color]) => (
                  <div
                    key={status}
                    className="flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 backdrop-blur-md"
                  >
                    <span className={`h-2 w-2 rounded-full ${color}`} />
                    <span className="text-xs font-medium text-white/75">{status}</span>
                  </div>
                ))}
              </div>
            </LiquidGlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 }}
          >
            <LiquidGlassCard
              as="section"
              className="h-full p-5 md:p-6"
              interactive={false}
              glowColor="radial-gradient(circle, rgba(56,189,248,0.4) 0%, transparent 70%)"
            >
              <div className="mb-6 flex items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-xl font-bold tracking-tight text-white">
                    Schedule
                  </h2>
                  <p className="mt-1 text-xs font-medium text-white/60">
                    {new Date(`${selectedDate}T00:00:00`).toLocaleDateString("en-US", {
                      weekday: "long",
                      month: "short",
                      day: "numeric",
                    })}
                  </p>
                </div>
                <span className="rounded-full border border-indigo-300/30 bg-indigo-400/15 px-3 py-1 text-xs font-semibold text-indigo-100 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]">
                  {selectedTasks.length} Tasks
                </span>
              </div>

              <div className="space-y-3">
                <AnimatePresence mode="popLayout">
                  {selectedTasks.length > 0 ? (
                    selectedTasks.map((task, index) => (
                      <motion.div
                        key={task.id}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.92 }}
                        transition={{ delay: index * 0.06 }}
                        whileHover={{ y: -2 }}
                        className="group rounded-2xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] transition-all duration-200 hover:border-white/30 hover:bg-white/[0.12] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.38),0_12px_28px_-12px_rgba(0,0,0,0.55)]"
                      >
                        <div className="flex justify-between gap-2">
                          <h3 className="text-sm font-semibold text-white">{task.title}</h3>
                          <ArrowUpRight
                            size={16}
                            className="shrink-0 text-white/50 transition-colors group-hover:text-white"
                          />
                        </div>

                        <div className="mt-2.5 flex items-center gap-2 text-xs text-white/55">
                          <Clock3 size={13} />
                          {task.dueDate}
                          {task.completedDate ? ` at ${task.completedDate}` : ""}
                        </div>

                        <div className="mt-4 flex items-center justify-between gap-2">
                          <span className="flex items-center gap-2 text-xs font-medium text-white/75">
                            <span className={`h-2 w-2 rounded-full ${statusColor[task.status]}`} />
                            {task.status}
                          </span>

                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] ${priorityColor[task.priority]}`}
                          >
                            {task.priority}
                          </span>
                        </div>
                      </motion.div>
                    ))
                  ) : (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="rounded-2xl border border-dashed border-white/20 bg-white/[0.04] py-12 text-center backdrop-blur-md"
                    >
                      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]">
                        <CalendarDays className="text-white/60" size={24} />
                      </div>
                      <h3 className="text-sm font-semibold text-white">No tasks scheduled</h3>
                      <p className="mt-1.5 text-xs text-white/55">Enjoy your free time!</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </LiquidGlassCard>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
