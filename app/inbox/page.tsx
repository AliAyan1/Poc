import DemoShell from "@/components/DemoShell";
import InboxInteractive from "@/components/inbox/InboxInteractive";

export default function InboxPage() {
  return (
    <DemoShell
      title="Operations Inbox"
      subtitle="Demonstrate how brokers, carriers, suppliers, and internal teams can work inside the same operational workspace."
    >
      <InboxInteractive />
    </DemoShell>
  );
}
