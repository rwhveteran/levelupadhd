import ComingSoonPage from "../../components/ComingSoonPage";
import { MessageSquareWarning } from "lucide-react";

export default function IntrusiveThoughts() {
  return (
    <ComingSoonPage
      title="Intrusive Thoughts"
      subtitle="Learning ADHD"
      description="Understanding the nature, frequency, and triggers of intrusive thoughts in ADHD — patterns, severity mapping, and intervention strategies."
      icon={MessageSquareWarning}
      accentColor="#f59e0b"
    />
  );
}
