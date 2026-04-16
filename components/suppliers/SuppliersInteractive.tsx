"use client";

import { useState } from "react";
import { complianceItems, inventorySignals, suppliers } from "@/lib/demo-data";
import { inventoryClass } from "@/lib/demo-ui";

export default function SuppliersInteractive() {
  const [openSupplier, setOpenSupplier] = useState<string | null>(
    suppliers[0]?.name ?? null,
  );

  return (
    <div className="grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
      <section className="grid gap-4 md:grid-cols-2">
        {suppliers.map((supplier) => {
          const open = openSupplier === supplier.name;
          return (
            <article
              key={supplier.name}
              className={`rounded-2xl border bg-[#0c1018] p-5 transition ${
                open
                  ? "border-cyan-500/40 ring-1 ring-cyan-500/20"
                  : "border-white/10 hover:border-white/20"
              }`}
            >
              <button
                type="button"
                onClick={() =>
                  setOpenSupplier((n) => (n === supplier.name ? null : supplier.name))
                }
                className="w-full text-left"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-semibold text-white">
                      {supplier.name}
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      {supplier.region} · {supplier.tier} supplier · tap to{" "}
                      {open ? "collapse" : "expand"}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-semibold text-white">
                      {supplier.score}
                    </p>
                    <p className="text-[10px] uppercase tracking-wide text-slate-500">
                      Risk score
                    </p>
                  </div>
                </div>
              </button>

              <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/5">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-400"
                  style={{ width: `${supplier.score}%` }}
                />
              </div>

              {open && (
                <div className="mt-4 border-t border-white/5 pt-4">
                  <p className="text-xs font-medium text-slate-500">Open issues</p>
                  {supplier.issues.length === 0 ? (
                    <p className="mt-2 text-sm text-emerald-300">
                      No active issues flagged.
                    </p>
                  ) : (
                    <ul className="mt-2 space-y-2 text-sm text-slate-300">
                      {supplier.issues.map((issue) => (
                        <li key={issue} className="flex gap-2">
                          <span className="text-amber-400" aria-hidden>
                            •
                          </span>
                          {issue}
                        </li>
                      ))}
                    </ul>
                  )}
                  <p className="mt-3 text-xs text-slate-500">
                    Demo: in production you would open audits, score history, and
                    linked POs from here.
                  </p>
                </div>
              )}
            </article>
          );
        })}
      </section>

      <div className="space-y-4">
        <section className="rounded-2xl border border-white/10 bg-[#0c1018] p-5">
          <h2 className="text-sm font-semibold text-white">Inventory watchlist</h2>
          <div className="mt-4 space-y-3">
            {inventorySignals.map((item) => (
              <div
                key={`${item.sku}-${item.site}`}
                className="rounded-xl border border-white/5 bg-white/[0.02] p-3"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-xs text-slate-300">{item.sku}</p>
                    <p className="mt-1 text-xs text-slate-500">{item.site}</p>
                  </div>
                  <span
                    className={`inline-flex rounded-md px-2 py-0.5 text-xs font-medium ring-1 ${inventoryClass(
                      item.status,
                    )}`}
                  >
                    {item.daysCover}d
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-white/10 bg-[#0c1018] p-5">
          <h2 className="text-sm font-semibold text-white">Compliance pipeline</h2>
          <ul className="mt-4 divide-y divide-white/5">
            {complianceItems.map((item) => (
              <li
                key={item.doc}
                className="flex flex-col gap-2 py-3 text-sm text-slate-300"
              >
                <p className="font-medium text-slate-200">{item.doc}</p>
                <p className="text-xs text-slate-500">
                  Owner: {item.owner} · Due {item.due}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
