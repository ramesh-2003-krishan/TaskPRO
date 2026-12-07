import { TeamMember } from "@/lib/mock";

type props = {
  details: TeamMember[];
  onDelete: (id: number) => void;
  onEdit: (id: number) => void;
};

const RowHeaders = ["ID", "Name", "Age", "Email", "A-Tasks", "C-Task", "University", "Profile"];

export default function ProfileCard({ details, onDelete, onEdit }: props) {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6">
      {details.length === 0 && (
        <p className="col-span-full py-10 text-center text-sm text-white/60">No profiles yet.</p>
      )}

      {details.map((d, i) => {
        const values: Record<string, string | number> = {
          ID: d.id,
          Name: d.name,
          Age: d.age,
          Email: d.email,
          "A-Tasks": d.assignedTask,
          "C-Task": d.completedTask,
          University: d.university,
        };
        const percent =
          d.assignedTask === 0 ? 0 : Math.round((d.completedTask / d.assignedTask) * 100);

        return (
          <div
            key={d.id}
            className="animate-card-in motion-reduce:animate-none [perspective:1000px]"
            style={{ animationDelay: `${i * 90}ms` }}
          >
            <div
              onMouseMove={(e) => {
                const el = e.currentTarget;
                const r = el.getBoundingClientRect();
                const x = e.clientX - r.left;
                const y = e.clientY - r.top;
                el.style.setProperty("--mx", `${x}px`);
                el.style.setProperty("--my", `${y}px`);
                const rx = (0.5 - y / r.height) * 10;
                const ry = (x / r.width - 0.5) * 10;
                el.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px) scale(1.02)`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "";
              }}
              className="group relative isolate overflow-hidden rounded-[1.75rem] transition-[transform,box-shadow] duration-300 ease-out will-change-transform motion-reduce:transition-none"
              style={{
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.17) 0%, rgba(255,255,255,0.05) 48%, rgba(255,255,255,0.11) 100%)",
                backdropFilter: "blur(28px) saturate(190%)",
                WebkitBackdropFilter: "blur(28px) saturate(190%)",
                boxShadow:
                  "inset 1.5px 1.5px 1px rgba(255,255,255,0.45), inset -1px -1px 1px rgba(255,255,255,0.14), inset 0 1px 0 rgba(255,255,255,0.3), 0 24px 55px -20px rgba(0,0,0,0.65), 0 0 0 1px rgba(255,255,255,0.14)",
              }}
            >
              {d.photo ? (
                <img
                  src={d.photo}
                  alt=""
                  aria-hidden
                  className="absolute inset-0 -z-10 h-full w-full scale-150 object-cover opacity-45 blur-2xl saturate-150"
                />
              ) : (
                <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-500/45 via-pink-500/30 to-cyan-400/40" />
              )}
              <div className="absolute inset-0 -z-10 bg-[#070614]/45" />

              <div className="pointer-events-none absolute -left-[12%] -top-[40%] z-10 h-56 w-[124%] rounded-[100%] bg-gradient-to-b from-white/22 via-white/[0.06] to-transparent" />

              <div
                className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(260px circle at var(--mx, 50%) var(--my, 0%), rgba(255,255,255,0.22), transparent 65%)",
                }}
              />

              <div className="relative h-48 overflow-hidden">
                {d.photo ? (
                  <img
                    src={d.photo}
                    alt={d.name}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-white/10 font-display text-5xl font-bold text-white/90">
                    {d.name.charAt(0).toUpperCase()}
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#070614]/75 via-transparent to-white/10" />

                <span className="absolute right-3.5 top-3.5 rounded-full border border-white/30 bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_8px_20px_-6px_rgba(0,0,0,0.5)]">
                  {percent}% done
                </span>
              </div>

              <div className="relative z-10 mx-3 -mt-6 rounded-2xl border border-white/20 bg-white/[0.08] p-4 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_12px_28px_-12px_rgba(0,0,0,0.55)]">
                <dl className="divide-y divide-white/10">
                  {RowHeaders.filter((h) => h !== "Profile").map((h) => (
                    <div key={h} className="flex items-center justify-between gap-4 py-2 text-sm">
                      <dt className="shrink-0 text-white/55">{h}</dt>
                      <dd
                        className="min-w-0 truncate text-right font-medium text-white"
                        title={String(values[h])}
                      >
                        {values[h]}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-3 h-2 overflow-hidden rounded-full border border-white/10 bg-white/10 shadow-[inset_0_1px_3px_rgba(0,0,0,0.35)]">
                  <div
                    className="h-full origin-left animate-bar-grow rounded-full bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-300 shadow-[0_0_10px_rgba(99,102,241,0.65)] motion-reduce:animate-none"
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>

              <div className="relative z-10 flex gap-2.5 p-3.5 pt-3">
                <button
                  onClick={() => onEdit(d.id)}
                  className="flex-1 rounded-full border border-white/25 bg-white/12 py-2.5 text-sm font-medium text-white backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] transition-all duration-200 hover:border-white/40 hover:bg-white/20 active:scale-95"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(d.id)}
                  className="flex-1 rounded-full border border-rose-300/35 bg-rose-400/15 py-2.5 text-sm font-medium text-rose-100 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] transition-all duration-200 hover:border-rose-300/50 hover:bg-rose-400/25 active:scale-95"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
