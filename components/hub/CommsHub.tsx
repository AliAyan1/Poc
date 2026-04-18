"use client";

import { useMemo, useState } from "react";
import { threads } from "@/lib/scenario";

type GroupBy = "supplier" | "shipment" | "issue";

function stateClass(state: string) {
  if (state === "urgent") {
    return "bg-rose-500/15 text-rose-200 ring-rose-500/25";
  }
  if (state === "waiting_on_reply") {
    return "bg-amber-500/15 text-amber-200 ring-amber-500/25";
  }
  return "bg-emerald-500/15 text-emerald-200 ring-emerald-500/25";
}

function groupLabel(groupBy: GroupBy, thread: (typeof threads)[number]) {
  if (groupBy === "supplier") return thread.group.supplier ?? "Unassigned";
  if (groupBy === "shipment") return thread.group.shipment ?? "No shipment";
  return thread.group.issue;
}

export default function CommsHub() {
  const [groupBy, setGroupBy] = useState<GroupBy>("issue");
  const [selectedId, setSelectedId] = useState(threads[0]?.id ?? "");
  const [notice, setNotice] = useState<string | null>(null);

  const selected = useMemo(
    () => threads.find((t) => t.id === selectedId) ?? threads[0],
    [selectedId],
  );

  const grouped = useMemo(() => {
    return threads.reduce<Record<string, typeof threads>>((acc, thread) => {
      const key = groupLabel(groupBy, thread);
      if (!acc[key]) acc[key] = [];
      acc[key].push(thread);
      return acc;
    }, {});
  }, [groupBy]);

  return (
    <div className="grid gap-4 xl:grid-cols-[360px_minmax(0,1fr)]">
      {notice && (
        <div className="fixed bottom-4 right-4 z-50 max-w-sm rounded-lg border border-amber-500/25 bg-[color:var(--panel)] px-4 py-3 text-sm text-amber-100 shadow-xl shadow-black/40">
          {notice}
          <button
            type="button"
            onClick={() => setNotice(null)}
            className="ml-3 text-xs text-slate-400 underline"
          >
            Dismiss
          </button>
        </div>
      )}

      <section className="rounded-2xl border border-white/10 bg-[color:var(--panel)]">
        <div className="border-b border-white/10 p-4">
          <p className="text-xs uppercase tracking-wide text-slate-500">
            Unified communication hub
          </p>
          <p className="mt-1 text-sm text-slate-300">
            Everything normally chased in email, now organized.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {(["supplier", "shipment", "issue"] as GroupBy[]).map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setGroupBy(value)}
                className={`rounded-full px-3 py-1.5 text-xs transition ${
                  groupBy === value
                    ? "bg-amber-500/15 text-amber-100 ring-1 ring-amber-500/30"
                    : "bg-white/5 text-slate-400 hover:bg-white/10"
                }`}
              >
                Group by {value}
              </button>
            ))}
          </div>
        </div>

        <div className="max-h-[760px] overflow-y-auto p-3">
          {Object.entries(grouped).map(([label, list]) => (
            <div key={label} className="mb-4">
              <p className="px-2 pb-2 text-[10px] uppercase tracking-[0.2em] text-slate-500">
                {label}
              </p>
              <div className="space-y-2">
                {list.map((thread) => {
                  const active = thread.id === selectedId;
                  return (
                    <button
                      key={thread.id}
                      type="button"
                      onClick={() => setSelectedId(thread.id)}
                      className={`w-full rounded-xl border px-3 py-3 text-left transition ${
                        active
                          ? "border-amber-500/30 bg-amber-500/5 ring-1 ring-amber-500/20"
                          : "border-white/5 bg-white/[0.02] hover:bg-white/[0.04]"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <p className="text-sm font-medium text-slate-200">
                          {thread.group.issue}
                        </p>
                        <span
                          className={`inline-flex rounded-md px-2 py-0.5 text-[10px] font-medium ring-1 ${stateClass(
                            thread.state,
                          )}`}
                        >
                          {thread.state.replaceAll("_", " ")}
                        </span>
                      </div>
                      <p className="mt-2 text-xs text-slate-500">
                        {thread.summary}
                      </p>
                      <p className="mt-2 text-[10px] uppercase tracking-wide text-slate-600">
                        {thread.lastUpdated}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {selected && (
        <section className="rounded-2xl border border-white/10 bg-[color:var(--panel)]">
          <div className="border-b border-white/10 p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-500">
                  {selected.group.issue}
                </p>
                <h2 className="mt-2 text-lg font-semibold text-white">
                  {selected.group.supplier ?? selected.group.shipment ?? "General thread"}
                </h2>
                <p className="mt-1 text-sm text-slate-400">{selected.summary}</p>
              </div>
              <span
                className={`inline-flex rounded-md px-2 py-0.5 text-[10px] font-medium ring-1 ${stateClass(
                  selected.state,
                )}`}
              >
                {selected.state.replaceAll("_", " ")}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setNotice("Demo: follow-up draft queued for this thread.")}
                className="rounded-lg bg-amber-500/15 px-3 py-1.5 text-xs font-medium text-amber-100 ring-1 ring-amber-500/30"
              >
                Send follow-up
              </button>
              <button
                type="button"
                onClick={() => setNotice("Demo: marked as urgent and pinned to the run timeline.")}
                className="rounded-lg border border-white/10 px-3 py-1.5 text-xs text-slate-300 hover:bg-white/5"
              >
                Escalate issue
              </button>
              <button
                type="button"
                onClick={() => setNotice("Demo: linked to run context.")}
                className="rounded-lg border border-white/10 px-3 py-1.5 text-xs text-slate-300 hover:bg-white/5"
              >
                Link to run
              </button>
            </div>
          </div>

          <div className="grid gap-4 p-5 xl:grid-cols-[1fr_290px]">
            <article className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
              <div className="space-y-3">
                {selected.messages.map((message, index) => (
                  <div
                    key={`${message.from}-${message.time}-${index}`}
                    className="rounded-xl border border-white/5 bg-black/20 p-3"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm font-medium text-slate-200">
                        {message.from}
                      </p>
                      <p className="text-[10px] uppercase tracking-wide text-slate-600">
                        {message.time}
                      </p>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {message.text}
                    </p>
                  </div>
                ))}
              </div>
            </article>

            <aside className="space-y-4">
              <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                <p className="text-xs uppercase tracking-wide text-slate-500">
                  Thread status
                </p>
                <p className="mt-2 text-sm text-slate-300">
                  {selected.state === "waiting_on_reply"
                    ? "Waiting on external confirmation."
                    : selected.state === "urgent"
                      ? "Needs action today to protect the run."
                      : "Issue has been resolved for the scenario."}
                </p>
              </div>
              <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                <p className="text-xs uppercase tracking-wide text-slate-500">
                  Linked context
                </p>
                <ul className="mt-2 space-y-2 text-sm text-slate-300">
                  {selected.linkedNodeIds.map((id) => (
                    <li key={id}>{id}</li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </section>
      )}
    </div>
  );
}

