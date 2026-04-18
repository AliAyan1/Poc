export type RunStatus = "on_track" | "delayed" | "blocked" | "at_risk";
export type Severity = "high" | "medium";
export type ThreadState = "waiting_on_reply" | "urgent" | "resolved";

export type RunNode = {
  id: string;
  kind: "supplier" | "shipment" | "production" | "output";
  title: string;
  subtitle: string;
  status: RunStatus;
  deps: string[];
  impact: string;
  etaLabel?: string;
};

export type Message = {
  from: string;
  time: string;
  text: string;
};

export type Thread = {
  id: string;
  group: { supplier?: string; shipment?: string; issue: string };
  state: ThreadState;
  summary: string;
  messages: Message[];
  linkedNodeIds: string[];
  lastUpdated: string;
};

export type RiskItem = {
  id: string;
  severity: Severity;
  title: string;
  detail: string;
  dueLabel: string;
  linkedNodeIds: string[];
};

export type FollowUp = {
  id: string;
  prompt: string;
  reason: string;
  linkedThreadId?: string;
  linkedNodeIds: string[];
  status: "pending" | "done";
};

export type CopilotQ = {
  id: string;
  q: string;
  a: string;
};

export const runNodes: RunNode[] = [
  {
    id: "sup-mushrooms",
    kind: "supplier",
    title: "Mushroom Supplier",
    subtitle: "Vantaa, FI · refrigerated ingredients",
    status: "delayed",
    deps: [],
    impact: "Delays the mushroom shipment; production can’t start without it.",
  },
  {
    id: "shp-mushrooms",
    kind: "shipment",
    title: "Mushroom shipment",
    subtitle: "Delayed at Finland hub (cold-chain inspection)",
    status: "blocked",
    deps: ["sup-mushrooms"],
    impact: "Impacts production start in 5 days if not released.",
    etaLabel: "ETA slipped +4d",
  },
  {
    id: "sup-bottles",
    kind: "supplier",
    title: "Bottle Supplier",
    subtitle: "Turku, FI · glass packaging",
    status: "at_risk",
    deps: [],
    impact: "Packaging readiness depends on damage replacement confirmation.",
  },
  {
    id: "shp-bottles",
    kind: "shipment",
    title: "Bottle shipment",
    subtitle: "Arrived damaged (pallet 3–4 cracked)",
    status: "delayed",
    deps: ["sup-bottles"],
    impact: "Blocks packaging line unless replacements arrive by Friday.",
    etaLabel: "Damage report filed",
  },
  {
    id: "prd-run",
    kind: "production",
    title: "Production slot",
    subtitle: "Line 2 · next run scheduled",
    status: "at_risk",
    deps: ["shp-mushrooms", "shp-bottles"],
    impact: "Slot may be lost if materials aren’t confirmed 48h prior.",
    etaLabel: "Start in 5d",
  },
  {
    id: "out-output",
    kind: "output",
    title: "Finished output",
    subtitle: "Bottled units ready for dispatch",
    status: "blocked",
    deps: ["prd-run"],
    impact: "Customer commitments at risk if production slips.",
  },
];

