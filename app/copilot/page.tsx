import DemoShell from "@/components/DemoShell";
import ContextCopilot from "@/components/copilot/ContextCopilot";

export default function CopilotPage() {
  return (
    <DemoShell
      title="AI Copilot"
      subtitle="Simple, contextual answers for the real questions during a broken run cycle: what delays us, what matters today, and where we are blocked."
    >
      <ContextCopilot />
    </DemoShell>
  );
}

