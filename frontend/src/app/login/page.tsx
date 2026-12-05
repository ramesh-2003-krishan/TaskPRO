"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { Eye, EyeOff, Lock, Mail, Zap } from "lucide-react";
import api from "@/lib/api";


const bubbles = [
  { id: 1, size: 70, left: 6, duration: 17, delay: 0, sway: 40 },
  { id: 2, size: 36, left: 14, duration: 12, delay: 3, sway: -30 },
  { id: 3, size: 110, left: 22, duration: 22, delay: 6, sway: 50 },
  { id: 4, size: 28, left: 31, duration: 11, delay: 1, sway: 24 },
  { id: 5, size: 58, left: 40, duration: 18, delay: 9, sway: -44 },
  { id: 6, size: 90, left: 52, duration: 20, delay: 2, sway: 36 },
  { id: 7, size: 32, left: 60, duration: 13, delay: 7, sway: -26 },
  { id: 8, size: 66, left: 69, duration: 16, delay: 4, sway: 42 },
  { id: 9, size: 120, left: 77, duration: 24, delay: 11, sway: -52 },
  { id: 10, size: 40, left: 85, duration: 14, delay: 5, sway: 30 },
  { id: 11, size: 76, left: 92, duration: 19, delay: 8, sway: -38 },
  { id: 12, size: 24, left: 47, duration: 10, delay: 12, sway: 20 },
];

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [popped, setPopped] = useState<number[]>([]); 

  
  function pop(id: number) {
    setPopped((p) => [...p, id]);
    setTimeout(() => setPopped((p) => p.filter((x) => x !== id)), 1200);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await api.post("/api/Auth/login", { email, password });
      localStorage.setItem("accessToken", res.data.accessToken);
      localStorage.setItem("refreshToken", res.data.refreshToken);
      router.push("/dashboard");
    } catch (err) {
      if (axios.isAxiosError(err)) {
        if (!err.response) setError("Cannot reach the server. Is the API running?");
        else if (err.response.status === 401) setError(String(err.response.data));
        else setError("Login failed. Check your email and password.");
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  }

  const input =
    "w-full rounded-2xl border border-white/20 bg-white/[0.07] py-3 pl-11 pr-4 text-sm text-fg outline-none backdrop-blur-md transition placeholder:text-white/40 focus:border-white/40 focus:bg-white/[0.12] focus:shadow-[0_0_0_4px_rgba(99,102,241,0.25)]";

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_top,#1b2559_0%,#0b0b12_55%,#06060c_100%)] p-4">
     
      <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-accent/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-24 h-[28rem] w-[28rem] rounded-full bg-info/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-1/3 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-pink/15 blur-3xl" />

    
      <div className="absolute inset-0">
        {bubbles.map((b) => (
          <div
            key={b.id}
            className="absolute animate-bubble-rise motion-reduce:animate-none"
            style={
              {
                left: `${b.left}%`,
                bottom: `-${b.size + 20}px`,
                width: b.size,
                height: b.size,
                animationDelay: `${b.delay}s`,
                animationDuration: `${b.duration}s`,
                "--sway": `${b.sway}px`,
              } as React.CSSProperties
            }
          >
            <button
              type="button"
              aria-label="Pop the bubble"
              tabIndex={-1}
              onClick={() => pop(b.id)}
              className={`block h-full w-full cursor-pointer rounded-full border border-white/30 transition-all duration-500 ${
                popped.includes(b.id) ? "scale-150 opacity-0" : "scale-100 opacity-100"
              }`}
              style={{
                background:
                  "radial-gradient(circle at 30% 28%, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0.12) 22%, rgba(120,140,255,0.10) 55%, rgba(255,255,255,0.04) 100%)",
                boxShadow:
                  "inset 0 0 18px rgba(255,255,255,0.30), inset -6px -8px 18px rgba(99,102,241,0.25), 0 0 24px rgba(99,102,241,0.18)",
                backdropFilter: "blur(1.5px)",
              }}
            />
          </div>
        ))}
      </div>

     
      <div className="relative z-10 w-full max-w-md animate-card-float motion-reduce:animate-none">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/20 bg-white/[0.08] p-8 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.35),inset_0_-1px_0_rgba(255,255,255,0.05)] backdrop-blur-2xl sm:p-10">
        
          <div className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-white/20 blur-3xl" />
          <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />

         
          <div className="relative mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-gradient-to-br from-white/30 via-accent/60 to-accent shadow-[inset_0_2px_6px_rgba(255,255,255,0.6),0_12px_30px_-6px_rgba(99,102,241,0.7)]">
            <span className="absolute left-3 top-2 h-3 w-5 -rotate-[30deg] rounded-full bg-white/70 blur-[2px]" />
            <Zap size={26} className="relative text-white" />
          </div>

          <h1 className="text-center font-display text-3xl font-bold">Welcome back</h1>
          <p className="mt-2 text-center text-sm text-white/55">Sign in to continue to TaskPRO</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/55">Email</span>
              <div className="relative">
                <Mail size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/50" />
                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className={input}
                />
              </div>
            </label>

            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/55">Password</span>
              <div className="relative">
                <Lock size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/50" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Your password"
                  className={`${input} pr-12`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-white/50 transition-colors hover:bg-white/10 hover:text-white"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </label>

            {error && (
              <p
                role="alert"
                className="rounded-2xl border border-danger/30 bg-danger/15 px-4 py-3 text-sm text-red-200 backdrop-blur-md"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="group relative w-full overflow-hidden rounded-2xl border border-white/30 bg-gradient-to-b from-accent/90 to-accent py-3 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_14px_30px_-8px_rgba(99,102,241,0.8)] transition-all duration-200 hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
            >
            
              <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-shine bg-gradient-to-r from-transparent via-white/40 to-transparent motion-reduce:hidden" />
              <span className="relative flex items-center justify-center gap-2">
                {loading && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />}
                {loading ? "Signing in..." : "Sign in"}
              </span>
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}