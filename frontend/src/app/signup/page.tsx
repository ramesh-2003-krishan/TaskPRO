"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Lock, Mail, User } from "lucide-react";
import api from "@/lib/api";
import { getErrorMessage } from "@/lib/apiError";
import AuthShell from "@/components/auth/AuthShell";
import { AuthButton, AuthField } from "@/components/auth/AuthControls";

export default function SignupPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // the same rules your backend checks (RegisterRequest.cs)
  const rules = [
    { label: "6+ characters", ok: password.length >= 6 },
    { label: "Capital letter", ok: /[A-Z]/.test(password) },
    { label: "Small letter", ok: /[a-z]/.test(password) },
    { label: "A number", ok: /\d/.test(password) },
    { label: "A symbol", ok: /[^A-Za-z0-9]/.test(password) },
  ];
  const matches = confirm.length > 0 && confirm === password;
  const canSubmit = rules.every((r) => r.ok) && matches;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
    
      await api.post("/api/Auth/register", {
        username,
        email,
        password,
        confirmPassword: confirm,
      });

     
      const res = await api.post("/api/Auth/login", { email, password });
      localStorage.setItem("accessToken", res.data.accessToken);
      localStorage.setItem("refreshToken", res.data.refreshToken);
      router.push("/dashboard");
    } catch (err) {
      setError(getErrorMessage(err, "Could not create the account. Please check your details."));
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell
      title="Create account"
      subtitle="Join TaskPRO in a few seconds"
      footer={
        <>
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-white underline-offset-4 hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <AuthField label="Username" icon={User} value={username} onChange={setUsername} placeholder="Your name" autoComplete="username" />
        <AuthField label="Email" icon={Mail} type="email" value={email} onChange={setEmail} placeholder="you@example.com" autoComplete="email" />
        <AuthField label="Password" icon={Lock} type="password" value={password} onChange={setPassword} placeholder="Create a password" autoComplete="new-password" />

      
        <div className="flex flex-wrap gap-2">
          {rules.map((r) => (
            <span
              key={r.label}
              className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium backdrop-blur-md transition-all duration-300 ${
                r.ok
                  ? "border-emerald-300/40 bg-emerald-400/20 text-emerald-100"
                  : "border-white/15 bg-white/5 text-white/45"
              }`}
            >
              <Check size={11} className={r.ok ? "opacity-100" : "opacity-30"} />
              {r.label}
            </span>
          ))}
        </div>

        <AuthField label="Confirm password" icon={Lock} type="password" value={confirm} onChange={setConfirm} placeholder="Type it again" autoComplete="new-password" />
        {confirm.length > 0 && !matches && <p className="-mt-2 pl-1 text-xs text-red-200">Passwords do not match yet.</p>}

        {error && (
          <p role="alert" className="rounded-2xl border border-red-300/30 bg-red-500/20 px-4 py-3 text-sm text-red-100 backdrop-blur-md">
            {error}
          </p>
        )}

        <AuthButton loading={loading} disabled={!canSubmit}>
          {loading ? "Creating account..." : "Create account"}
        </AuthButton>
      </form>
    </AuthShell>
  );
}