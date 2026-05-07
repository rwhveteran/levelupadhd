import ComingSoonPage from "../components/ComingSoonPage";
import { HeartPulse } from "lucide-react";

export default function TreatmentPrograms() {
  return (
    <ComingSoonPage
      title="Treatment Programs"
      subtitle="Knowledge-Base"
      description="Comprehensive listing of evidence-based treatment programs, intensive outpatient options, and specialized ADHD intervention tracks."
      icon={HeartPulse}
      accentColor="#38bdf8"
    />
  );
}
