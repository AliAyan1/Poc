export const demoNav = [
  { href: "/dashboard", label: "Dashboard", shortLabel: "Home" },
  { href: "/shipments", label: "Shipments", shortLabel: "Moves" },
  { href: "/suppliers", label: "Suppliers", shortLabel: "Vendors" },
  { href: "/inbox", label: "Inbox", shortLabel: "Email" },
  { href: "/insights", label: "AI Insights", shortLabel: "AI" },
] as const;

export function shipmentStatusClass(status: string) {
  const classes: Record<string, string> = {
    "At sea": "bg-cyan-500/20 text-cyan-100 ring-cyan-500/30",
    "In transit": "bg-indigo-500/20 text-indigo-100 ring-indigo-500/30",
    Transship: "bg-violet-500/20 text-violet-100 ring-violet-500/30",
    Customs: "bg-rose-500/20 text-rose-100 ring-rose-500/30",
    Delivered: "bg-emerald-500/20 text-emerald-100 ring-emerald-500/30",
  };

  return classes[status] ?? "bg-slate-500/20 text-slate-100 ring-slate-500/30";
}

export function alertClass(severity: string) {
  if (severity === "critical") {
    return "bg-rose-500/15 text-rose-200 ring-rose-500/30";
  }
  if (severity === "warning") {
    return "bg-amber-500/15 text-amber-200 ring-amber-500/30";
  }
  return "bg-sky-500/15 text-sky-200 ring-sky-500/30";
}

export function inventoryClass(status: string) {
  if (status === "critical") {
    return "text-rose-300 bg-rose-500/10 ring-rose-500/25";
  }
  if (status === "watch") {
    return "text-amber-300 bg-amber-500/10 ring-amber-500/25";
  }
  return "text-emerald-300 bg-emerald-500/10 ring-emerald-500/25";
}