export const threads: Thread[] = [
  {
    id: "th-mushroom-delay",
    group: {
      supplier: "Mushroom Supplier",
      shipment: "Mushroom shipment",
      issue: "Delay / inspection hold",
    },
    state: "urgent",
    summary:
      "Cold-chain inspection is holding release. Need export docs + temp logger proof.",
    linkedNodeIds: ["shp-mushrooms", "sup-mushrooms", "prd-run"],
    lastUpdated: "12m ago",
    messages: [
      {
        from: "You",
        time: "11:02",
        text: "Can you confirm release time today? We have a production slot in 5 days.",
      },
      {
        from: "Supplier Ops",
        time: "11:07",
        text: "Inspection pending. They asked for temp logger data + revised packing list. We’re preparing now.",
      },
      {
        from: "Forwarder",
        time: "11:15",
        text: "If docs are submitted by 14:00, release is possible today. Otherwise earliest tomorrow.",
      },
    ],
  },
  {
    id: "th-bottle-damage",
    group: {
      supplier: "Bottle Supplier",
      shipment: "Bottle shipment",
      issue: "Damage / replacement",
    },
    state: "waiting_on_reply",
    summary:
      "Damage claim filed; awaiting replacement confirmation and dispatch date.",
    linkedNodeIds: ["shp-bottles", "sup-bottles", "prd-run"],
    lastUpdated: "6h ago",
    messages: [
      {
        from: "Warehouse",
        time: "08:10",
        text: "Pallets 3–4 cracked. 18% loss estimated. Photos uploaded to claim.",
      },
      {
        from: "You",
        time: "08:22",
        text: "Can you confirm replacement quantity + dispatch date today? Packaging line needs this Friday.",
      },
    ],
  },
  {
    id: "th-production-slot",
    group: { issue: "Production slot confirmation" },
    state: "urgent",
    summary:
      "Manufacturer needs confirmation 48h prior or slot may be reassigned.",
    linkedNodeIds: ["prd-run"],
    lastUpdated: "1h ago",
    messages: [
      {
        from: "Manufacturer",
        time: "10:05",
        text: "Please confirm materials readiness by EOD tomorrow to keep Line 2 slot.",
      },
      {
        from: "You",
        time: "10:11",
        text: "Tracking two inbound issues; will confirm within 24h. Can we hold the slot?",
      },
    ],
  },
];

export const risks: RiskItem[] = [
  {
    id: "risk-mushroom-impact",
    severity: "high",
    title: "Mushroom delay impacts production in 5 days",
    detail:
      "Inspection hold likely slips inbound by 24–48h unless docs submitted today.",
    dueLabel: "Today 14:00",
    linkedNodeIds: ["shp-mushrooms", "prd-run"],
  },
  {
    id: "risk-bottles-blocking",
    severity: "medium",
    title: "Bottle supplier unresponsive blocks packaging",
    detail:
      "No replacement confirmation in 6h. Packaging line needs replacements by Friday.",
    dueLabel: "Today",
    linkedNodeIds: ["shp-bottles", "prd-run"],
  },
  {
    id: "risk-slot-loss",
    severity: "high",
    title: "Production slot at risk without confirmation",
    detail:
      "Manufacturer requires readiness confirmation 48h prior or slot may be reassigned.",
    dueLabel: "EOD tomorrow",
    linkedNodeIds: ["prd-run"],
  },
];

export const followUps: FollowUp[] = [
  {
    id: "fu-bottle-48h",
    prompt: "Follow up with bottle supplier — no reply in 48h",
    reason: "Waiting on replacement confirmation; blocks packaging readiness.",
    linkedThreadId: "th-bottle-damage",
    linkedNodeIds: ["shp-bottles", "prd-run"],
    status: "pending",
  },
  {
    id: "fu-confirm-slot",
    prompt: "Confirm production slot with manufacturer",
    reason: "Slot may be reassigned if not confirmed 48h prior.",
    linkedThreadId: "th-production-slot",
    linkedNodeIds: ["prd-run"],
    status: "pending",
  },
  {
    id: "fu-adjust-timeline",
    prompt: "Shipment delay detected — adjust timeline and notify stakeholders",
    reason: "Mushroom hold threatens start date; update plan before it cascades.",
    linkedThreadId: "th-mushroom-delay",
    linkedNodeIds: ["shp-mushrooms", "prd-run", "out-output"],
    status: "pending",
  },
];

export const copilotQs: CopilotQ[] = [
  {
    id: "q-delay",
    q: "What’s going to delay my production?",
    a: "Two blockers: (1) Mushroom shipment is on inspection hold in Finland; release depends on docs by 14:00 today. (2) Bottle shipment arrived damaged; replacements must be confirmed for Friday. Without either, the production slot becomes at risk in 48h.",
  },
  {
    id: "q-today",
    q: "What do I need to do today?",
    a: "1) Push temp logger + revised packing list to release mushrooms by 14:00. 2) Call bottle supplier for replacement dispatch confirmation. 3) Send manufacturer a hold-the-slot message and commit to confirmation within 24h.",
  },
  {
    id: "q-blocked",
    q: "Where am I blocked?",
    a: "You’re blocked at the ingredients + packaging step: mushrooms are held at hub and bottles are damaged. Production and finished output are blocked downstream until those are cleared.",
  },
];

