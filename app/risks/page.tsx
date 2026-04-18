import DemoShell from "@/components/DemoShell";
import RiskPanel from "@/components/risks/RiskPanel";

export default function RisksPage() {
  return (
    <DemoShell
      title="Risk & Alerts Panel"
      subtitle="A proactive view of what could go wrong, what is already going wrong, and what action needs to happen next."
    >
      <RiskPanel />
    </DemoShell>
  );
}

