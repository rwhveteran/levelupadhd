import ComingSoonPage from "../components/ComingSoonPage";
import { Globe } from "lucide-react";

export default function NationalResources() {
  return (
    <ComingSoonPage
      title="National ADHD Resources"
      subtitle="Knowledge-Base"
      description="A curated directory of national organizations, hotlines, clinics, and programs supporting ADHD diagnosis, treatment, and ongoing care."
      icon={Globe}
      accentColor="#00e5ff"
    />
  );
}
