"use client";

import { useRef, useState } from "react";
import {
  Bell,
  Camera,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Globe,
  KeyRound,
  Laptop,
  Lock,
  LogOut,
  Palette,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Trash2,
  User,
} from "lucide-react";
import LiquidGlassCard from "@/components/dashboard/LiquidGlassCard";

const inputCls =
  "w-full rounded-2xl border border-white/20 bg-white/[0.08] px-4 py-2.5 text-sm text-white shadow-[inset_0_2px_6px_rgba(0,0,0,0.28),inset_0_-1px_0_rgba(255,255,255,0.14)] outline-none backdrop-blur-md transition placeholder:text-white/40 focus:border-white/45 focus:bg-white/[0.14] focus:ring-4 focus:ring-white/10";

const tabs = [
  {
    id: "profile",
    label: "Profile",
    subtitle: "Avatar, bio & details",
    icon: User,
    tone: "linear-gradient(155deg, rgba(255,255,255,0.42), rgba(99,102,241,0.8))",
  },
  {
    id: "notifications",
    label: "Notifications",
    subtitle: "Alerts & quiet hours",
    icon: Bell,
    tone: "linear-gradient(155deg, rgba(255,255,255,0.42), rgba(56,189,248,0.8))",
  },
  {
    id: "appearance",
    label: "Appearance",
    subtitle: "Accent, glass & layout",
    icon: Palette,
    tone: "linear-gradient(155deg, rgba(255,255,255,0.42), rgba(236,72,153,0.8))",
  },
  {
    id: "workspace",
    label: "Workspace",
    subtitle: "Defaults & preferences",
    icon: SlidersHorizontal,
    tone: "linear-gradient(155deg, rgba(255,255,255,0.42), rgba(245,158,11,0.8))",
  },
  {
    id: "security",
    label: "Security",
    subtitle: "Password, 2FA & sessions",
    icon: ShieldCheck,
    tone: "linear-gradient(155deg, rgba(255,255,255,0.42), rgba(34,197,94,0.8))",
  },
] as const;

type TabId = (typeof tabs)[number]["id"];

const accents = [
  { name: "Indigo", value: "#6366f1" },
  { name: "Cyan", value: "#06b6d4" },
  { name: "Emerald", value: "#22c55e" },
  { name: "Amber", value: "#f59e0b" },
  { name: "Pink", value: "#ec4899" },
  { name: "Violet", value: "#a855f7" },
];

const initialSessions = [
  {
    id: "s1",
    device: "Windows Desktop · Chrome",
    location: "Colombo, Sri Lanka",
    lastActive: "Active now",
    current: true,
    type: "desktop" as const,
  },
  {
    id: "s2",
    device: "iPhone 16 Pro · TaskPRO iOS",
    location: "Colombo, Sri Lanka",
    lastActive: "14 mins ago",
    current: false,
    type: "mobile" as const,
  },
  {
    id: "s3",
    device: "MacBook Pro · Safari",
    location: "Kandy, Sri Lanka",
    lastActive: "2 days ago",
    current: false,
    type: "desktop" as const,
  },
];

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block pl-1 text-[11px] font-semibold uppercase tracking-wider text-white/60">
        {label}
      </span>
      {children}
      {error && <span className="mt-1.5 block pl-1 text-xs text-rose-300">{error}</span>}
    </label>
  );
}

function Switch({
  on,
  onChange,
  label,
}: {
  on: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => onChange(!on)}
      className={`relative h-7 w-12.5 shrink-0 rounded-full border transition-all duration-300 ${
        on
          ? "border-white/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_0_16px_rgba(99,102,241,0.55)]"
          : "border-white/20 bg-white/10 shadow-[inset_0_2px_5px_rgba(0,0,0,0.35)]"
      }`}
      style={
        on
          ? {
              background: "linear-gradient(135deg, rgba(129,140,248,0.95), rgba(56,189,248,0.85))",
            }
          : undefined
      }
    >
      <span
        className={`absolute left-0.5 top-0.5 h-5.5 w-5.5 rounded-full bg-white shadow-[0_2px_8px_rgba(0,0,0,0.45)] transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
          on ? "translate-x-5.5" : "translate-x-0"
        }`}
      />
    </button>
  );
}

