import ComingSoonPage from "../../components/ComingSoonPage";
import { Stethoscope } from "lucide-react";

export default function SymptomsPatterns() {
  return (
    <ComingSoonPage
      title="Symptoms Patterns"
      subtitle="Learning ADHD"
      description="Detailed mapping of ADHD symptom clusters and co-occurring patterns — how they present, interact, and evolve across different contexts and life stages."
      icon={Stethoscope}
      accentColor="#38bdf8"
    />
  );
}
