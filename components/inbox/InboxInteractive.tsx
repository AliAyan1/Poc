"use client";

import { useMemo, useState } from "react";
import { emails } from "@/lib/demo-data";

const summaries: Record<string, string> = {
  "em-1":
    "Customs broker is blocked on HS-code alignment for cartons 12–18 and mill cert for lot LM-9031 before filing amendment C-8821.",
  "em-2":
    "Supplier can pull in 2k units by Apr 21 on premium LCL with ~3.8% freight delta; needs your go/no-go by 17:00 local.",
  "em-3":
    "Automated EDI: transship departure confirmed; Rotterdam ETA forecast unchanged for SH-90821 / MSCU7720913.",
  "em-4":
    "Weekly LATAM digest: road and FX noise flagged; no tier-1 supplier score changes this cycle.",
};

const actions: Record<string, string[]> = {
  "em-1": [
    "Request revised commercial invoice with HS per carton from supplier",
    "Upload mill certificate trace to exception ALT-4412",
    "Notify CS of possible 24–48h customs resolution window",
  ],
  "em-2": [
    "Approve premium LCL slot or decline and keep original plan",
    "Update PO449812 promise date in ERP",
    "Ping finance on 3.8% freight delta",
  ],
  "em-3": [
    "No action — milestone within SLA",
    "Optional: refresh customer ETA comms if contract requires",
  ],
  "em-4": [
    "Share digest with LATAM lane owners",
    "Review hedging pack for BRL exposure",
  ],
};

export default function InboxInteractive() {
  const [selectedId, setSelectedId] = useState(emails[0]?.id ?? "");
  const [banner, setBanner] = useState<string | null>(null);

  const selected = useMemo(
    () => emails.find((e) => e.id === selectedId) ?? emails[0],
    [selectedId],
  );

  if (!selected) return null;

  const summary = summaries[selected.id] ?? summaries["em-1"];
  const nextActions = actions[selected.id] ?? actions["em-1"];

  return (
    <div className="grid gap-4 lg:grid-cols-[340px_minmax(0,1fr)]">
      {banner && (
        <div className="fixed bottom-4 right-4 z-50 max-w-sm rounded-lg border border-cyan-500/30 bg-[#0c1018] px-4 py-3 text-sm text-cyan-100 shadow-xl shadow-black/40">
          {banner}
          <button
            type="button"
            className="ml-3 text-xs text-slate-400 underline"
            onClick={() => setBanner(null)}
          >
            Dismiss
          </button>
        </div>
      )}

      <section className="rounded-2xl border border-white/10 bg-[#0c1018]">
        <div className="border-b border-white/10 p-4">
          <p className="text-xs uppercase tracking-wide text-slate-500">
            Connected inboxes
          </p>
          <p className="mt-1 text-sm text-slate-300">
            ops@acme-sc.example · brokers · carriers
          </p>
        </div>

        <ul className="max-h-[680px] overflow-y-auto">
          {emails.map((email) => {
            const active = email.id === selectedId;
            return (
              <li key={email.id}>
                <button
                  type="button"
                  onClick={() => setSelectedId(email.id)}
                  className={`w-full border-b border-white/5 px-4 py-4 text-left transition hover:bg-white/[0.04] ${
                    active ? "bg-white/[0.08] ring-1 ring-inset ring-cyan-500/20" : ""
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-xs font-medium text-slate-200">
                      {email.from}
                    </span>
                    <span className="shrink-0 text-[10px] text-slate-500">
                      {email.time}
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-medium text-white">
                    {email.subject}
                    {email.unread && (
                      <span
                        className="ml-2 inline-block h-2 w-2 rounded-full bg-cyan-400 align-middle"
                        aria-label="Unread"
                      />
                    )}
                  </p>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-500">
                    {email.preview}
                  </p>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="rounded-2xl border border-white/10 bg-[#0c1018]">
        <div className="border-b border-white/10 p-5">
          <h2 className="text-lg font-semibold text-white">{selected.subject}</h2>
          <p className="mt-1 text-xs text-slate-500">
            From {selected.from} · {selected.time}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() =>
                setBanner("Demo: AI summary refreshed for this thread.")
              }
              className="rounded-lg bg-cyan-500/20 px-3 py-1.5 text-xs font-medium text-cyan-100 ring-1 ring-cyan-500/30 hover:bg-cyan-500/30"
            >
              Summarize with AI
            </button>
            <button
              type="button"
              onClick={() =>
                setBanner("Demo: Exception draft created (not saved).")
              }
              className="rounded-lg border border-white/10 px-3 py-1.5 text-xs text-slate-300 hover:bg-white/5"
            >
              Create exception
            </button>
            <button
              type="button"
              onClick={() =>
                setBanner("Demo: Linked to shipment SH-90788 in workspace.")
              }
              className="rounded-lg border border-white/10 px-3 py-1.5 text-xs text-slate-300 hover:bg-white/5"
            >
              Link to shipment
            </button>
          </div>
        </div>

        <div className="grid gap-4 p-5 xl:grid-cols-[1fr_280px]">
          <article className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
            <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-300">
              {selected.body}
            </pre>
          </article>

          <aside className="space-y-4">
            <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
              <p className="text-xs uppercase tracking-wide text-slate-500">
                AI summary
              </p>
              <p className="mt-2 text-sm text-slate-300">{summary}</p>
            </div>
            <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
              <p className="text-xs uppercase tracking-wide text-slate-500">
                Suggested actions
              </p>
              <ul className="mt-2 space-y-2 text-sm text-slate-300">
                {nextActions.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
