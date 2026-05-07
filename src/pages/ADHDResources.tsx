import ComingSoonPage from "../components/ComingSoonPage";
import { BookMarked } from "lucide-react";

export default function ADHDResources() {
  return (
    <ComingSoonPage
      title="Current Treatment Resources"
      subtitle="Clinical Resources"
      description="Curated clinical and evidence-based resources covering current ADHD treatment methodologies and intervention models."
      icon={BookMarked}
      accentColor="#0ea5e9"
    />
  );
}
