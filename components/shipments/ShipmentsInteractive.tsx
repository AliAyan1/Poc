"use client";

import { useMemo, useState } from "react";
import { shipments } from "@/lib/demo-data";
import { shipmentStatusClass } from "@/lib/demo-ui";

type ModeFilter = "All" | "Ocean" | "Air" | "Truck";

export default function ShipmentsInteractive() {
  const [mode, setMode] = useState<ModeFilter>("All");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return shipments.filter((s) => {
      if (mode !== "All" && s.mode !== mode) return false;
      if (!q) return true;
      const hay = `${s.id} ${s.origin} ${s.dest} ${s.carrier} ${s.status}`.toLowerCase();
      return hay.includes(q);
    });
  }, [mode, query]);

  const selected = selectedId
    ? shipments.find((s) => s.id === selectedId)
    : null;

  const modes: ModeFilter[] = ["All", "Ocean", "Air", "Truck"];

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {modes.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                mode === m
                  ? "bg-cyan-500/25 text-cyan-100 ring-1 ring-cyan-500/40"
                  : "bg-white/5 text-slate-400 hover:bg-white/10"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
        <label className="relative block w-full sm:max-w-xs">
          <span className="sr-only">Search shipments</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search ID, lane, carrier, status…"
            className="w-full rounded-lg border border-white/10 bg-[#0c1018] py-2 pl-3 pr-3 text-sm text-slate-200 placeholder:text-slate-600 focus:border-cyan-500/50 focus:outline-none focus:ring-1 focus:ring-cyan-500/40"
          />
        </label>
      </div>

      <p className="text-xs text-slate-500">
        Showing {filtered.length} of {shipments.length} shipments
        {mode !== "All" ? ` · mode: ${mode}` : ""}
        {query ? ` · search: “${query}”` : ""}
      </p>

      <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0c1018]">
        <table className="w-full min-w-[860px] text-left text-sm">
          <thead className="border-b border-white/10 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3 font-medium">Shipment</th>
              <th className="py-3 font-medium">Lane</th>
              <th className="py-3 font-medium">Mode</th>
              <th className="py-3 font-medium">Carrier</th>
              <th className="py-3 font-medium">ETA</th>
              <th className="py-3 font-medium">Confidence</th>
              <th className="py-3 pr-4 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {filtered.map((shipment) => {
              const isSel = selectedId === shipment.id;
              return (
                <tr
                  key={shipment.id}
                  onClick={() =>
                    setSelectedId((id) => (id === shipment.id ? null : shipment.id))
                  }
                  className={`cursor-pointer text-slate-300 transition ${
                    isSel ? "bg-cyan-500/10" : "hover:bg-white/[0.03]"
                  }`}
                >
                  <td className="px-4 py-4 font-mono text-xs text-cyan-300">
                    {shipment.id}
                  </td>
                  <td className="py-4 text-xs">
                    {shipment.origin} → {shipment.dest}
                  </td>
                  <td className="py-4 text-xs">{shipment.mode}</td>
                  <td className="py-4 text-xs text-slate-400">
                    {shipment.carrier}
                  </td>
                  <td className="py-4 text-xs">{shipment.eta}</td>
                  <td className="py-4">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-24 overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400"
                          style={{ width: `${shipment.confidence}%` }}
                        />
                      </div>
                      <span className="text-xs text-slate-400">
                        {shipment.confidence}%
                      </span>
                    </div>
                  </td>
                  <td className="py-4 pr-4">
                    <span
                      className={`inline-flex rounded-md px-2 py-0.5 text-xs font-medium ring-1 ${shipmentStatusClass(
                        shipment.status,
                      )}`}
                    >
                      {shipment.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {selected && (
        <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-4 text-sm text-slate-200 ring-1 ring-cyan-500/20">
          <p className="text-xs font-semibold uppercase tracking-wide text-cyan-200/90">
            Selected · demo detail pane
          </p>
          <p className="mt-2">
            <span className="font-mono text-cyan-300">{selected.id}</span>
            {" — "}
            {selected.mode} via {selected.carrier}. ETA {selected.eta}. Confidence{" "}
            {selected.confidence}% (mock).
          </p>
          <p className="mt-2 text-xs text-slate-400">
            Click the row again to collapse. In production this would open milestones,
            documents, and exceptions.
          </p>
        </div>
      )}
    </div>
  );
}
