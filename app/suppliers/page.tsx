import DemoShell from "@/components/DemoShell";
import SuppliersInteractive from "@/components/suppliers/SuppliersInteractive";

export default function SuppliersPage() {
  return (
    <DemoShell
      title="Supplier Risk and Inventory"
      subtitle="Show how procurement, supply assurance, and compliance come together. Tap a supplier card to expand details."
    >
      <SuppliersInteractive />
    </DemoShell>
  );
}
