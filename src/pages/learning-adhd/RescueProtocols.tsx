import ComingSoonPage from "../../components/ComingSoonPage";
import { ShieldAlert } from "lucide-react";

export default function RescueProtocols() {
  return (
    <ComingSoonPage
      title="Rescue Protocols (12)"
      subtitle="Learning ADHD"
      description="12 structured rescue protocols for managing acute ADHD crises — cognitive flooding, executive shutdown, emotional dysregulation, and more."
      icon={ShieldAlert}
      accentColor="#ef4444"
    />
  );
}
