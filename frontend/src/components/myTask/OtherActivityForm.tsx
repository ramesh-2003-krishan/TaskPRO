"use client";

import { useEffect, useState, ChangeEvent, FormEvent, useRef } from "react";

interface FormData {
  Activity: string;
  Date: string;
  Time: string;
}

type FormErrors = Partial<Record<keyof FormData, string>>;

function validate(data: FormData): FormErrors {
  const err: FormErrors = {};
  if (!data.Activity.trim()) err.Activity = "Required";
  if (!data.Date.toString()) err.Date = "Required";
  if (!data.Time.toString()) err.Time = "Required";
  return err;
}

const inputCls = (error?: string) =>
  `w-full rounded-2xl border bg-white/[0.08] px-3.5 py-2.5 text-sm text-white shadow-[inset_0_2px_6px_rgba(0,0,0,0.28),inset_0_-1px_0_rgba(255,255,255,0.14)] outline-none backdrop-blur-md transition placeholder:text-white/40 ${
    error
      ? "border-rose-400/70 focus:ring-4 focus:ring-rose-400/15"
      : "border-white/20 focus:border-white/45 focus:bg-white/[0.14] focus:ring-4 focus:ring-white/10"
  }`;

const INITIAL: FormData = {
  Activity: "",
  Date: "",
  Time: "",
};

export default function OtherActivityForm() {
  const [data, setData] = useState<FormData>(INITIAL);
  const [error, setError] = useState<FormErrors>({});
  const [done, setDone] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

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

  if (done) {
    return (
      <div
        className="mx-auto flex max-w-lg flex-col items-center gap-4 rounded-[1.5rem] border border-white/25 p-8 text-center text-white"
        style={{
          background: "linear-gradient(145deg, rgba(24,23,46,0.92), rgba(14,13,30,0.86))",
          backdropFilter: "blur(28px) saturate(190%)",
          WebkitBackdropFilter: "blur(28px) saturate(190%)",
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.42), 0 24px 50px -12px rgba(0,0,0,0.75)",
        }}
      >
        <div
          className="flex h-14 w-14 items-center justify-center rounded-full border border-white/35"
          style={{
            background: "linear-gradient(155deg, rgba(255,255,255,0.4), rgba(34,197,94,0.8))",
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
        <h2 className="font-display text-xl font-bold text-white">Welcome, {data.Activity}!</h2>
        <p className="text-sm text-white/60">Your account has been created.</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mx-auto w-full max-w-lg space-y-5 rounded-[1.5rem] border border-white/25 p-6 text-white"
      style={{
        background: "linear-gradient(145deg, rgba(24,23,46,0.92), rgba(14,13,30,0.86))",
        backdropFilter: "blur(28px) saturate(190%)",
        WebkitBackdropFilter: "blur(28px) saturate(190%)",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.42), 0 24px 50px -12px rgba(0,0,0,0.75)",
      }}
    >
      <div>
        <h2 className="font-display text-lg font-bold text-white">Add new Activity</h2>
        <p className="mt-1 text-xs text-white/60">
          Fill in the details and assign it to your team.
        </p>
      </div>

      <div>
        <label
          htmlFor="Project"
          className="mb-1.5 block pl-1 text-xs font-semibold uppercase tracking-wider text-white/60"
        >
          Activity
        </label>
        <input
          id="Task"
          name="Task"
          type="text"
          value={data.Activity}
          onChange={handleChange}
          placeholder="e.g. Fix crash on iOS 17 deep links"
          className={inputCls(error.Activity)}
        />
        {error.Activity && <p className="mt-1 text-xs text-rose-300">{error.Activity}</p>}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="DueDate"
            className="mb-1.5 block pl-1 text-xs font-semibold uppercase tracking-wider text-white/60"
          >
            Due date
          </label>
          <input
            id="Date"
            name="Date"
            type="date"
            value={data.Date}
            onChange={handleChange}
            className={`${inputCls(error.Date)} scheme-dark`}
          />
          {error.Date && <p className="mt-1 text-xs text-rose-300">{error.Date}</p>}
        </div>

        <div>
          <label
            htmlFor="Assignee"
            className="mb-1.5 block pl-1 text-xs font-semibold uppercase tracking-wider text-white/60"
          >
            Time
          </label>
          <input
            id="Task"
            name="Task"
            type="text"
            value={data.Time}
            onChange={handleChange}
            placeholder="e.g. 9:30 AM"
            className={inputCls(error.Time)}
          />
        </div>
      </div>

      <div className="flex items-center justify-end gap-2.5 pt-2">
        <button
          type="button"
          onClick={() => {
            setData(INITIAL);
            setError({});
          }}
          className="rounded-full border border-white/20 bg-white/[0.08] px-4 py-2 text-xs font-medium text-white/80 backdrop-blur-md transition-all hover:bg-white/[0.16] hover:text-white active:scale-95"
        >
          Reset
        </button>
        <button
          type="submit"
          className="rounded-full border border-white/35 px-5 py-2 text-xs font-semibold text-white transition-all hover:brightness-110 active:scale-95"
          style={{
            background: "linear-gradient(180deg, rgba(129,140,248,0.92), rgba(99,102,241,0.82))",
            boxShadow:
              "inset 0 1.5px 0 rgba(255,255,255,0.6), 0 8px 22px -6px rgba(99,102,241,0.85)",
          }}
        >
          Create Activity
        </button>
      </div>
    </form>
  );
}
