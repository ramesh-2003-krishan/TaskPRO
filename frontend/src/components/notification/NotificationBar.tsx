"use client";

import { useState } from "react";
import {
  Bell,
  CheckCheck,
  Clock3,
  Info,
  TriangleAlert,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

export type NotificationType =
  | "general"
  | "info"
  | "success"
  | "warning"
  | "error"
  | "attendance"
  | "grade"
  | string;

export type NotificationItem = {
  id: string;
  title: string;
  message: string;
  type?: NotificationType;
  isRead: boolean;
  createdAt: string;
};

const sampleNotifications: NotificationItem[] = [
  {
    id: "sample-task-assigned",
    title: "New task assigned",
    message: "You were assigned 'Review project requirements'.",
    type: "info",
    isRead: false,
    createdAt: "2026-11-16T09:30:00Z",
  },
  {
    id: "sample-task-due",
    title: "Task due soon",
    message: "'Prepare the sprint update' is due tomorrow.",
    type: "warning",
    isRead: false,
    createdAt: "2026-11-16T08:15:00Z",
  },
  {
    id: "sample-task-completed",
    title: "Task completed",
    message: "'Update onboarding checklist' was marked as complete.",
    type: "success",
    isRead: true,
    createdAt: "2026-11-15T16:45:00Z",
  },
];

type Props = {
  initialItems?: NotificationItem[];
};

const typeClasses: Partial<Record<string, string>> = {
  general: "border-white/25 bg-white/10 text-white/80",
  info: "border-cyan-300/35 bg-cyan-400/15 text-cyan-100",
  success: "border-emerald-300/35 bg-emerald-400/15 text-emerald-100",
  warning: "border-amber-300/35 bg-amber-400/15 text-amber-100",
  error: "border-rose-300/35 bg-rose-400/15 text-rose-100",
};

const typeIcons: Partial<Record<string, typeof Info>> = {
  general: Info,
  info: Info,
  success: CheckCircle2,
  warning: TriangleAlert,
  error: AlertCircle,
};

export default function NotificationsPanel({ initialItems = sampleNotifications }: Props) {
  const [items, setItems] = useState<NotificationItem[]>(initialItems);
  const [actionError, setActionError] = useState("");
  const [locale] = useState<"en" | "ar" | "fr">(() => {
    if (typeof document === "undefined") return "en";
    const documentLocale = document.documentElement.lang.split("-")[0];
    if (documentLocale === "en" || documentLocale === "ar" || documentLocale === "fr") {
      return documentLocale;
    }
    return "en";
  });

  const labels = {
    en: {
      title: "Notifications",
      unread: "unread",
      allRead: "Mark all read",
      empty: "No notifications yet",
      caughtUp: "You are all caught up for now.",
      new: "New",
      markRead: "Mark read",
      general: "General",
      attendance: "Attendance",
      grade: "Grade",
      info: "Information",
      success: "Success",
      warning: "Warning",
      error: "Error",
      failed: "Could not update notifications. Please try again.",
    },
    ar: {
      title: "الإشعارات",
      unread: "غير مقروء",
      allRead: "تحديد الكل كمقروء",
      empty: "لا توجد إشعارات بعد",
      caughtUp: "لا توجد إشعارات جديدة حالياً.",
      new: "جديد",
      markRead: "تحديد كمقروء",
      general: "عام",
      attendance: "الحضور",
      grade: "الدرجات",
      info: "معلومات",
      success: "نجاح",
      warning: "تنبيه",
      error: "خطأ",
      failed: "تعذر تحديث الإشعارات. حاول مرة أخرى.",
    },
    fr: {
      title: "Notifications",
      unread: "non lues",
      allRead: "Tout marquer comme lu",
      empty: "Aucune notification",
      caughtUp: "Vous êtes à jour pour le moment.",
      new: "Nouveau",
      markRead: "Marquer comme lu",
      general: "Général",
      attendance: "Présence",
      grade: "Notes",
      info: "Information",
      success: "Succès",
      warning: "Avertissement",
      error: "Erreur",
      failed: "Impossible de mettre à jour les notifications. Réessayez.",
    },
  }[locale as "en" | "ar" | "fr"];

  const typeLabel = (type?: string) =>
    labels[type as "general" | "attendance" | "grade" | "info" | "success" | "warning" | "error"] ??
    labels.general;

  const unreadCount = items.filter((item) => !item.isRead).length;

  async function markAsRead(id: string) {
    setActionError("");
    try {
      const response = await fetch("/api/notifications", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      if (!response.ok) throw new Error("Request failed");
      setItems((current) =>
        current.map((item) => (item.id === id ? { ...item, isRead: true } : item)),
      );
    } catch {
      setActionError(labels.failed);
    }
  }

  async function markAllAsRead() {
    const unreadIds = items.filter((item) => !item.isRead).map((item) => item.id);

    if (unreadIds.length === 0) {
      return;
    }

    setActionError("");
    try {
      const response = await fetch("/api/notifications", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ markAll: true }),
      });
      if (!response.ok) throw new Error("Request failed");
      setItems((current) => current.map((item) => ({ ...item, isRead: true })));
    } catch {
      setActionError(labels.failed);
    }
  }

  return (
    <section
      className="relative max-h-[min(34rem,calc(100vh-6rem))] overflow-y-auto overflow-x-hidden rounded-[1.75rem] p-5 text-white"
      style={{
        background:
          "linear-gradient(150deg, rgba(30,29,58,0.88) 0%, rgba(15,15,32,0.84) 55%, rgba(24,23,48,0.88) 100%)",
        backdropFilter: "blur(32px) saturate(195%)",
        WebkitBackdropFilter: "blur(32px) saturate(195%)",
        boxShadow:
          "inset 1.5px 1.5px 1px rgba(255,255,255,0.42), inset -1px -1px 1px rgba(255,255,255,0.14), inset 0 1px 0 rgba(255,255,255,0.3), 0 28px 64px -16px rgba(0,0,0,0.78), 0 0 0 1px rgba(255,255,255,0.16)",
      }}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
        <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-indigo-500/35 blur-3xl" />
        <div className="absolute -bottom-12 -left-12 h-36 w-36 rounded-full bg-cyan-400/25 blur-3xl" />
        <div className="absolute -left-[12%] -top-[58%] h-56 w-[124%] rounded-[100%] bg-gradient-to-b from-white/18 via-white/[0.04] to-transparent" />
      </div>

      <div className="relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4">
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-[0.9rem] border border-white/35 text-white"
              style={{
                background:
                  "linear-gradient(155deg, rgba(255,255,255,0.42), rgba(99,102,241,0.82))",
                boxShadow:
                  "inset 0 1.5px 0 rgba(255,255,255,0.7), 0 10px 24px -8px rgba(99,102,241,0.85)",
              }}
            >
              <Bell className="h-4.5 w-4.5" />
            </div>

            <div>
              <h2 className="font-display text-base font-semibold tracking-tight text-white">
                {labels.title}
              </h2>
              <p className="text-xs text-white/60">
                {unreadCount} {labels.unread}
              </p>
            </div>
          </div>

          {unreadCount > 0 && (
            <button
              type="button"
              onClick={markAllAsRead}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/22 bg-white/10 px-3 py-1.5 text-xs font-medium text-white/85 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] transition-all hover:border-white/40 hover:bg-white/18 hover:text-white active:scale-95"
            >
              <CheckCheck className="h-3.5 w-3.5" />
              {labels.allRead}
            </button>
          )}
        </div>

        {actionError && (
          <p
            role="alert"
            className="mt-3 rounded-2xl border border-rose-300/35 bg-rose-400/15 px-3.5 py-2 text-xs text-rose-100 backdrop-blur-md"
          >
            {actionError}
          </p>
        )}

        <div className="mt-4 space-y-2.5">
          {items.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/20 bg-white/[0.04] p-8 text-center backdrop-blur-md">
              <Bell className="mx-auto h-7 w-7 text-white/45" />
              <p className="mt-3 text-sm font-semibold text-white">{labels.empty}</p>
              <p className="mt-1 text-xs text-white/55">{labels.caughtUp}</p>
            </div>
          ) : (
            items.map((notification) => {
              const normalizedType =
                notification.type === "attendance" || notification.type === "grade"
                  ? "info"
                  : notification.type;
              const ItemIcon = typeIcons[normalizedType as NotificationType] ?? Info;
              const typeClass =
                typeClasses[normalizedType as NotificationType] ?? typeClasses.general;

              return (
                <article
                  key={notification.id}
                  className={`rounded-2xl border p-3.5 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 ${
                    notification.isRead
                      ? "border-white/12 bg-white/[0.04] text-white/75 hover:border-white/25 hover:bg-white/[0.08]"
                      : "border-indigo-300/35 bg-indigo-400/[0.12] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] hover:border-indigo-300/50 hover:bg-indigo-400/[0.18]"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] ${typeClass}`}
                    >
                      <ItemIcon className="h-4 w-4" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-sm font-semibold text-white">
                              {notification.title}
                            </h3>
                            {!notification.isRead && (
                              <span className="rounded-full border border-cyan-300/40 bg-cyan-400/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-cyan-100">
                                {labels.new}
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-white/70">
                            {notification.message}
                          </p>
                        </div>

                        {!notification.isRead && (
                          <button
                            type="button"
                            onClick={() => markAsRead(notification.id)}
                            className="shrink-0 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white/85 transition-all hover:border-white/40 hover:bg-white/20 hover:text-white active:scale-95"
                          >
                            {labels.markRead}
                          </button>
                        )}
                      </div>

                      <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[11px] text-white/50">
                        <span className="inline-flex items-center gap-1">
                          <Clock3 className="h-3 w-3" />
                          {new Date(notification.createdAt).toLocaleString()}
                        </span>
                        <span
                          className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${typeClass}`}
                        >
                          {typeLabel(notification.type)}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
