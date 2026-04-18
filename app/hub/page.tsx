import DemoShell from "@/components/DemoShell";
import CommsHub from "@/components/hub/CommsHub";

export default function HubPage() {
  return (
    <DemoShell
      title="Unified Communication Hub"
      subtitle="Everything normally chased in email, restructured by supplier, shipment, and issue so nothing gets lost in the run."
    >
      <CommsHub />
    </DemoShell>
  );
}

