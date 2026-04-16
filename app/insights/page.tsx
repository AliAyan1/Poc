import DemoShell from "@/components/DemoShell";
import InsightsInteractive from "@/components/insights/InsightsInteractive";

export default function InsightsPage() {
  return (
    <DemoShell
      title="AI Copilot"
      subtitle="A client-friendly preview of how natural-language workflows can surface risk, summarize emails, and recommend decisions."
    >
      <InsightsInteractive />
    </DemoShell>
  );
}
