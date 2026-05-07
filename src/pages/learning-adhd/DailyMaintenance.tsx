import ComingSoonPage from "../../components/ComingSoonPage";
import { Activity } from "lucide-react";

export default function LearningDailyMaintenance() {
  return (
    <ComingSoonPage
      title="Daily Maintenance"
      subtitle="Learning ADHD"
      description="Science-backed daily maintenance protocols for sustaining cognitive performance, managing energy, and building consistent behavioral habits."
      icon={Activity}
      accentColor="#10b981"
    />
  );
}
