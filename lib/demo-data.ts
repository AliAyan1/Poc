export const kpis = [
  {
    label: "On-time in-full (OTIF)",
    value: "94.2%",
    delta: "+2.1%",
    deltaTone: "good" as const,
    hint: "Rolling 30 days · 412 lanes",
  },
  {
    label: "Avg. dwell (ports)",
    value: "38h",
    delta: "−6h",
    deltaTone: "good" as const,
    hint: "vs. prior month",
  },
  {
    label: "Supplier risk index",
    value: "42",
    delta: "−3",
    deltaTone: "good" as const,
    hint: "Lower is better · weighted",
  },
  {
    label: "Open exceptions",
    value: "17",
    delta: "+4",
    deltaTone: "bad" as const,
    hint: "SLA breaches & customs holds",
  },
];

export const shipments = [
  {
    id: "SH-90821",
    origin: "Ningbo, CN",
    dest: "Rotterdam, NL",
    mode: "Ocean",
    carrier: "Maersk",
    eta: "Apr 18, 06:00",
    status: "At sea" as const,
    confidence: 92,
  },
  {
    id: "SH-90807",
    origin: "Guadalajara, MX",
    dest: "Dallas, US",
    mode: "Truck",
    carrier: "J.B. Hunt",
    eta: "Apr 16, 14:30",
    status: "In transit" as const,
    confidence: 88,
  },
  {
    id: "SH-90794",
    origin: "Hamburg, DE",
    dest: "Chicago, US",
    mode: "Ocean",
    carrier: "Hapag-Lloyd",
    eta: "Apr 22, 11:00",
    status: "Transship" as const,
    confidence: 71,
  },
  {
    id: "SH-90788",
    origin: "Ho Chi Minh, VN",
    dest: "Los Angeles, US",
    mode: "Ocean",
    carrier: "ONE",
    eta: "Apr 19, 09:45",
    status: "Customs" as const,
    confidence: 54,
  },
  {
    id: "SH-90771",
    origin: "Memphis, US",
    dest: "Toronto, CA",
    mode: "Air",
    carrier: "FedEx Freight",
    eta: "Apr 16, 22:10",
    status: "Delivered" as const,
    confidence: 99,
  },
];

export const suppliers = [
  {
    name: "Pacific Components Ltd.",
    region: "APAC",
    tier: "T1",
    score: 78,
    issues: ["Lead time drift", "Doc mismatch (Apr)"],
  },
  {
    name: "Nordic Metals AS",
    region: "EMEA",
    tier: "T1",
    score: 91,
    issues: [] as string[],
  },
  {
    name: "Andes Agregados SA",
    region: "LATAM",
    tier: "T2",
    score: 64,
    issues: ["Port congestion exposure", "ESG watchlist"],
  },
  {
    name: "Great Lakes Packaging",
    region: "NA",
    tier: "T2",
    score: 83,
    issues: ["Carrier allocation"],
  },
];

export const alerts = [
  {
    id: "ALT-4412",
    severity: "critical" as const,
    title: "Customs hold — SH-90788",
    detail: "Missing HS code variance on carton 12–18. Broker engaged.",
    time: "12m ago",
  },
  {
    id: "ALT-4408",
    severity: "warning" as const,
    title: "Weather corridor — US Gulf",
    detail: "Depression track may add 18–30h to drayage on 3 POs.",
    time: "1h ago",
  },
  {
    id: "ALT-4401",
    severity: "info" as const,
    title: "Carrier EDI latency",
    detail: "Milestone feed delayed 45m (within tolerance). Monitoring.",
    time: "3h ago",
  },
];

export const inventorySignals = [
  { sku: "BRK-2204", site: "DFW-DC", daysCover: 9, status: "critical" as const },
  { sku: "FIL-A12", site: "ORD-HUB", daysCover: 22, status: "watch" as const },
  { sku: "CAS-09X", site: "LAX-DC", daysCover: 41, status: "ok" as const },
  { sku: "PMP-771", site: "YYZ-DC", daysCover: 15, status: "watch" as const },
];

