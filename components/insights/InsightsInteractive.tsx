"use client";

import { useState } from "react";
import { aiInsights, alerts } from "@/lib/demo-data";

const prompts: { q: string; a: string }[] = [
  {
    q: "What will break OTIF next week?",
    a: "Highest risk: BRK-2204 at DFW-DC (9d cover) plus customs friction on SH-90788. Recommend safety stock at ORD and broker doc push today.",
  },
  {
    q: "Which supplier is the biggest risk right now?",
    a: "Andes Agregados SA scores 64 with port congestion and ESG watchlist exposure. Pacific Components shows doc drift — monitor for customs pattern.",
  },
  {
    q: "Draft a broker reply for SH-90788",
    a: "“Thanks — we’re pulling the revised CI with HS per carton 12–18 and mill cert for LM-9031. Target send within 4h; please confirm receipt for amendment filing.”",
  },
];

export default function InsightsInteractive() {
  const [answer, setAnswer] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function ask(text: string, response: string) {
    setLoading(true);
    setAnswer(null);
    window.setTimeout(() => {
      setAnswer(response);
      setLoading(false);
    }, 450);
  }

  return (
    <div className="space-y-4">
      <section className="rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 via-[#0c1018] to-indigo-500/10 p-5 ring-1 ring-cyan-500/20">
        <p className="text-xs uppercase tracking-wide text-cyan-200/80">
          Ask the platform
        </p>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {prompts.map((p) => (
            <button
              key={p.q}
              type="button"
              onClick={() => ask(p.q, p.a)}
              className="rounded-xl border border-white/10 bg-black/20 p-4 text-left text-sm text-slate-200 hover:bg-white/10 active:scale-[0.99]"
            >
              {p.q}
            </button>
          ))}
        </div>

        <div className="mt-4 min-h-[5rem] rounded-xl border border-white/10 bg-black/20 p-4 text-sm">
          {loading && (
            <p className="animate-pulse text-slate-400">Thinking…</p>
          )}
          {!loading && answer && (
            <p className="leading-relaxed text-slate-200">{answer}</p>
          )}
          {!loading && !answer && (
            <p className="text-slate-500">
              Tap a question above to simulate a Copilot answer (demo).
            </p>
          )}
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-3">
        {aiInsights.map((insight) => (
          <article
            key={insight.title}
            className="rounded-2xl border border-white/10 bg-[#0c1018] p-5"
          >
            <h2 className="text-sm font-semibold text-white">{insight.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              {insight.detail}
            </p>
            <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
              <span>Model confidence</span>
              <span className="text-cyan-300">{insight.confidence}%</span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-cyan-400"
                style={{ width: `${insight.confidence}%` }}
              />
            </div>
          </article>
        ))}
      </div>

      <section className="rounded-2xl border border-white/10 bg-[#0c1018] p-5">
        <h2 className="text-sm font-semibold text-white">
          Copilot-generated recommendations
        </h2>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className="rounded-xl border border-white/5 bg-white/[0.02] p-4"
            >
              <p className="text-xs uppercase tracking-wide text-slate-500">
                Trigger
              </p>
              <p className="mt-2 text-sm font-medium text-slate-200">
                {alert.title}
              </p>
              <p className="mt-2 text-sm text-slate-400">
                Recommended next step: create stakeholder update, assign owner, and
                monitor ETA impact in the control tower.
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
