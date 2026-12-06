"use client";

import { useState } from "react";
import { Eye, EyeOff, type LucideIcon } from "lucide-react";


type FieldProps = {
  label: string;
  icon: LucideIcon;
  type?: "text" | "email" | "password";
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  autoComplete?: string;
};

export function AuthField({ label, icon: Icon, type = "text", value, onChange, placeholder, autoComplete }: FieldProps) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";

  return (
    <label className="block">
      <span className="mb-1.5 block pl-1 text-xs font-medium text-white/60">{label}</span>
      <div className="relative">
        <Icon size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/50" />
        <input
          type={isPassword && show ? "text" : type}
          required
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className="w-full rounded-2xl border border-white/20 bg-white/10 py-3 pl-11 pr-11 text-sm text-white shadow-[inset_0_2px_6px_rgba(0,0,0,0.25),inset_0_-1px_0_rgba(255,255,255,0.15)] outline-none backdrop-blur-md transition placeholder:text-white/35 focus:border-white/45 focus:bg-white/[0.16] focus:ring-4 focus:ring-white/10"
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            aria-label={show ? "Hide password" : "Show password"}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-white/50 transition-colors hover:bg-white/10 hover:text-white"
          >
            {show ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        )}
      </div>
    </label>
  );
}


type ButtonProps = {
  loading: boolean;
  disabled?: boolean;
  children: React.ReactNode;
};

export function AuthButton({ loading, disabled, children }: ButtonProps) {
  return (
    <button
      type="submit"
      disabled={loading || disabled}
      className="group relative w-full overflow-hidden rounded-full border border-white/35 py-3.5 text-sm font-semibold text-white transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:brightness-110 active:scale-[0.96] disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100"
      style={{
        background: "linear-gradient(180deg, rgba(129,140,248,0.95), rgba(99,102,241,0.85))",
        boxShadow:
          "inset 0 1.5px 0 rgba(255,255,255,0.6), inset 0 -2px 6px rgba(0,0,0,0.2), 0 12px 30px -8px rgba(99,102,241,0.8)",
      }}
    >
      <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-shine bg-gradient-to-r from-transparent via-white/40 to-transparent motion-reduce:hidden" />
      <span className="relative flex items-center justify-center gap-2">
        {loading && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />}
        {children}
      </span>
    </button>
  );
}