"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import { Plus } from "lucide-react";
import { Priority } from "../board/TaskCard";

interface FormData {
  Project: string;
  Task: string;
  Priority: Priority;
  DueDate: string;
  Assignee: string;
}

type FormErrors = Partial<Record<keyof FormData, string>>;

function validate(data: FormData): FormErrors {
  const err: FormErrors = {};
  if (!data.Project.trim()) err.Project = "Required";
  if (!data.Task.trim()) err.Task = "Required";
  if (!data.Priority.trim()) err.Priority = "Required";
  if (!data.DueDate.toString()) err.DueDate = "Required";
  return err;
}

const inputCls = (error?: string) =>
  `w-full rounded-2xl border bg-white/[0.08] px-3.5 py-2.5 text-sm text-white shadow-[inset_0_2px_6px_rgba(0,0,0,0.28),inset_0_-1px_0_rgba(255,255,255,0.14)] outline-none backdrop-blur-md transition placeholder:text-white/40 ${
    error
      ? "border-rose-400/70 focus:ring-4 focus:ring-rose-400/15"
      : "border-white/20 focus:border-white/45 focus:bg-white/[0.14] focus:ring-4 focus:ring-white/10"
  }`;

const INITIAL: FormData = {
  Project: "",
  Task: "",
  Priority: "Low",
  DueDate: "",
  Assignee: "",
};

const glassPopoverStyle = {
  background:
    "linear-gradient(150deg, rgba(30,29,58,0.90) 0%, rgba(15,15,32,0.86) 55%, rgba(24,23,48,0.90) 100%)",
  backdropFilter: "blur(32px) saturate(195%)",
  WebkitBackdropFilter: "blur(32px) saturate(195%)",
  boxShadow:
    "inset 1.5px 1.5px 1px rgba(255,255,255,0.42), inset -1px -1px 1px rgba(255,255,255,0.14), inset 0 1px 0 rgba(255,255,255,0.3), 0 28px 64px -16px rgba(0,0,0,0.78), 0 0 0 1px rgba(255,255,255,0.16)",
};

