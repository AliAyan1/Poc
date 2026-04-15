"use client";

import { useMemo, useState } from "react";
import {
  aiInsights,
  alerts,
  complianceItems,
  emails,
  inventorySignals,
  kpis,
  shipments,
  spendByCategory,
  suppliers,
  weeklyOtif,
} from "@/lib/demo-data";

type SectionId =
  | "overview"
  | "shipments"
  | "suppliers"
  | "inventory"
  | "compliance"
  | "communications"
  | "insights";

const nav: { id: SectionId; label: string; icon: string }[] = [
  { id: "overview", label: "Command center", icon: "\u25C9" },
  { id: "shipments", label: "Shipments & ETA", icon: "\u25CE" },
  { id: "suppliers", label: "Suppliers & risk", icon: "\u25C8" },
  { id: "inventory", label: "Inventory signals", icon: "\u25A3" },
  { id: "compliance", label: "Compliance", icon: "\u25A0" },
  { id: "communications", label: "Email & comms", icon: "\u2709" },
  { id: "insights", label: "AI insights", icon: "\u2726" },
];

function severityStyles(s: (typeof alerts)[number]["severity"]) {
  if (s === "critical")
    return "bg-rose-500/15 text-rose-200 ring-rose-500/30";
  if (s === "warning")
    return "bg-amber-500/15 text-amber-200 ring-amber-500/30";
  return "bg-sky-500/15 text-sky-200 ring-sky-500/30";
}

function statusBadge(status: (typeof shipments)[number]["status"]) {
  const map: Record<typeof status, string> = {
    "At sea": "bg-cyan-500/20 text-cyan-100 ring-cyan-500/30",
    "In transit": "bg-indigo-500/20 text-indigo-100 ring-indigo-500/30",
    Transship: "bg-violet-500/20 text-violet-100 ring-violet-500/30",
    Customs: "bg-rose-500/20 text-rose-100 ring-rose-500/30",
    Delivered: "bg-emerald-500/20 text-emerald-100 ring-emerald-500/30",
  };
  return map[status];
}

function invStatus(s: (typeof inventorySignals)[number]["status"]) {
  if (s === "critical") return "text-rose-300 bg-rose-500/10 ring-rose-500/25";
  if (s === "watch") return "text-amber-300 bg-amber-500/10 ring-amber-500/25";
  return "text-emerald-300 bg-emerald-500/10 ring-emerald-500/25";
}

