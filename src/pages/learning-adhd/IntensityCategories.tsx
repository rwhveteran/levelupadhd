import ComingSoonPage from "../../components/ComingSoonPage";
import { BarChart3 } from "lucide-react";

export default function IntensityCategories() {
  return (
    <ComingSoonPage
      title="Intensity Categories"
      subtitle="Learning ADHD"
      description="A classification framework for ADHD symptom intensity — defining severity tiers, behavioral markers at each level, and calibrated response strategies."
      icon={BarChart3}
      accentColor="#f59e0b"
    />
  );
}
