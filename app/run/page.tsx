import DemoShell from "@/components/DemoShell";
import RunTimeline from "@/components/run/RunTimeline";

export default function RunPage() {
  return (
    <DemoShell
      title="Your Last Run — Reimagined"
      subtitle="A control center for chaos: one run cycle, the real problems, and exactly where the chain is breaking."
    >
      <RunTimeline />
    </DemoShell>
  );
}

