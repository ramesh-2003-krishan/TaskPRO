"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, Mail } from "lucide-react";
import api from "@/lib/api";
import { getErrorMessage } from "@/lib/apiError";
import AuthShell from "@/components/auth/AuthShell";
import { AuthButton, AuthField } from "@/components/auth/AuthControls";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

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
      setError(getErrorMessage(err, "Login failed. Check your email and password."));
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to continue to TaskPRO"
      footer={
        <>
          New here?{" "}
          <Link href="/signup" className="font-medium text-white underline-offset-4 hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <AuthField label="Email" icon={Mail} type="email" value={email} onChange={setEmail} placeholder="you@example.com" autoComplete="email" />
        <AuthField label="Password" icon={Lock} type="password" value={password} onChange={setPassword} placeholder="Your password" autoComplete="current-password" />

        {error && (
          <p role="alert" className="rounded-2xl border border-red-300/30 bg-red-500/20 px-4 py-3 text-sm text-red-100 backdrop-blur-md">
            {error}
          </p>
        )}

        <AuthButton loading={loading}>{loading ? "Signing in..." : "Sign in"}</AuthButton>
      </form>
    </AuthShell>
  );
}