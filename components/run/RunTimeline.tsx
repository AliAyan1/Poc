"use client";

import { useMemo, useState } from "react";
import type { RunNode } from "@/lib/scenario";
import { followUps, runNodes, risks, threads } from "@/lib/scenario";

function statusStyles(status: RunNode["status"]) {
  switch (status) {
    case "on_track":
      return "bg-emerald-500/15 text-emerald-200 ring-emerald-500/25";
    case "at_risk":
      return "bg-amber-500/15 text-amber-200 ring-amber-500/25";
    case "delayed":
      return "bg-indigo-500/15 text-indigo-200 ring-indigo-500/25";
    case "blocked":
      return "bg-rose-500/15 text-rose-200 ring-rose-500/25";
    default:
      return "bg-slate-500/15 text-slate-200 ring-slate-500/25";
  }
}

function statusLabel(status: RunNode["status"]) {
  return status.replace("_", " ");
}

function kindLabel(kind: RunNode["kind"]) {
  if (kind === "supplier") return "Supplier";
  if (kind === "shipment") return "Shipment";
  if (kind === "production") return "Production";
  return "Output";
}

export default function RunTimeline() {
  const [selectedId, setSelectedId] = useState(runNodes[1]?.id ?? runNodes[0]?.id ?? "");
  const [doneFollowUps, setDoneFollowUps] = useState<Record<string, boolean>>({});

  const selected = useMemo(
    () => runNodes.find((n) => n.id === selectedId) ?? runNodes[0],
    [selectedId],
  );

  const deps = useMemo(() => {
    if (!selected) return [];
    return selected.deps
      .map((id) => runNodes.find((n) => n.id === id))
      .filter(Boolean) as RunNode[];
  }, [selected]);

  const dependents = useMemo(() => {
    if (!selected) return [];
    return runNodes.filter((n) => n.deps.includes(selected.id));
  }, [selected]);

  const linkedThreads = useMemo(() => {
    if (!selected) return [];
    return threads.filter((t) => t.linkedNodeIds.includes(selected.id));
  }, [selected]);

  const linkedRisks = useMemo(() => {
    if (!selected) return [];
    return risks.filter((r) => r.linkedNodeIds.includes(selected.id));
  }, [selected]);

  const linkedFollowUps = useMemo(() => {
    if (!selected) return [];
    return followUps.filter((f) => f.linkedNodeIds.includes(selected.id));
  }, [selected]);

  return (
    <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
      <section className="rounded-3xl border border-white/10 bg-[color:var(--panel)] p-5 shadow-xl shadow-black/30">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[10px] uppercase tracking-[0.35em] text-slate-500">
              Timeline view
            </p>
            <h2 className="mt-2 text-lg font-semibold text-white sm:text-xl">
              Suppliers → Shipments → Production → Output
            </h2>
            <p className="mt-1 text-sm text-slate-300/80">
              Tap any node to see dependencies, impact, and the next breakpoints.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/20 px-3 py-2 text-xs text-slate-400">
            Ingredients delayed · packaging damaged · slot at risk
          </div>
        </div>

        <div className="mt-6 grid gap-4">
          <div className="grid gap-3 md:grid-cols-2">
            {runNodes
              .filter((n) => n.kind === "supplier")
              .map((node) => (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedId(node.id)}
                  className={`relative rounded-2xl border p-4 text-left transition ${
                    selectedId === node.id
                      ? "border-amber-500/35 bg-amber-500/5 ring-1 ring-amber-500/20"
                      : "border-white/10 bg-white/[0.02] hover:border-white/20"
                  }`}
                >
                  <span className="pointer-events-none absolute -left-2 top-1/2 hidden h-0.5 w-2 -translate-y-1/2 bg-white/10 md:block" />
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs text-slate-500">{kindLabel(node.kind)}</p>
                      <p className="mt-1 text-sm font-semibold text-white">
                        {node.title}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">{node.subtitle}</p>
                    </div>
                    <span
                      className={`inline-flex rounded-md px-2 py-0.5 text-[10px] font-medium ring-1 ${statusStyles(
                        node.status,
                      )}`}
                    >
                      {statusLabel(node.status)}
                    </span>
                  </div>
                </button>
              ))}
          </div>

          <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
            {runNodes
              .filter((n) => n.kind === "shipment")
              .map((node) => (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedId(node.id)}
                  className={`relative rounded-2xl border p-4 text-left transition ${
                    selectedId === node.id
                      ? "border-amber-500/35 bg-amber-500/5 ring-1 ring-amber-500/20"
                      : "border-white/10 bg-white/[0.02] hover:border-white/20"
                  }`}
                >
                  <span className="pointer-events-none absolute -left-2 top-1/2 hidden h-0.5 w-2 -translate-y-1/2 bg-white/10 lg:block" />
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs text-slate-500">{kindLabel(node.kind)}</p>
                      <p className="mt-1 text-sm font-semibold text-white">
                        {node.title}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">{node.subtitle}</p>
                      {node.etaLabel && (
                        <p className="mt-2 text-xs text-slate-500">{node.etaLabel}</p>
                      )}
                    </div>
                    <span
                      className={`inline-flex rounded-md px-2 py-0.5 text-[10px] font-medium ring-1 ${statusStyles(
                        node.status,
                      )}`}
                    >
                      {statusLabel(node.status)}
                    </span>
                  </div>
                </button>
              ))}
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {runNodes
              .filter((n) => n.kind === "production" || n.kind === "output")
              .map((node) => (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedId(node.id)}
                  className={`relative rounded-2xl border p-4 text-left transition ${
                    selectedId === node.id
                      ? "border-amber-500/35 bg-amber-500/5 ring-1 ring-amber-500/20"
                      : "border-white/10 bg-white/[0.02] hover:border-white/20"
                  }`}
                >
                  <span className="pointer-events-none absolute -left-2 top-1/2 hidden h-0.5 w-2 -translate-y-1/2 bg-white/10 md:block" />
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs text-slate-500">{kindLabel(node.kind)}</p>
                      <p className="mt-1 text-sm font-semibold text-white">
                        {node.title}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">{node.subtitle}</p>
                      {node.etaLabel && (
                        <p className="mt-2 text-xs text-slate-500">{node.etaLabel}</p>
                      )}
                    </div>
                    <span
                      className={`inline-flex rounded-md px-2 py-0.5 text-[10px] font-medium ring-1 ${statusStyles(
                        node.status,
                      )}`}
                    >
                      {statusLabel(node.status)}
                    </span>
                  </div>
                </button>
              ))}
          </div>
        </div>
      </section>

      <aside className="space-y-4">
        <section className="rounded-3xl border border-white/10 bg-[color:var(--panel)] p-5 shadow-xl shadow-black/30">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-500">
                Selected node
              </p>
              <h3 className="mt-2 text-lg font-semibold text-white">
                {selected?.title}
              </h3>
              <p className="mt-1 text-sm text-slate-400">{selected?.subtitle}</p>
            </div>
            {selected && (
              <span
                className={`mt-1 inline-flex rounded-md px-2 py-0.5 text-[10px] font-medium ring-1 ${statusStyles(
                  selected.status,
                )}`}
              >
                {statusLabel(selected.status)}
              </span>
            )}
          </div>

          {selected && (
            <div className="mt-4 space-y-3">
              <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3">
                <p className="text-xs uppercase tracking-wide text-slate-500">
                  Impact
                </p>
                <p className="mt-2 text-sm text-slate-200">{selected.impact}</p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3">
                  <p className="text-xs uppercase tracking-wide text-slate-500">
                    Dependencies
                  </p>
                  {deps.length === 0 ? (
                    <p className="mt-2 text-sm text-slate-400">None</p>
                  ) : (
                    <ul className="mt-2 space-y-1 text-sm text-slate-200">
                      {deps.map((d) => (
                        <li key={d.id}>
                          <button
                            type="button"
                            onClick={() => setSelectedId(d.id)}
                            className="underline decoration-white/20 underline-offset-4 hover:decoration-white/60"
                          >
                            {d.title}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3">
                  <p className="text-xs uppercase tracking-wide text-slate-500">
                    Impacts next
                  </p>
                  {dependents.length === 0 ? (
                    <p className="mt-2 text-sm text-slate-400">None</p>
                  ) : (
                    <ul className="mt-2 space-y-1 text-sm text-slate-200">
                      {dependents.map((d) => (
                        <li key={d.id}>
                          <button
                            type="button"
                            onClick={() => setSelectedId(d.id)}
                            className="underline decoration-white/20 underline-offset-4 hover:decoration-white/60"
                          >
                            {d.title}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-white/10 bg-[color:var(--panel)] p-5">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-white">
              Risks & alerts (context)
            </h3>
            <a href="/risks" className="text-xs text-amber-300">
              Open panel
            </a>
          </div>
          <div className="mt-4 space-y-3">
            {linkedRisks.length === 0 ? (
              <p className="text-sm text-slate-500">
                No risks linked to this node.
              </p>
            ) : (
              linkedRisks.map((r) => (
                <div
                  key={r.id}
                  className="rounded-xl border border-white/5 bg-white/[0.02] p-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-medium text-slate-200">{r.title}</p>
                    <span
                      className={`shrink-0 rounded-md px-2 py-0.5 text-[10px] font-medium ring-1 ${
                        r.severity === "high"
                          ? "bg-rose-500/15 text-rose-200 ring-rose-500/25"
                          : "bg-amber-500/15 text-amber-200 ring-amber-500/25"
                      }`}
                    >
                      {r.severity}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-slate-500">{r.detail}</p>
                  <p className="mt-2 text-[10px] uppercase tracking-wide text-slate-600">
                    Due: {r.dueLabel}
                  </p>
                </div>
              ))
            )}
          </div>
        </section>

        <section className="rounded-2xl border border-white/10 bg-[color:var(--panel)] p-5">
          <h3 className="text-sm font-semibold text-white">Smart follow-ups</h3>
          <p className="mt-1 text-xs text-slate-500">
            System-generated prompts that remove mental load.
          </p>
          <div className="mt-4 space-y-3">
            {linkedFollowUps.length === 0 ? (
              <p className="text-sm text-slate-500">
                No follow-ups linked to this node.
              </p>
            ) : (
              linkedFollowUps.map((f) => {
                const done = Boolean(doneFollowUps[f.id]);
                return (
                  <div
                    key={f.id}
                    className="rounded-xl border border-white/5 bg-white/[0.02] p-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm font-medium text-slate-200">
                        {f.prompt}
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          setDoneFollowUps((prev) => ({
                            ...prev,
                            [f.id]: !prev[f.id],
                          }))
                        }
                        className={`shrink-0 rounded-md px-2 py-0.5 text-[10px] font-medium ring-1 ${
                          done
                            ? "bg-emerald-500/15 text-emerald-200 ring-emerald-500/25"
                            : "bg-white/5 text-slate-300 ring-white/10 hover:bg-white/10"
                        }`}
                      >
                        {done ? "done" : "mark done"}
                      </button>
                    </div>
                    <p className="mt-2 text-xs text-slate-500">{f.reason}</p>
                  </div>
                );
              })
            )}
          </div>
        </section>

        <section className="rounded-2xl border border-white/10 bg-[color:var(--panel)] p-5">
          <h3 className="text-sm font-semibold text-white">Related threads</h3>
          <div className="mt-4 space-y-3">
            {linkedThreads.length === 0 ? (
              <p className="text-sm text-slate-500">No threads linked.</p>
            ) : (
              linkedThreads.map((t) => (
                <div
                  key={t.id}
                  className="rounded-xl border border-white/5 bg-white/[0.02] p-3"
                >
                  <p className="text-xs uppercase tracking-wide text-slate-500">
                    {t.group.issue}
                  </p>
                  <p className="mt-2 text-sm font-medium text-slate-200">
                    {t.summary}
                  </p>
                  <p className="mt-2 text-[10px] uppercase tracking-wide text-slate-600">
                    {t.state.replaceAll("_", " ")} · {t.lastUpdated}
                  </p>
                </div>
              ))
            )}
          </div>
        </section>
      </aside>
    </div>
  );
}