function ToggleRow({
  title,
  description,
  on,
  onChange,
}: {
  title: string;
  description: string;
  on: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-6 rounded-2xl border border-white/15 bg-white/[0.05] px-4 py-3.5 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] transition-all duration-200 hover:border-white/25 hover:bg-white/[0.09]">
      <div>
        <div className="text-sm font-medium text-white">{title}</div>
        <div className="mt-0.5 text-xs text-white/55">{description}</div>
      </div>
      <Switch on={on} onChange={onChange} label={title} />
    </div>
  );
}

function PrimaryGlassButton({
  onClick,
  children,
  type = "button",
}: {
  onClick?: () => void;
  children: React.ReactNode;
  type?: "button" | "submit";
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full border border-white/35 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:brightness-110 active:scale-[0.96]"
      style={{
        background: "linear-gradient(180deg, rgba(129,140,248,0.92), rgba(99,102,241,0.82))",
        boxShadow:
          "inset 0 1.5px 0 rgba(255,255,255,0.62), inset 0 -2px 6px rgba(0,0,0,0.22), 0 12px 28px -8px rgba(99,102,241,0.85)",
      }}
    >
      <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-shine bg-gradient-to-r from-transparent via-white/35 to-transparent motion-reduce:hidden" />
      <span className="relative flex items-center gap-2">{children}</span>
    </button>
  );
}

function getPasswordStrength(value: string) {
  let score = 0;
  if (value.length >= 8) score += 1;
  if (/[A-Z]/.test(value)) score += 1;
  if (/[0-9]/.test(value)) score += 1;
  if (/[^A-Za-z0-9]/.test(value)) score += 1;
  if (score <= 1) return { score, label: "Weak", color: "from-rose-500 to-rose-400" };
  if (score === 2) return { score, label: "Fair", color: "from-amber-500 to-yellow-400" };
  if (score === 3) return { score, label: "Good", color: "from-cyan-500 to-indigo-400" };
  return { score, label: "Strong", color: "from-emerald-500 to-teal-300" };
}

