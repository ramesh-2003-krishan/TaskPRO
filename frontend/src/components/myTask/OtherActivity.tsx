import { Plus } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import OtherActivityForm from "./OtherActivityForm";
import LiquidGlassCard from "@/components/dashboard/LiquidGlassCard";

export type props = {
  Activity: string;
  Date: string;
  Time: string;
};

const headers = ["Activity", "Date", "Time"];

export default function OtherActivity({ activities }: { activities: props[] }) {
  const [formOpen, setFormOpen] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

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
    <LiquidGlassCard
      as="section"
      className={`p-6 ${formOpen ? "z-30" : ""}`}
      glowColor="radial-gradient(circle, rgba(56,189,248,0.4) 0%, transparent 70%)"
    >
      <div className="flex items-center justify-between gap-4 pb-4">
        <div>
          <h2 className="font-display text-base font-semibold tracking-tight text-white">
            Other Activity
          </h2>
          <p className="mt-1 text-xs font-medium text-white/60">Upcoming personal schedules</p>
        </div>

        <div ref={formRef} className="relative">
          <button
            aria-label="form"
            aria-expanded={formOpen}
            className="group relative flex h-9.5 items-center gap-1.5 overflow-hidden rounded-full border border-white/35 px-4 text-xs font-semibold text-white transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:brightness-110 active:scale-[0.96]"
            style={{
              background:
                "linear-gradient(180deg, rgba(129,140,248,0.92), rgba(99,102,241,0.82))",
              boxShadow:
                "inset 0 1.5px 0 rgba(255,255,255,0.62), inset 0 -2px 6px rgba(0,0,0,0.22), 0 10px 26px -8px rgba(99,102,241,0.85)",
            }}
            onClick={() => setFormOpen((open) => !open)}
          >
            <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-shine bg-gradient-to-r from-transparent via-white/35 to-transparent motion-reduce:hidden" />
            <Plus size={14} className="relative" />
            <span className="relative">Add Activity</span>
          </button>
          {formOpen && (
            <div className="absolute right-0 top-full z-50 mt-2.5 w-[min(24rem,calc(100vw-2rem))]">
              <OtherActivityForm />
            </div>
          )}
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/[0.04] backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/12 bg-white/[0.04]">
                {headers.map((h) => (
                  <th
                    key={h}
                    className="px-4 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-white/55 first:pl-5"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {activities.map((a, i) => (
                <tr
                  key={i}
                  className="group border-b border-white/10 last:border-b-0 transition-colors duration-200 hover:bg-white/[0.08]"
                >
                  <td className="py-3.5 pl-5 pr-4 text-sm font-medium text-white">{a.Activity}</td>
                  <td className="px-4 py-3.5 text-xs font-medium text-white/65">{a.Date}</td>
                  <td className="px-4 py-3.5 text-xs font-medium text-white/65">
                    <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-white/85">
                      {a.Time}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </LiquidGlassCard>
  );
}
