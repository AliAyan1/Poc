import Link from "next/link";
import DemoShell from "@/components/DemoShell";
import {
  alerts,
  inventorySignals,
  kpis,
  shipments,
  spendByCategory,
  weeklyOtif,
} from "@/lib/demo-data";
import {
  alertClass,
  inventoryClass,
  shipmentStatusClass,
} from "@/lib/demo-ui";

export default function DashboardPage() {
  return (
    <DemoShell
      title="Executive Command Center"
      subtitle="A live-looking operations view across transport, inventory, supplier exposure, compliance, and urgent communications."
    >
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {kpis.map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-transparent p-5 shadow-lg shadow-black/20"
            >
              <p className="text-xs uppercase tracking-wide text-slate-500">
                {kpi.label}
              </p>
              <div className="mt-3 flex items-end justify-between gap-3">
                <p className="text-3xl font-semibold tracking-tight text-white">
                  {kpi.value}
                </p>
                <span
                  className={`rounded-md px-2 py-1 text-xs font-medium ${
                    kpi.deltaTone === "good"
                      ? "bg-emerald-500/15 text-emerald-300"
                      : "bg-rose-500/15 text-rose-300"
                  }`}
                >
                  {kpi.delta}
                </span>
              </div>
              <p className="mt-2 text-xs text-slate-500">{kpi.hint}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <section className="rounded-2xl border border-white/10 bg-[#0c1018] p-5 lg:col-span-2">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-white">OTIF trend</h2>
              <span className="text-xs text-slate-500">Last 4 weeks</span>
            </div>
            <div className="mt-5 flex h-44 items-end gap-3">
              {weeklyOtif.map((bar) => (
                <div
                  key={bar.w}
                  className="flex flex-1 flex-col items-center gap-2"
                >
                  <div
                    className="w-full rounded-t-md bg-gradient-to-t from-cyan-600/80 to-cyan-400/90 shadow-lg shadow-cyan-500/20"
                    style={{ height: `${bar.v}%`, minHeight: "24px" }}
                  />
                  <span className="text-[10px] text-slate-500">{bar.w}</span>
                  <span className="text-xs text-slate-300">{bar.v}%</span>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-white/10 bg-[#0c1018] p-5">
            <h2 className="text-sm font-semibold text-white">
              Spend by category
            </h2>
            <ul className="mt-4 space-y-3">
              {spendByCategory.map((row) => (
                <li key={row.label}>
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>{row.label}</span>
                    <span className="text-slate-300">{row.pct}%</span>
                  </div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-white/5">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400"
                      style={{ width: `${row.pct}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="grid gap-4 xl:grid-cols-[1.15fr_1fr_0.85fr]">
          <section className="rounded-2xl border border-white/10 bg-[#0c1018] p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-white">
                Active exceptions
              </h2>
              <Link href="/inbox" className="text-xs text-cyan-300">
                Open inbox
              </Link>
            </div>
            <ul className="mt-4 space-y-3">
              {alerts.map((alert) => (
                <li
                  key={alert.id}
                  className="rounded-xl border border-white/5 bg-white/[0.02] p-3"
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-1 inline-flex h-2 w-2 shrink-0 rounded-full ring-2 ${alertClass(alert.severity)}`}
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-slate-200">
                        {alert.title}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {alert.detail}
                      </p>
                      <p className="mt-2 text-[10px] uppercase tracking-wide text-slate-600">
                        {alert.time}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-white/10 bg-[#0c1018] p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-white">
                Shipment snapshot
              </h2>
              <Link href="/shipments" className="text-xs text-cyan-300">
                View all
              </Link>
            </div>
            <div className="mt-4 space-y-3">
              {shipments.slice(0, 4).map((shipment) => (
                <div
                  key={shipment.id}
                  className="rounded-xl border border-white/5 bg-white/[0.02] p-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-mono text-xs text-cyan-300">
                      {shipment.id}
                    </p>
                    <span
                      className={`inline-flex rounded-md px-2 py-0.5 text-[10px] font-medium ring-1 ${shipmentStatusClass(
                        shipment.status,
                      )}`}
                    >
                      {shipment.status}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-200">
                    {shipment.origin} to {shipment.dest}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {shipment.mode} · {shipment.carrier} · ETA {shipment.eta}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-white/10 bg-[#0c1018] p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-white">
                Inventory watchlist
              </h2>
              <Link href="/suppliers" className="text-xs text-cyan-300">
                Risk view
              </Link>
            </div>
            <ul className="mt-4 space-y-3">
              {inventorySignals.map((row) => (
                <li
                  key={`${row.sku}-${row.site}`}
                  className="rounded-xl border border-white/5 bg-white/[0.02] p-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-mono text-xs text-slate-300">
                        {row.sku}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">{row.site}</p>
                    </div>
                    <span
                      className={`inline-flex rounded-md px-2 py-0.5 text-xs font-medium ring-1 ${inventoryClass(
                        row.status,
                      )}`}
                    >
                      {row.daysCover}d
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </DemoShell>
  );
}
