"use client";

import axios from "axios";
import { useState, type FormEvent } from "react";
import { X } from "lucide-react";
import api from "@/lib/api";
import type { Project } from "@/lib/mock";
import LiquidGlassCard from "@/components/dashboard/LiquidGlassCard";

type CreateProjectRequest = {
  projectName: string;
  description: string;
  startDate: string;
  endDate: string;
};

type CreateProjectResponse = {
  id: string;
  projectName: string;
  description: string;
};

type ProjectFormProps = {
  onCancel: () => void;
  onCreated: (project: Project) => void;
};

export default function ProjectForm({ onCancel, onCreated }: ProjectFormProps) {
  const [projectName, setProjectName] = useState("");
  const [description, setDescription] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (endDate < startDate) {
      setError("End date must be on or after the start date.");
      return;
    }

    setLoading(true);
    try {
      const request: CreateProjectRequest = {
        projectName: projectName.trim(),
        description: description.trim(),
        startDate,
        endDate,
      };
      const response = await api.post<CreateProjectResponse>("/api/Project", request);

      onCreated({
        id: response.data.id,
        name: response.data.projectName,
        description: response.data.description,
        color: "bg-accent",
      });
    } catch (err) {
      if (axios.isAxiosError(err)) {
        const responseMessage = err.response?.data;
        setError(
          typeof responseMessage === "string"
            ? responseMessage
            : err.response
              ? "Could not create the project. Check the form and try again."
              : "Cannot reach the server. Is the API running?",
        );
      } else {
        setError("Something went wrong while creating the project.");
      }
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "mt-1.5 w-full rounded-xl border border-white/15 bg-white/[0.07] px-3.5 py-2.5 text-sm text-white outline-none transition placeholder:text-white/35 focus:border-indigo-300/50 focus:bg-white/[0.1]";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !loading) onCancel();
      }}
    >
      <LiquidGlassCard
        interactive={false}
        glowColor="radial-gradient(circle, rgba(129,140,248,0.42) 0%, transparent 70%)"
        className="w-full max-w-lg p-6 text-white sm:p-8"
      >
        <section
          role="dialog"
          aria-modal="true"
          aria-labelledby="create-project-title"
          className="relative"
        >
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            aria-label="Close create project form"
            className="absolute right-4 top-4 rounded-full p-2 text-white/60 transition hover:bg-white/10 hover:text-white disabled:opacity-40"
          >
            <X size={18} />
          </button>

          <h2 id="create-project-title" className="font-display text-xl font-semibold">
            Create project
          </h2>
          <p className="mt-1 text-sm text-white/55">
            Add a project to your workspace.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <label className="block text-sm font-medium text-white/80">
              Project name
              <input
                autoFocus
                required
                maxLength={100}
                value={projectName}
                onChange={(event) => setProjectName(event.target.value)}
                className={inputClass}
                placeholder="e.g. Website redesign"
              />
            </label>

            <label className="block text-sm font-medium text-white/80">
              Description
              <textarea
                required
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                className={`${inputClass} min-h-24 resize-y`}
                placeholder="What is this project about?"
              />
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium text-white/80">
                Start date
                <input
                  required
                  type="date"
                  value={startDate}
                  onChange={(event) => setStartDate(event.target.value)}
                  className={inputClass}
                />
              </label>
              <label className="block text-sm font-medium text-white/80">
                End date
                <input
                  required
                  type="date"
                  min={startDate || undefined}
                  value={endDate}
                  onChange={(event) => setEndDate(event.target.value)}
                  className={inputClass}
                />
              </label>
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-xl border border-rose-300/20 bg-rose-400/10 px-3.5 py-2.5 text-sm text-rose-100"
              >
                {error}
              </p>
            )}

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onCancel}
                disabled={loading}
                className="rounded-xl border border-white/20 bg-white/[0.06] px-4 py-2.5 text-sm text-white/75 backdrop-blur-md transition hover:bg-white/[0.12] disabled:opacity-40"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="rounded-xl border border-indigo-200/35 bg-gradient-to-b from-indigo-400/90 to-indigo-600/90 px-4 py-2.5 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_10px_24px_-10px_rgba(99,102,241,0.9)] backdrop-blur-md transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Creating..." : "Create project"}
              </button>
            </div>
          </form>
        </section>
      </LiquidGlassCard>
    </div>
  );
}