export default function FormData() {
  const [data, setData] = useState<FormData>(INITIAL);
  const [error, setError] = useState<FormErrors>({});
  const [done, setDone] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setData((p) => ({
      ...p,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (error[name as keyof FormData]) {
      setError((p) => ({ ...p, [name]: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errs = validate(data);
    if (Object.keys(errs).length > 0) {
      setError(errs);
      return;
    }
    console.log("Submitted:", data);
    setDone(true);
  };

  if (done) {
    return (
      <div
        className="relative mx-auto flex max-w-lg flex-col items-center gap-4 overflow-hidden rounded-[1.75rem] p-8 text-center text-white"
        style={glassPopoverStyle}
      >
        <div
          className="flex h-14 w-14 items-center justify-center rounded-full border border-white/35"
          style={{
            background: "linear-gradient(155deg, rgba(255,255,255,0.42), rgba(34,197,94,0.8))",
            boxShadow:
              "inset 0 1.5px 0 rgba(255,255,255,0.7), 0 10px 24px -6px rgba(34,197,94,0.8)",
          }}
        >
          <svg
            className="h-7 w-7 text-white"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.5}
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="font-display text-xl font-bold text-white">Task created in {data.Project}!</h2>
        <p className="text-sm text-white/60">Your new task has been added to the project.</p>
        <button
          type="button"
          onClick={() => {
            setData(INITIAL);
            setError({});
            setDone(false);
          }}
          className="mt-1 rounded-full border border-white/25 bg-white/12 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md transition-all hover:bg-white/20 active:scale-95"
        >
          Create another
        </button>
      </div>
    ); 
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="relative mx-auto w-full max-w-lg overflow-hidden rounded-[1.75rem] p-6 text-white"
      style={glassPopoverStyle}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
        <div className="absolute -right-14 -top-14 h-40 w-40 rounded-full bg-indigo-500/35 blur-3xl" />
        <div className="absolute -bottom-14 -left-14 h-40 w-40 rounded-full bg-cyan-400/25 blur-3xl" />
        <div className="absolute -left-[12%] -top-[58%] h-56 w-[124%] rounded-[100%] bg-gradient-to-b from-white/18 via-white/[0.04] to-transparent" />
      </div>

      <div className="relative z-10 space-y-4">
        <div className="flex items-center gap-3 border-b border-white/15 pb-4">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[0.9rem] border border-white/35 text-white"
            style={{
              background:
                "linear-gradient(155deg, rgba(255,255,255,0.42), rgba(99,102,241,0.82))",
              boxShadow:
                "inset 0 1.5px 0 rgba(255,255,255,0.7), 0 10px 24px -8px rgba(99,102,241,0.85)",
            }}
          >
            <Plus size={18} />
          </div>
          <div>
            <h2 className="font-display text-lg font-bold tracking-tight text-white">
              Create a new task
            </h2>
            <p className="text-xs text-white/60">
              Fill in the details and assign it to your team.
            </p>
          </div>
        </div>

        <div>
          <label
            htmlFor="Project"
            className="mb-1.5 block pl-1 text-[11px] font-semibold uppercase tracking-wider text-white/60"
          >
            Project
          </label>
          <select
            id="Project"
            name="Project"
            value={data.Project}
            onChange={handleChange}
            className={`${inputCls(error.Project)} scheme-dark`}
          >
            <option value="" className="bg-[#121124] text-white">
              Select a project
            </option>
            {["Platform Redesign", "Mobile App", "API Integration", "Design System"].map((p) => (
              <option key={p} value={p} className="bg-[#121124] text-white">
                {p}
              </option>
            ))}
          </select>
          {error.Project && <p className="mt-1 pl-1 text-xs text-rose-300">{error.Project}</p>}
        </div>

        <div>
          <label
            htmlFor="Task"
            className="mb-1.5 block pl-1 text-[11px] font-semibold uppercase tracking-wider text-white/60"
          >
            Task
          </label>
          <input
            id="Task"
            name="Task"
            type="text"
            value={data.Task}
            onChange={handleChange}
            placeholder="e.g. Fix crash on iOS 17 deep links"
            className={inputCls(error.Task)}
          />
          {error.Task && <p className="mt-1 pl-1 text-xs text-rose-300">{error.Task}</p>}
        </div>

        <div>
          <span className="mb-1.5 block pl-1 text-[11px] font-semibold uppercase tracking-wider text-white/60">
            Priority
          </span>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                {
                  value: "Low",
                  dot: "bg-emerald-300 shadow-[0_0_8px_rgba(110,231,183,0.9)]",
                  on: "peer-checked:border-emerald-300/50 peer-checked:bg-emerald-400/20 peer-checked:text-emerald-100 peer-checked:shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]",
                },
                {
                  value: "Medium",
                  dot: "bg-amber-300 shadow-[0_0_8px_rgba(252,211,77,0.9)]",
                  on: "peer-checked:border-amber-300/50 peer-checked:bg-amber-400/20 peer-checked:text-amber-100 peer-checked:shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]",
                },
                {
                  value: "High",
                  dot: "bg-rose-300 shadow-[0_0_8px_rgba(253,164,175,0.9)]",
                  on: "peer-checked:border-rose-300/50 peer-checked:bg-rose-400/20 peer-checked:text-rose-100 peer-checked:shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]",
                },
              ] as { value: Priority; dot: string; on: string }[]
            ).map((p) => (
              <label key={p.value} className="cursor-pointer">
                <input
                  type="radio"
                  name="Priority"
                  value={p.value}
                  checked={data.Priority === p.value}
                  onChange={handleChange}
                  className="peer sr-only"
                />
                <span
                  className={`flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.06] py-2 text-xs font-medium text-white/65 backdrop-blur-md transition-all hover:border-white/30 hover:bg-white/[0.12] hover:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-white/30 ${p.on}`}
                >
                  <span className={`h-2 w-2 rounded-full ${p.dot}`} />
                  {p.value}
                </span>
              </label>
            ))}
          </div>
          {error.Priority && <p className="mt-1 pl-1 text-xs text-rose-300">{error.Priority}</p>}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="DueDate"
              className="mb-1.5 block pl-1 text-[11px] font-semibold uppercase tracking-wider text-white/60"
            >
              Due date
            </label>
            <input
              id="DueDate"
              name="DueDate"
              type="date"
              value={data.DueDate}
              onChange={handleChange}
              className={`${inputCls(error.DueDate)} [color-scheme:dark]`}
            />
            {error.DueDate && <p className="mt-1 pl-1 text-xs text-rose-300">{error.DueDate}</p>}
          </div>

          <div>
            <label
              htmlFor="Assignee"
              className="mb-1.5 block pl-1 text-[11px] font-semibold uppercase tracking-wider text-white/60"
            >
              Assignee
            </label>
            <select
              id="Assignee"
              name="Assignee"
              value={data.Assignee}
              onChange={handleChange}
              className={`${inputCls(error.Assignee)} scheme-dark`}
            >
              <option value="" className="bg-[#121124] text-white">
                Unassigned
              </option>
              {["Alex Park", "Jamie Lee", "Morgan Chen", "Sam Rivera", "Riley Kim"].map((n) => (
                <option key={n} value={n} className="bg-[#121124] text-white">
                  {n}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2.5 border-t border-white/12 pt-4">
          <button
            type="button"
            onClick={() => {
              setData(INITIAL);
              setError({});
            }}
            className="rounded-full border border-white/20 bg-white/[0.08] px-4 py-2 text-xs font-medium text-white/80 backdrop-blur-md transition-all hover:border-white/35 hover:bg-white/[0.16] hover:text-white active:scale-95"
          >
            Reset
          </button>
          <button
            type="submit"
            className="group relative overflow-hidden rounded-full border border-white/35 px-5 py-2 text-xs font-semibold text-white transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:brightness-110 active:scale-95"
            style={{
              background:
                "linear-gradient(180deg, rgba(129,140,248,0.92), rgba(99,102,241,0.82))",
              boxShadow:
                "inset 0 1.5px 0 rgba(255,255,255,0.62), inset 0 -2px 6px rgba(0,0,0,0.22), 0 10px 24px -8px rgba(99,102,241,0.85)",
            }}
          >
            <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-shine bg-gradient-to-r from-transparent via-white/35 to-transparent motion-reduce:hidden" />
            <span className="relative">Create Task</span>
          </button>
        </div>
      </div>
    </form>
  );
}