export default function DashboardApp() {
  const [section, setSection] = useState<SectionId>("overview");
  const [emailId, setEmailId] = useState(emails[0]?.id ?? "");
  const selectedEmail = useMemo(
    () => emails.find((e) => e.id === emailId) ?? emails[0],
    [emailId],
  );

  return (
    <div className="flex min-h-screen bg-[#070a10] text-slate-100">
      <aside className="hidden w-64 shrink-0 border-r border-white/10 bg-[#0c1018] lg:flex lg:flex-col">
        <div className="flex h-16 items-center gap-2 border-b border-white/10 px-5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-indigo-500 text-lg font-bold text-slate-950 shadow-lg shadow-cyan-500/20">
            S
          </span>
          <div>
            <p className="text-sm font-semibold tracking-tight">Synapse SCM</p>
            <p className="text-[10px] uppercase tracking-widest text-slate-500">
              Intelligence
            </p>
          </div>
        </div>
        <nav className="flex-1 space-y-0.5 p-3">
          {nav.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSection(item.id)}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition ${
                section === item.id
                  ? "bg-white/10 text-white shadow-inner ring-1 ring-white/10"
                  : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
              }`}
            >
              <span className="text-base opacity-80">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>
        <div className="border-t border-white/10 p-4 text-xs text-slate-500">
          <p className="font-medium text-slate-400">Demo workspace</p>
          <p className="mt-1 leading-relaxed">
            Illustrative data for reviews. Connect ERP, TMS, and mail to go
            live.
          </p>
        </div>
      </aside>

      <div className="flex min-h-screen flex-1 flex-col">
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between gap-4 border-b border-white/10 bg-[#070a10]/90 px-4 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-3 lg:hidden">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-indigo-500 text-sm font-bold text-slate-950">
              S
            </span>
            <select
              value={section}
              onChange={(e) => setSection(e.target.value as SectionId)}
              className="rounded-lg border border-white/15 bg-[#0c1018] px-2 py-1.5 text-sm text-slate-200"
            >
              {nav.map((n) => (
                <option key={n.id} value={n.id}>
                  {n.label}
                </option>
              ))}
            </select>
          </div>
          <div className="hidden lg:block">
            <p className="text-xs uppercase tracking-widest text-slate-500">
              Supply chain intelligence
            </p>
            <h1 className="text-lg font-semibold tracking-tight text-white">
              {nav.find((n) => n.id === section)?.label}
            </h1>
          </div>
          <div className="flex flex-1 items-center justify-end gap-2 sm:gap-3">
            <div className="relative hidden max-w-md flex-1 sm:block">
              <span
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                aria-hidden
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="opacity-70">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3-3" />
                </svg>
              </span>
              <input
                type="search"
                placeholder="Search PO, container, supplier, email…"
                className="w-full rounded-lg border border-white/10 bg-[#0c1018] py-2 pl-9 pr-3 text-sm text-slate-200 placeholder:text-slate-600 focus:border-cyan-500/50 focus:outline-none focus:ring-1 focus:ring-cyan-500/40"
              />
            </div>
            <button type="button" className="relative rounded-lg border border-white/10 bg-[#0c1018] px-3 py-2 text-sm text-slate-300 hover:bg-white/5">
              Alerts
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-semibold text-white">3</span>
            </button>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-slate-600 to-slate-800 text-xs font-semibold ring-2 ring-cyan-500/30">JD</div>
          </div>
        </header>

        <main className="flex-1 space-y-6 p-4 sm:p-6">
          {section === "overview" && (
            <>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {kpis.map((k) => (
                  <div key={k.label} className="rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.07] to-transparent p-4 shadow-lg shadow-black/20">
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{k.label}</p>
                    <div className="mt-2 flex items-end justify-between gap-2">
                      <p className="text-2xl font-semibold tabular-nums tracking-tight text-white">{k.value}</p>
                      <span className={`rounded-md px-2 py-0.5 text-xs font-medium ${k.deltaTone === "good" ? "bg-emerald-500/15 text-emerald-300" : "bg-rose-500/15 text-rose-300"}`}>{k.delta}</span>
                    </div>
                    <p className="mt-2 text-xs text-slate-500">{k.hint}</p>
                  </div>
                ))}
              </div>
              <div className="grid gap-4 lg:grid-cols-3">
                <div className="rounded-xl border border-white/10 bg-[#0c1018] p-4 lg:col-span-2">
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-semibold text-white">OTIF trend</h2>
                    <span className="text-xs text-slate-500">Last 4 weeks</span>
                  </div>
                  <div className="mt-4 flex h-40 items-end gap-3">
                    {weeklyOtif.map((b) => (
                      <div key={b.w} className="flex flex-1 flex-col items-center gap-2">
                        <div className="w-full rounded-t-md bg-gradient-to-t from-cyan-600/80 to-cyan-400/90 shadow-lg shadow-cyan-500/20" style={{ height: `${b.v}%`, minHeight: "24px" }} />
                        <span className="text-[10px] text-slate-500">{b.w}</span>
                        <span className="text-xs tabular-nums text-slate-300">{b.v}%</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#0c1018] p-4">
                  <h2 className="text-sm font-semibold text-white">Spend by category</h2>
                  <ul className="mt-4 space-y-3">
                    {spendByCategory.map((row) => (
                      <li key={row.label}>
                        <div className="flex justify-between text-xs text-slate-400">
                          <span>{row.label}</span>
                          <span className="tabular-nums text-slate-300">{row.pct}%</span>
                        </div>
                        <div className="mt-1 h-2 overflow-hidden rounded-full bg-white/5">
                          <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400" style={{ width: `${row.pct}%` }} />
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="grid gap-4 lg:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-[#0c1018] p-4">
                  <h2 className="text-sm font-semibold text-white">Active exceptions</h2>
                  <ul className="mt-3 space-y-2">
                    {alerts.map((a) => (
                      <li key={a.id} className="flex gap-3 rounded-lg border border-white/5 bg-white/[0.02] p-3">
                        <span className={`mt-0.5 inline-flex h-2 w-2 shrink-0 rounded-full ring-2 ${severityStyles(a.severity)}`} />
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium text-slate-200">{a.title}</p>
                          <p className="mt-0.5 text-xs text-slate-500">{a.detail}</p>
                          <p className="mt-1 text-[10px] uppercase tracking-wide text-slate-600">{a.time}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#0c1018] p-4">
                  <h2 className="text-sm font-semibold text-white">Live shipments</h2>
                  <div className="mt-3 overflow-x-auto">
                    <table className="w-full min-w-[520px] text-left text-xs">
                      <thead className="text-slate-500">
                        <tr>
                          <th className="pb-2 font-medium">ID</th>
                          <th className="pb-2 font-medium">Lane</th>
                          <th className="pb-2 font-medium">ETA</th>
                          <th className="pb-2 font-medium">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5 text-slate-300">
                        {shipments.slice(0, 4).map((s) => (
                          <tr key={s.id}>
                            <td className="py-2 font-mono text-slate-400">{s.id}</td>
                            <td className="py-2">{s.origin} → {s.dest}</td>
                            <td className="py-2 tabular-nums text-slate-400">{s.eta}</td>
                            <td className="py-2">
                              <span className={`inline-flex rounded-md px-2 py-0.5 text-[10px] font-medium ring-1 ${statusBadge(s.status)}`}>{s.status}</span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </>
          )}

          {section === "shipments" && (
            <div className="rounded-xl border border-white/10 bg-[#0c1018] p-4">
              <h2 className="text-sm font-semibold text-white">All tracked shipments</h2>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[720px] text-left text-sm">
                  <thead className="border-b border-white/10 text-xs uppercase tracking-wide text-slate-500">
                    <tr>
                      <th className="pb-3 font-medium">Shipment</th>
                      <th className="pb-3 font-medium">Lane</th>
                      <th className="pb-3 font-medium">Mode</th>
                      <th className="pb-3 font-medium">Carrier</th>
                      <th className="pb-3 font-medium">ETA</th>
                      <th className="pb-3 font-medium">Confidence</th>
                      <th className="pb-3 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {shipments.map((s) => (
                      <tr key={s.id} className="text-slate-300">
                        <td className="py-3 font-mono text-xs text-cyan-300/90">{s.id}</td>
                        <td className="py-3 text-xs">{s.origin} → {s.dest}</td>
                        <td className="py-3 text-xs">{s.mode}</td>
                        <td className="py-3 text-xs text-slate-400">{s.carrier}</td>
                        <td className="py-3 text-xs tabular-nums">{s.eta}</td>
                        <td className="py-3">
                          <div className="flex items-center gap-2">
                            <div className="h-1.5 w-20 overflow-hidden rounded-full bg-white/10">
                              <div className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400" style={{ width: `${s.confidence}%` }} />
                            </div>
                            <span className="text-xs tabular-nums text-slate-400">{s.confidence}%</span>
                          </div>
                        </td>
                        <td className="py-3">
                          <span className={`inline-flex rounded-md px-2 py-0.5 text-xs font-medium ring-1 ${statusBadge(s.status)}`}>{s.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {section === "suppliers" && (
            <div className="grid gap-4 lg:grid-cols-2">
              {suppliers.map((sup) => (
                <div key={sup.name} className="rounded-xl border border-white/10 bg-[#0c1018] p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-semibold text-white">{sup.name}</h3>
                      <p className="mt-1 text-xs text-slate-500">{sup.region} · {sup.tier} supplier</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-semibold tabular-nums text-white">{sup.score}</p>
                      <p className="text-[10px] uppercase tracking-wide text-slate-500">Risk score</p>
                    </div>
                  </div>
                  <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/5">
                    <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-400" style={{ width: `${sup.score}%` }} />
                  </div>
                  <div className="mt-4">
                    <p className="text-xs font-medium text-slate-500">Open issues</p>
                    {sup.issues.length === 0 ? (
                      <p className="mt-1 text-sm text-emerald-300/90">No active issues flagged.</p>
                    ) : (
                      <ul className="mt-2 space-y-1 text-sm text-slate-300">
                        {sup.issues.map((issue) => (
                          <li key={issue} className="flex gap-2">
                            <span className="text-amber-400" aria-hidden>&bull;</span>
                            {issue}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {section === "inventory" && (
            <div className="rounded-xl border border-white/10 bg-[#0c1018] p-4">
              <h2 className="text-sm font-semibold text-white">Days of cover</h2>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[480px] text-sm">
                  <thead className="border-b border-white/10 text-xs text-slate-500">
                    <tr>
                      <th className="pb-3 text-left font-medium">SKU</th>
                      <th className="pb-3 text-left font-medium">Site</th>
                      <th className="pb-3 text-left font-medium">Days</th>
                      <th className="pb-3 text-left font-medium">Health</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {inventorySignals.map((row) => (
                      <tr key={`${row.sku}-${row.site}`} className="text-slate-300">
                        <td className="py-3 font-mono text-xs">{row.sku}</td>
                        <td className="py-3 text-xs">{row.site}</td>
                        <td className="py-3 tabular-nums text-xs">{row.daysCover}d</td>
                        <td className="py-3">
                          <span className={`inline-flex rounded-md px-2 py-0.5 text-xs font-medium ring-1 ${invStatus(row.status)}`}>{row.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {section === "compliance" && (
            <div className="rounded-xl border border-white/10 bg-[#0c1018] p-4">
              <h2 className="text-sm font-semibold text-white">Programs & attestations</h2>
              <ul className="mt-4 divide-y divide-white/5">
                {complianceItems.map((c) => (
                  <li key={c.doc} className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-medium text-slate-200">{c.doc}</p>
                      <p className="text-xs text-slate-500">Owner: {c.owner} · Due {c.due}</p>
                    </div>
                    <span className={`inline-flex w-fit rounded-md px-2 py-1 text-xs font-medium ring-1 ${
                      c.state === "submitted" ? "bg-emerald-500/15 text-emerald-200 ring-emerald-500/25"
                        : c.state === "in_review" ? "bg-amber-500/15 text-amber-200 ring-amber-500/25"
                        : "bg-slate-500/15 text-slate-200 ring-slate-500/25"
                    }`}>{c.state.replace("_", " ")}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {section === "communications" && selectedEmail && (
            <div className="grid min-h-[480px] gap-4 lg:grid-cols-[minmax(0,340px)_1fr]">
              <div className="flex flex-col rounded-xl border border-white/10 bg-[#0c1018]">
                <div className="border-b border-white/10 p-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Connected inboxes</p>
                  <p className="text-sm text-slate-300">ops@acme-sc.example · brokers · carriers</p>
                </div>
                <ul className="max-h-[560px] flex-1 overflow-y-auto">
                  {emails.map((e) => (
                    <li key={e.id}>
                      <button type="button" onClick={() => setEmailId(e.id)} className={`flex w-full flex-col gap-1 border-b border-white/5 px-3 py-3 text-left transition hover:bg-white/[0.04] ${e.id === emailId ? "bg-white/[0.06]" : ""}`}>
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate text-xs font-medium text-slate-200">{e.from}</span>
                          <span className="shrink-0 text-[10px] text-slate-500">{e.time}</span>
                        </div>
                        <p className="text-sm font-medium text-white">
                          {e.subject}
                          {e.unread && <span className="ml-2 inline-block h-2 w-2 rounded-full bg-cyan-400 align-middle" />}
                        </p>
                        <p className="line-clamp-2 text-xs text-slate-500">{e.preview}</p>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col rounded-xl border border-white/10 bg-[#0c1018]">
                <div className="border-b border-white/10 p-4">
                  <h2 className="text-lg font-semibold text-white">{selectedEmail.subject}</h2>
                  <p className="mt-1 text-xs text-slate-500">From {selectedEmail.from} · {selectedEmail.time}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <button type="button" className="rounded-lg bg-cyan-500/20 px-3 py-1.5 text-xs font-medium text-cyan-100 ring-1 ring-cyan-500/30">Summarize with AI</button>
                    <button type="button" className="rounded-lg border border-white/10 px-3 py-1.5 text-xs text-slate-300">Create exception</button>
                  </div>
                </div>
                <article className="flex-1 overflow-y-auto p-4">
                  <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-300">{selectedEmail.body}</pre>
                </article>
                <div className="border-t border-white/10 p-4">
                  <p className="text-xs text-slate-500">Demo only. Production uses OAuth mailboxes and RBAC.</p>
                </div>
              </div>
            </div>
          )}

          {section === "insights" && (
            <div className="space-y-4">
              <div className="rounded-xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 via-[#0c1018] to-indigo-500/10 p-4 ring-1 ring-cyan-500/20">
                <p className="text-xs font-semibold uppercase tracking-wide text-cyan-200/80">Copilot · supply chain</p>
                <p className="mt-2 text-sm text-slate-200">Ask: <span className="text-cyan-200">&ldquo;What breaks OTIF if BRK-2204 slips 3 days?&rdquo;</span></p>
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                {aiInsights.map((ins) => (
                  <div key={ins.title} className="rounded-xl border border-white/10 bg-[#0c1018] p-4">
                    <h3 className="text-sm font-semibold text-white">{ins.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{ins.detail}</p>
                    <div className="mt-4 flex justify-between text-xs text-slate-500">
                      <span>Confidence</span>
                      <span className="tabular-nums text-cyan-300">{ins.confidence}%</span>
                    </div>
                    <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/10">
                      <div className="h-full rounded-full bg-cyan-400" style={{ width: `${ins.confidence}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