export default function SettingsPage() {
  const [tab, setTab] = useState<TabId>("profile");
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const [profile, setProfile] = useState({
    name: "Alex Park",
    email: "alex.park@example.com",
    role: "Product Designer",
    location: "Colombo, LK",
    timezone: "Asia/Colombo",
    bio: "Designing clean productivity experiences and high-velocity team workflows.",
    avatarUrl: "",
  });

  const [notify, setNotify] = useState({
    assigned: true,
    comments: true,
    due: true,
    digest: false,
    push: true,
    sound: true,
    quietHours: false,
    quietStart: "22:00",
    quietEnd: "07:00",
  });

  const [accent, setAccent] = useState("#6366f1");
  const [glassStyle, setGlassStyle] = useState<"liquid" | "frosted" | "minimal">("liquid");
  const [compact, setCompact] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const [workspace, setWorkspace] = useState({
    defaultView: "Dashboard",
    weekStart: "Monday",
    dateFormat: "YYYY-MM-DD",
    autoArchive: true,
    smartSuggestions: true,
  });

  const [pw, setPw] = useState({ current: "", next: "", confirm: "" });
  const [showPw, setShowPw] = useState({ current: false, next: false, confirm: false });
  const [pwErrors, setPwErrors] = useState<Partial<Record<keyof typeof pw, string>>>({});
  const [twoFactor, setTwoFactor] = useState(true);
  const [sessions, setSessions] = useState(initialSessions);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleteText, setDeleteText] = useState("");

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2400);
  };

  const pickAccent = (value: string) => {
    setAccent(value);
    document.documentElement.style.setProperty("--accent", value);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setProfile((prev) => ({ ...prev, avatarUrl: reader.result as string }));
        showToast("Profile photo updated");
      }
    };
    reader.readAsDataURL(file);
  };

  const savePassword = () => {
    const errors: typeof pwErrors = {};
    if (!pw.current) errors.current = "Required";
    if (pw.next.length < 8) errors.next = "Use at least 8 characters";
    if (pw.confirm !== pw.next) errors.confirm = "Passwords do not match";
    setPwErrors(errors);
    if (Object.keys(errors).length === 0) {
      setPw({ current: "", next: "", confirm: "" });
      showToast("Password updated");
    }
  };

  const revokeSession = (id: string) => {
    setSessions((prev) => prev.filter((s) => s.id !== id));
    showToast("Session revoked");
  };

  const initials = profile.name
    .split(" ")
    .filter(Boolean)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const filteredTabs = search.trim()
    ? tabs.filter(
        (t) =>
          t.label.toLowerCase().includes(search.toLowerCase()) ||
          t.subtitle.toLowerCase().includes(search.toLowerCase()),
      )
    : tabs;

  const strength = getPasswordStrength(pw.next);

  return (
    <div className="relative -m-6 min-h-[calc(100%+3rem)] overflow-x-clip bg-[#070614] p-6 text-white">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-[10%] -top-[8%] h-[36rem] w-[36rem] animate-liquid-a bg-gradient-to-br from-indigo-500/70 via-violet-500/60 to-fuchsia-500/65 opacity-65 blur-[110px] motion-reduce:animate-none" />
        <div className="absolute -right-[8%] top-[18%] h-[34rem] w-[34rem] animate-liquid-b bg-gradient-to-tr from-cyan-400/65 via-sky-500/60 to-blue-600/70 opacity-60 blur-[110px] motion-reduce:animate-none" />
        <div className="absolute bottom-[6%] left-[24%] h-[32rem] w-[32rem] animate-liquid-c bg-gradient-to-br from-fuchsia-500/55 via-pink-500/50 to-amber-400/45 opacity-50 blur-[115px] motion-reduce:animate-none" />
        <div className="absolute -bottom-[10%] right-[10%] h-[28rem] w-[28rem] animate-liquid-a bg-gradient-to-tl from-indigo-500/60 to-cyan-400/55 opacity-50 blur-[110px] motion-reduce:animate-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.06),transparent_60%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl space-y-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-300/30 bg-indigo-400/15 px-3 py-1 text-indigo-100 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]">
              <Sparkles size={13} />
              <span className="text-[11px] font-semibold uppercase tracking-widest">
                Workspace / Settings
              </span>
            </div>
            <h1 className="font-display text-3xl font-bold tracking-tight text-white">Settings</h1>
            <p className="mt-1 text-sm text-white/60">
              Personalize your profile, notifications, glass theme, workspace, and security.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex h-10 w-full items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.08] px-4 shadow-[inset_0_2px_6px_rgba(0,0,0,0.28),inset_0_-1px_0_rgba(255,255,255,0.16)] backdrop-blur-xl transition-all focus-within:border-white/45 focus-within:bg-white/[0.14] focus-within:ring-4 focus-within:ring-white/10 sm:w-64">
              <Search size={14} className="shrink-0 text-white/55" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter settings..."
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/45"
              />
            </div>

            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-400/15 px-3.5 py-2 text-xs font-semibold text-emerald-100 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]">
              <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_8px_rgba(110,231,183,0.95)]" />
              Pro Plan
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[270px_minmax(0,1fr)]">
          <div className="space-y-4">
            <LiquidGlassCard
              className="p-4"
              interactive={false}
              glowColor="radial-gradient(circle, rgba(99,102,241,0.45) 0%, transparent 70%)"
            >
              <div className="flex items-center gap-3.5">
                {profile.avatarUrl ? (
                  <div
                    className="h-12 w-12 shrink-0 rounded-full border border-white/35 bg-cover bg-center shadow-[0_10px_24px_-8px_rgba(0,0,0,0.65)]"
                    style={{ backgroundImage: `url(${profile.avatarUrl})` }}
                  />
                ) : (
                  <span
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/35 font-display text-base font-bold text-white"
                    style={{
                      background:
                        "linear-gradient(155deg, rgba(255,255,255,0.42), rgba(99,102,241,0.85))",
                      boxShadow:
                        "inset 0 1.5px 0 rgba(255,255,255,0.7), 0 10px 24px -8px rgba(99,102,241,0.85)",
                    }}
                  >
                    {initials || "AP"}
                  </span>
                )}
                <div className="min-w-0">
                  <div className="truncate font-display text-sm font-semibold text-white">
                    {profile.name}
                  </div>
                  <div className="truncate text-xs text-white/55">{profile.role}</div>
                  <div className="mt-1 inline-flex items-center gap-1.5 text-[11px] text-emerald-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_6px_rgba(110,231,183,0.95)]" />
                    Online
                  </div>
                </div>
              </div>
            </LiquidGlassCard>

            <LiquidGlassCard className="p-2.5" interactive={false}>
              <nav className="flex gap-1.5 overflow-x-auto lg:flex-col">
                {filteredTabs.map(({ id, label, subtitle, icon: Icon, tone }) => {
                  const active = tab === id;
                  return (
                    <button
                      key={id}
                      onClick={() => setTab(id)}
                      className={`flex shrink-0 items-center gap-3 rounded-2xl border px-3 py-2.5 text-left transition-all duration-200 ${
                        active
                          ? "border-white/30 text-white"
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
                      <span
                        className="flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-[0.75rem] border border-white/30 text-white"
                        style={{
                          background: active ? tone : "rgba(255,255,255,0.08)",
                          boxShadow: active ? "inset 0 1px 0 rgba(255,255,255,0.65)" : undefined,
                        }}
                      >
                        <Icon size={15} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-medium leading-tight">{label}</span>
                        <span className="hidden text-[11px] text-white/50 lg:block">
                          {subtitle}
                        </span>
                      </span>
                    </button>
                  );
                })}
                {filteredTabs.length === 0 && (
                  <p className="px-3 py-4 text-center text-xs text-white/50">No matching section</p>
                )}
              </nav>
            </LiquidGlassCard>
          </div>

          <LiquidGlassCard
            as="section"
            className="p-6 md:p-7"
            interactive={false}
            glowColor="radial-gradient(circle, rgba(99,102,241,0.45) 0%, transparent 70%)"
          >
            {tab === "profile" && (
              <div className="space-y-6">
                <div className="flex items-start justify-between gap-4 border-b border-white/12 pb-5">
                  <div>
                    <h2 className="font-display text-xl font-bold text-white">Profile Details</h2>
                    <p className="mt-1 text-xs text-white/60">
                      Update your personal information and how your team sees you.
                    </p>
                  </div>
                  <span className="rounded-full border border-white/20 bg-white/[0.08] px-3 py-1 text-xs font-medium text-white/75 backdrop-blur-md">
                    Public Profile
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-5 rounded-2xl border border-white/15 bg-white/[0.05] p-4 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]">
                  {profile.avatarUrl ? (
                    <div
                      className="h-18 w-18 shrink-0 rounded-full border-2 border-white/40 bg-cover bg-center shadow-[0_12px_28px_-8px_rgba(0,0,0,0.65)]"
                      style={{ backgroundImage: `url(${profile.avatarUrl})` }}
                    />
                  ) : (
                    <span
                      className="flex h-18 w-18 shrink-0 items-center justify-center rounded-full border border-white/35 font-display text-2xl font-bold text-white"
                      style={{
                        background:
                          "linear-gradient(155deg, rgba(255,255,255,0.45), rgba(99,102,241,0.85))",
                        boxShadow:
                          "inset 0 1.5px 0 rgba(255,255,255,0.7), 0 12px 28px -8px rgba(99,102,241,0.85)",
                      }}
                    >
                      {initials || "AP"}
                    </span>
                  )}

                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <input
                        ref={fileRef}
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        className="hidden"
                      />
                      <button
                        type="button"
                        onClick={() => fileRef.current?.click()}
                        className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] transition-all hover:border-white/45 hover:bg-white/20 active:scale-95"
                      >
                        <Camera size={14} />
                        Change photo
                      </button>
                      {profile.avatarUrl && (
                        <button
                          type="button"
                          onClick={() => setProfile({ ...profile, avatarUrl: "" })}
                          className="rounded-full border border-rose-300/30 bg-rose-400/15 px-3.5 py-2 text-xs font-medium text-rose-100 transition-all hover:bg-rose-400/25 active:scale-95"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                    <p className="mt-2 text-xs text-white/50">JPG, PNG, or WebP up to 2 MB.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="Full name">
                    <input
                      className={inputCls}
                      value={profile.name}
                      onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    />
                  </Field>
                  <Field label="Email address">
                    <input
                      type="email"
                      className={inputCls}
                      value={profile.email}
                      onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    />
                  </Field>
                  <Field label="Job title">
                    <input
                      className={inputCls}
                      value={profile.role}
                      onChange={(e) => setProfile({ ...profile, role: e.target.value })}
                    />
                  </Field>
                  <Field label="Location">
                    <input
                      className={inputCls}
                      value={profile.location}
                      onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                    />
                  </Field>
                  <Field label="Time zone">
                    <select
                      className={`${inputCls} scheme-dark`}
                      value={profile.timezone}
                      onChange={(e) => setProfile({ ...profile, timezone: e.target.value })}
                    >
                      {[
                        "Asia/Colombo",
                        "Europe/London",
                        "America/New_York",
                        "America/Los_Angeles",
                        "Asia/Tokyo",
                      ].map((z) => (
                        <option key={z} value={z} className="bg-[#121124] text-white">
                          {z}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>

                <Field label="Bio">
                  <textarea
                    rows={3}
                    className={`${inputCls} resize-none`}
                    value={profile.bio}
                    onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                  />
                </Field>

                <div className="flex items-center justify-end gap-3 border-t border-white/12 pt-5">
                  <PrimaryGlassButton onClick={() => showToast("Profile saved")}>
                    <Check size={15} />
                    Save changes
                  </PrimaryGlassButton>
                </div>
              </div>
            )}

            {tab === "notifications" && (
              <div className="space-y-6">
                <div className="border-b border-white/12 pb-5">
                  <h2 className="font-display text-xl font-bold text-white">Notifications</h2>
                  <p className="mt-1 text-xs text-white/60">
                    Choose which events notify you and configure quiet hours.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="pl-1 text-[11px] font-semibold uppercase tracking-wider text-white/50">
                    Activity Alerts
                  </div>
                  <ToggleRow
                    title="Task assigned to me"
                    description="Get alerted immediately when someone assigns you a task."
                    on={notify.assigned}
                    onChange={(v) => setNotify({ ...notify, assigned: v })}
                  />
                  <ToggleRow
                    title="Comments & mentions"
                    description="Notify when teammates reply or mention you in a thread."
                    on={notify.comments}
                    onChange={(v) => setNotify({ ...notify, comments: v })}
                  />
                  <ToggleRow
                    title="Due date reminders"
                    description="Receive a reminder 24 hours before a task deadline."
                    on={notify.due}
                    onChange={(v) => setNotify({ ...notify, due: v })}
                  />
                  <ToggleRow
                    title="Weekly progress digest"
                    description="Summary of completed milestones delivered every Monday."
                    on={notify.digest}
                    onChange={(v) => setNotify({ ...notify, digest: v })}
                  />
                </div>

                <div className="space-y-3">
                  <div className="pl-1 text-[11px] font-semibold uppercase tracking-wider text-white/50">
                    Delivery & Focus
                  </div>
                  <ToggleRow
                    title="Desktop push notifications"
                    description="Show native OS banners even when TaskPRO is minimized."
                    on={notify.push}
                    onChange={(v) => setNotify({ ...notify, push: v })}
                  />
                  <ToggleRow
                    title="Notification chime"
                    description="Play a subtle glass chime for high-priority alerts."
                    on={notify.sound}
                    onChange={(v) => setNotify({ ...notify, sound: v })}
                  />
                  <ToggleRow
                    title="Quiet hours"
                    description="Mute non-urgent alerts automatically during off-hours."
                    on={notify.quietHours}
                    onChange={(v) => setNotify({ ...notify, quietHours: v })}
                  />

                  {notify.quietHours && (
                    <div className="grid grid-cols-2 gap-4 rounded-2xl border border-white/15 bg-white/[0.04] p-4">
                      <Field label="Start time">
                        <input
                          type="time"
                          className={`${inputCls} scheme-dark`}
                          value={notify.quietStart}
                          onChange={(e) => setNotify({ ...notify, quietStart: e.target.value })}
                        />
                      </Field>
                      <Field label="End time">
                        <input
                          type="time"
                          className={`${inputCls} scheme-dark`}
                          value={notify.quietEnd}
                          onChange={(e) => setNotify({ ...notify, quietEnd: e.target.value })}
                        />
                      </Field>
                    </div>
                  )}
                </div>

                <div className="flex justify-end border-t border-white/12 pt-5">
                  <PrimaryGlassButton onClick={() => showToast("Notification settings saved")}>
                    <Check size={15} />
                    Save changes
                  </PrimaryGlassButton>
                </div>
              </div>
            )}

            {tab === "appearance" && (
              <div className="space-y-6">
                <div className="border-b border-white/12 pb-5">
                  <h2 className="font-display text-xl font-bold text-white">Appearance</h2>
                  <p className="mt-1 text-xs text-white/60">
                    Customize accent highlights, liquid glass depth, and interface density.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/15 bg-white/[0.05] p-5 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]">
                  <div className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-white/60">
                    Accent colour
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {accents.map((a) => {
                      const selected = accent === a.value;
                      return (
                        <button
                          key={a.value}
                          onClick={() => pickAccent(a.value)}
                          aria-label={a.name}
                          title={a.name}
                          className={`flex h-11 w-11 items-center justify-center rounded-full border-2 transition-all duration-200 hover:scale-110 active:scale-95 ${
                            selected ? "border-white scale-105" : "border-white/25"
                          }`}
                          style={{
                            background: `linear-gradient(155deg, rgba(255,255,255,0.35), ${a.value})`,
                            boxShadow: selected
                              ? `inset 0 1.5px 0 rgba(255,255,255,0.7), 0 0 22px ${a.value}`
                              : "inset 0 1.5px 0 rgba(255,255,255,0.5)",
                          }}
                        >
                          {selected && <Check size={16} className="text-white" />}
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-3 text-xs text-white/55">
                    Applies immediately across highlights and interactive controls.
                  </p>
                </div>

                <div>
                  <div className="mb-3 pl-1 text-[11px] font-semibold uppercase tracking-wider text-white/60">
                    Glass Surface Material
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {(
                      [
                        {
                          id: "liquid",
                          label: "Liquid Glass",
                          desc: "Specular bevels & ambient refraction",
                        },
                        {
                          id: "frosted",
                          label: "Frosted Blur",
                          desc: "Soft translucent satin surface",
                        },
                        {
                          id: "minimal",
                          label: "Obsidian Clear",
                          desc: "High-contrast dark clarity",
                        },
                      ] as const
                    ).map((option) => {
                      const active = glassStyle === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => setGlassStyle(option.id)}
                          className={`rounded-2xl border p-4 text-left transition-all duration-200 ${
                            active
                              ? "border-white/40 bg-white/[0.14] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_12px_28px_-12px_rgba(99,102,241,0.65)]"
                              : "border-white/15 bg-white/[0.04] hover:border-white/25 hover:bg-white/[0.08]"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-semibold text-white">{option.label}</span>
                            {active && (
                              <span
                                className="flex h-5 w-5 items-center justify-center rounded-full text-white"
                                style={{ backgroundColor: accent }}
                              >
                                <Check size={12} />
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-xs text-white/55">{option.desc}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-3">
                  <ToggleRow
                    title="Compact mode"
                    description="Tighter row spacing in task lists, boards, and tables."
                    on={compact}
                    onChange={setCompact}
                  />
                  <ToggleRow
                    title="Reduce motion"
                    description="Minimize ambient liquid orb movement and spring animations."
                    on={reducedMotion}
                    onChange={setReducedMotion}
                  />
                </div>

                <div className="flex justify-end border-t border-white/12 pt-5">
                  <PrimaryGlassButton onClick={() => showToast("Appearance saved")}>
                    <Check size={15} />
                    Save changes
                  </PrimaryGlassButton>
                </div>
              </div>
            )}

            {tab === "workspace" && (
              <div className="space-y-6">
                <div className="border-b border-white/12 pb-5">
                  <h2 className="font-display text-xl font-bold text-white">Workspace Preferences</h2>
                  <p className="mt-1 text-xs text-white/60">
                    Configure default views, calendar formatting, and workflow automation.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <Field label="Default landing view">
                    <select
                      className={`${inputCls} scheme-dark`}
                      value={workspace.defaultView}
                      onChange={(e) =>
                        setWorkspace({ ...workspace, defaultView: e.target.value })
                      }
                    >
                      {["Dashboard", "My Tasks", "Board", "Calendar"].map((v) => (
                        <option key={v} value={v} className="bg-[#121124] text-white">
                          {v}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field label="Week starts on">
                    <select
                      className={`${inputCls} scheme-dark`}
                      value={workspace.weekStart}
                      onChange={(e) => setWorkspace({ ...workspace, weekStart: e.target.value })}
                    >
                      {["Monday", "Sunday", "Saturday"].map((d) => (
                        <option key={d} value={d} className="bg-[#121124] text-white">
                          {d}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field label="Date format">
                    <select
                      className={`${inputCls} scheme-dark`}
                      value={workspace.dateFormat}
                      onChange={(e) => setWorkspace({ ...workspace, dateFormat: e.target.value })}
                    >
                      {["YYYY-MM-DD", "DD/MM/YYYY", "MM/DD/YYYY"].map((f) => (
                        <option key={f} value={f} className="bg-[#121124] text-white">
                          {f}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>

                <div className="space-y-3">
                  <ToggleRow
                    title="Auto-archive completed tasks"
                    description="Move finished tasks to archive after 30 days."
                    on={workspace.autoArchive}
                    onChange={(v) => setWorkspace({ ...workspace, autoArchive: v })}
                  />
                  <ToggleRow
                    title="Smart priority highlights"
                    description="Automatically surface overdue and high-priority items first."
                    on={workspace.smartSuggestions}
                    onChange={(v) => setWorkspace({ ...workspace, smartSuggestions: v })}
                  />
                </div>

                <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/15 bg-white/[0.05] px-4 py-3.5 backdrop-blur-md">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-cyan-200">
                      <Globe size={16} />
                    </span>
                    <div>
                      <div className="text-sm font-medium text-white">Workspace Region</div>
                      <div className="text-xs text-white/55">
                        Synced automatically with {profile.timezone}
                      </div>
                    </div>
                  </div>
                  <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white/80">
                    Auto
                  </span>
                </div>

                <div className="flex justify-end border-t border-white/12 pt-5">
                  <PrimaryGlassButton onClick={() => showToast("Workspace preferences saved")}>
                    <Check size={15} />
                    Save changes
                  </PrimaryGlassButton>
                </div>
              </div>
            )}

            {tab === "security" && (
              <div className="space-y-7">
                <div className="border-b border-white/12 pb-5">
                  <h2 className="font-display text-xl font-bold text-white">Security & Access</h2>
                  <p className="mt-1 text-xs text-white/60">
                    Manage your password, two-factor authentication, and active devices.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-white">
                    <KeyRound size={16} className="text-indigo-300" />
                    Change Password
                  </div>

                  <Field label="Current password" error={pwErrors.current}>
                    <div className="relative">
                      <input
                        type={showPw.current ? "text" : "password"}
                        className={`${inputCls} pr-11`}
                        value={pw.current}
                        onChange={(e) => setPw({ ...pw, current: e.target.value })}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPw({ ...showPw, current: !showPw.current })}
                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-white/50 hover:bg-white/10 hover:text-white"
                      >
                        {showPw.current ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                    </div>
                  </Field>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field label="New password" error={pwErrors.next}>
                      <div className="relative">
                        <input
                          type={showPw.next ? "text" : "password"}
                          className={`${inputCls} pr-11`}
                          value={pw.next}
                          onChange={(e) => setPw({ ...pw, next: e.target.value })}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPw({ ...showPw, next: !showPw.next })}
                          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-white/50 hover:bg-white/10 hover:text-white"
                        >
                          {showPw.next ? <EyeOff size={15} /> : <Eye size={15} />}
                        </button>
                      </div>
                    </Field>

                    <Field label="Confirm new password" error={pwErrors.confirm}>
                      <div className="relative">
                        <input
                          type={showPw.confirm ? "text" : "password"}
                          className={`${inputCls} pr-11`}
                          value={pw.confirm}
                          onChange={(e) => setPw({ ...pw, confirm: e.target.value })}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPw({ ...showPw, confirm: !showPw.confirm })}
                          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-white/50 hover:bg-white/10 hover:text-white"
                        >
                          {showPw.confirm ? <EyeOff size={15} /> : <Eye size={15} />}
                        </button>
                      </div>
                    </Field>
                  </div>

                  {pw.next.length > 0 && (
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-white/55">Password strength</span>
                        <span className="font-semibold text-white">{strength.label}</span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r transition-all duration-300 ${strength.color}`}
                          style={{ width: `${(strength.score / 4) * 100}%` }}
                        />
                      </div>
                    </div>
                  )}

                  <div className="flex justify-end">
                    <PrimaryGlassButton onClick={savePassword}>
                      <Lock size={14} />
                      Update password
                    </PrimaryGlassButton>
                  </div>
                </div>

                <div className="space-y-3 border-t border-white/12 pt-6">
                  <ToggleRow
                    title="Two-factor authentication (2FA)"
                    description="Protect your account with an authenticator app verification code."
                    on={twoFactor}
                    onChange={(v) => {
                      setTwoFactor(v);
                      showToast(v ? "2FA enabled" : "2FA disabled");
                    }}
                  />
                </div>

                <div className="space-y-3 border-t border-white/12 pt-6">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-white">Active Sessions</span>
                    <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-xs text-white/75">
                      {sessions.length} devices
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {sessions.map((s) => (
                      <div
                        key={s.id}
                        className="flex items-center justify-between gap-4 rounded-2xl border border-white/15 bg-white/[0.05] px-4 py-3 backdrop-blur-md"
                      >
                        <div className="flex items-center gap-3">
                          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white/80">
                            {s.type === "mobile" ? <Smartphone size={16} /> : <Laptop size={16} />}
                          </span>
                          <div>
                            <div className="flex items-center gap-2 text-sm font-medium text-white">
                              {s.device}
                              {s.current && (
                                <span className="rounded-full border border-emerald-300/35 bg-emerald-400/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-100">
                                  Current
                                </span>
                              )}
                            </div>
                            <div className="text-xs text-white/50">
                              {s.location} · {s.lastActive}
                            </div>
                          </div>
                        </div>

                        {!s.current && (
                          <button
                            type="button"
                            onClick={() => revokeSession(s.id)}
                            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.08] px-3 py-1.5 text-xs font-medium text-white/80 transition-all hover:border-rose-300/40 hover:bg-rose-400/15 hover:text-rose-100 active:scale-95"
                          >
                            <LogOut size={12} />
                            Revoke
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-rose-300/30 bg-rose-500/10 p-5 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]">
                  <div className="flex items-center gap-2 font-display text-base font-semibold text-rose-200">
                    <Trash2 size={16} />
                    Delete Account
                  </div>
                  <p className="mt-1 text-xs text-white/60">
                    Permanently removes your profile, tasks, and workspace data. This action cannot
                    be undone.
                  </p>

                  {!confirmDelete ? (
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(true)}
                      className="mt-4 rounded-full border border-rose-300/40 bg-rose-400/20 px-4 py-2 text-xs font-semibold text-rose-100 backdrop-blur-md transition-all hover:bg-rose-400/30 active:scale-95"
                    >
                      Delete my account
                    </button>
                  ) : (
                    <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                      <input
                        className={inputCls}
                        placeholder='Type "DELETE" to confirm'
                        value={deleteText}
                        onChange={(e) => setDeleteText(e.target.value)}
                      />
                      <button
                        type="button"
                        disabled={deleteText !== "DELETE"}
                        onClick={() =>
                          showToast("Account deletion needs the API (not connected yet)")
                        }
                        className="shrink-0 rounded-full border border-rose-300/45 bg-rose-500/50 px-5 py-2 text-xs font-semibold text-white transition-all enabled:hover:bg-rose-500/70 enabled:active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        Confirm delete
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </LiquidGlassCard>
        </div>
      </div>

      {toast && (
        <div
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-full border border-white/30 px-4 py-2.5 text-sm font-medium text-white transition-all duration-300 starting:translate-y-3 starting:opacity-0"
          style={{
            background: "linear-gradient(145deg, rgba(24,23,46,0.92), rgba(14,13,30,0.86))",
            backdropFilter: "blur(28px) saturate(190%)",
            WebkitBackdropFilter: "blur(28px) saturate(190%)",
            boxShadow:
              "inset 0 1px 0 rgba(255,255,255,0.45), 0 20px 45px -12px rgba(0,0,0,0.75)",
          }}
        >
          <CheckCircle2 size={16} className="text-emerald-300" />
          {toast}
        </div>
      )}
    </div>
  );
}
