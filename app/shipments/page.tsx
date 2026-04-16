import DemoShell from "@/components/DemoShell";
import ShipmentsInteractive from "@/components/shipments/ShipmentsInteractive";

export default function ShipmentsPage() {
  return (
    <DemoShell
      title="Shipment Control Tower"
      subtitle="Track ocean, air, and truck moves with confidence scoring, ETA monitoring, and exception-ready status badges."
    >
      <div className="space-y-4">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-[#0c1018] p-5">
            <p className="text-xs uppercase tracking-wide text-slate-500">
              In-transit value
            </p>
            <p className="mt-2 text-3xl font-semibold text-white">$18.4M</p>
            <p className="mt-1 text-xs text-slate-500">
              Across 412 active lanes
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#0c1018] p-5">
            <p className="text-xs uppercase tracking-wide text-slate-500">
              Delayed risk
            </p>
            <p className="mt-2 text-3xl font-semibold text-white">3 lanes</p>
            <p className="mt-1 text-xs text-slate-500">
              Customs, weather, and transship pressure
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#0c1018] p-5">
            <p className="text-xs uppercase tracking-wide text-slate-500">
              ETA model accuracy
            </p>
            <p className="mt-2 text-3xl font-semibold text-white">91%</p>
            <p className="mt-1 text-xs text-slate-500">
              Last 30 days against delivered milestones
            </p>
          </div>
        </div>

        <section className="rounded-2xl border border-white/10 bg-[#0c1018] p-5">
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="rounded-full bg-cyan-500/15 px-3 py-1 text-cyan-200">
              Interactive filters + search (demo)
            </span>
            <span className="rounded-full bg-white/5 px-3 py-1 text-slate-400">
              Click a row for detail
            </span>
          </div>
          <div className="mt-5">
            <ShipmentsInteractive />
          </div>
        </section>
      </div>
    </DemoShell>
  );
}
