"use client";

import { useMemo, useState } from "react";
import { followUps, risks } from "@/lib/scenario";

export default function RiskPanel() {
  const [done, setDone] = useState<Record<string, boolean>>({});

  const high = useMemo(() => risks.filter((r) => r.severity === "high"), []);
  const medium = useMemo(() => risks.filter((r) => r.severity === "medium"), []);
  const pending = useMemo(() => followUps.filter((f) => !done[f.id]), [done]);

  return (
    <div className="grid gap-4 xl:grid-cols-3">
      <section className="rounded-2xl border border-rose-500/20 bg-[color:var(--panel)] p-5 ring-1 ring-rose-500/10">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-white">High risk</h2>
          <span className="text-xs text-rose-300">{high.length}</span>
        </div>
        <div className="mt-4 space-y-3">
          {high.map((item) => (
            <article
              key={item.id}
              className="rounded-xl border border-white/5 bg-white/[0.02] p-4"
            >
              <p className="text-sm font-medium text-slate-200">{item.title}</p>
              <p className="mt-2 text-sm text-slate-400">{item.detail}</p>
              <p className="mt-2 text-[10px] uppercase tracking-wide text-slate-600">
                Due {item.dueLabel}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-amber-500/20 bg-[color:var(--panel)] p-5 ring-1 ring-amber-500/10">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-white">Medium risk</h2>
          <span className="text-xs text-amber-300">{medium.length}</span>
        </div>
        <div className="mt-4 space-y-3">
          {medium.map((item) => (
            <article
              key={item.id}
              className="rounded-xl border border-white/5 bg-white/[0.02] p-4"
            >
              <p className="text-sm font-medium text-slate-200">{item.title}</p>
              <p className="mt-2 text-sm text-slate-400">{item.detail}</p>
              <p className="mt-2 text-[10px] uppercase tracking-wide text-slate-600">
                Due {item.dueLabel}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-violet-500/20 bg-[color:var(--panel)] p-5 ring-1 ring-violet-500/10">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-white">Pending actions</h2>
          <span className="text-xs text-violet-300">{pending.length}</span>
        </div>
        <div className="mt-4 space-y-3">
          {followUps.map((item) => {
            const completed = Boolean(done[item.id]);
            return (
              <article
                key={item.id}
                className="rounded-xl border border-white/5 bg-white/[0.02] p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-medium text-slate-200">
                    {item.prompt}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      setDone((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                    }
                    className={`rounded-md px-2 py-0.5 text-[10px] font-medium ring-1 ${
                      completed
                        ? "bg-emerald-500/15 text-emerald-200 ring-emerald-500/25"
                        : "bg-white/5 text-slate-300 ring-white/10 hover:bg-white/10"
                    }`}
                  >
                    {completed ? "done" : "mark done"}
                  </button>
                </div>
                <p className="mt-2 text-sm text-slate-400">{item.reason}</p>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

