import ComingSoonPage from "../components/ComingSoonPage";
import { Layers } from "lucide-react";

export default function MasterArchitecture() {
  return (
    <ComingSoonPage
      title="Master System Architecture"
      subtitle="System Architecture"
      description="High-level structural overview of the entire cognitive engine system and its interconnected modules."
      icon={Layers}
      accentColor="#38bdf8"
    />
  );
}
