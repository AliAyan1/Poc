"use client";

import { useState } from "react";
import { copilotQs, risks } from "@/lib/scenario";

export default function ContextCopilot() {
  const [selected, setSelected] = useState(copilotQs[0]?.id ?? "");
  const [answer, setAnswer] = useState(copilotQs[0]?.a ?? "");
  const [loading, setLoading] = useState(false);

  function ask(id: string, response: string) {
    setSelected(id);
    setLoading(true);
    setAnswer("");
    window.setTimeout(() => {
      setAnswer(response);
      setLoading(false);
    }, 350);
  }

  return (
    <div className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
      <section className="rounded-2xl border border-amber-500/20 bg-gradient-to-br from-amber-500/10 via-[color:var(--panel)] to-violet-500/10 p-5 ring-1 ring-amber-500/15">
        <p className="text-xs uppercase tracking-wide text-amber-200/85">
          Predefined demo questions
        </p>
        <div className="mt-4 space-y-3">
          {copilotQs.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => ask(item.id, item.a)}
              className={`w-full rounded-xl border p-4 text-left text-sm transition ${
                selected === item.id
                  ? "border-amber-500/30 bg-amber-500/10 text-amber-50"
                  : "border-white/10 bg-black/20 text-slate-200 hover:bg-white/10"
              }`}
            >
              {item.q}
            </button>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-white/10 bg-[color:var(--panel)] p-5">
        <p className="text-xs uppercase tracking-wide text-slate-500">
          Contextual answer
        </p>
        <div className="mt-4 min-h-[180px] rounded-xl border border-white/5 bg-white/[0.02] p-4">
          {loading ? (
            <p className="animate-pulse text-sm text-slate-400">Thinking…</p>
          ) : (
            <p className="text-sm leading-relaxed text-slate-200">{answer}</p>
          )}
        </div>

        <div className="mt-4 rounded-xl border border-white/5 bg-white/[0.02] p-4">
          <p className="text-xs uppercase tracking-wide text-slate-500">
            Why this matters
          </p>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            {risks.map((risk) => (
              <li key={risk.id}>{risk.title}</li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