export const complianceItems = [
  {
    doc: "C-TPAT validation",
    owner: "Security Ops",
    due: "Apr 20",
    state: "in_review" as const,
  },
  {
    doc: "REACH substance registry",
    owner: "Compliance",
    due: "Apr 28",
    state: "open" as const,
  },
  {
    doc: "Forced labor attestation (tier-2)",
    owner: "Procurement",
    due: "May 02",
    state: "submitted" as const,
  },
];

export const emails = [
  {
    id: "em-1",
    from: "broker@customslink.example",
    subject: "SH-90788 — document request (urgent)",
    preview:
      "Please provide revised commercial invoice with HS codes per carton. Hold code: C-8821. Expected resolution window 24–48h once received.",
    time: "11:42",
    unread: true,
    tags: ["Customs", "Ocean"],
    body: `Team,

We need the following for SH-90788 / BOL 778291:

1) Commercial invoice — HS codes aligned to packing list line items (cartons 12–18).
2) Mill certificate batch trace for lot LM-9031.

Port: Los Angeles — hold code C-8821. Reply-all with docs; we will file amendment same day.

Regards,
CustomsLink Brokerage`,
  },
  {
    id: "em-2",
    from: "ops@pacific-components.example",
    subject: "Re: PO 449812 — pull-in request",
    preview:
      "We can support +2k units by Apr 21 if carrier switches to premium LCL slot. Cost delta approx. 3.8%. Confirm by EOD.",
    time: "09:15",
    unread: true,
    tags: ["Supplier", "Capacity"],
    body: `Hi,

Re PO 449812: we can pull in 2,000 units to Apr 21 if we move to premium LCL (slot THU). Delta ~3.8% on freight. Need confirmation by 17:00 local.

Thanks,
Pacific Components Ops`,
  },
  {
    id: "em-3",
    from: "noreply@carrieredi.example",
    subject: "Milestone: SH-90821 departed transship hub",
    preview:
      "Event code DEP-TS received for container MSCU7720913. Next milestone: ETA Rotterdam (forecast stable).",
    time: "Yesterday",
    unread: false,
    tags: ["EDI", "Ocean"],
    body: `Automated milestone notification

Shipment: SH-90821
Container: MSCU7720913
Event: DEP-TS (transship departure)
Next: ETA Rotterdam — forecast unchanged`,
  },
  {
    id: "em-4",
    from: "risk@intel.example",
    subject: "Weekly risk digest — LATAM lanes",
    preview:
      "Highlights: Andean road closures (Apr 14–16), FX volatility on BRL, no change to tier-1 suppliers.",
    time: "Mon",
    unread: false,
    tags: ["Risk", "Digest"],
    body: `Weekly LATAM digest

- Road closures: Routes GYE–UIO impacted Apr 14–16; add 0.5–1.5d on affected POs.
- FX: BRL swing elevated hedging cost on 2 contracts (flagged in finance pack).
- Suppliers: No tier-1 score changes.

Full deck attached in platform.`,
  },
];

export const aiInsights = [
  {
    title: "Demand spike vs. constrained SKU",
    detail:
      "BRK-2204 sell-through up 18% WoW while inbound is delayed 4 days. Suggest alternate supplier quote + safety stock bump at ORD.",
    confidence: 86,
  },
  {
    title: "Carrier performance drift",
    detail:
      "J.B. Hunt on lane MX→TX: on-time down 6pts vs. 90d baseline. Consider tender reweight to secondary carrier for May cycle.",
    confidence: 79,
  },
  {
    title: "Documentation pattern",
    detail:
      "Three Asia→US filings missing HS granularity this month. Template update + supplier training likely reduces customs holds by ~35%.",
    confidence: 72,
  },
];

export const spendByCategory = [
  { label: "Raw materials", pct: 38 },
  { label: "Logistics", pct: 24 },
  { label: "Packaging", pct: 14 },
  { label: "Indirect", pct: 12 },
  { label: "Other", pct: 12 },
];

export const weeklyOtif = [
  { w: "W1", v: 91 },
  { w: "W2", v: 89 },
  { w: "W3", v: 93 },
  { w: "W4", v: 94 },
];
