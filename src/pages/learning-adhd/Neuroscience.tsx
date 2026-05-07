import ComingSoonPage from "../../components/ComingSoonPage";
import { Brain } from "lucide-react";

export default function LearningNeuroscience() {
  return (
    <ComingSoonPage
      title="Neuroscience of ADHD"
      subtitle="Learning ADHD"
      description="Deep dive into the neuroscientific foundations of ADHD — brain structure, neurotransmitter systems, and how they shape behavior and cognition."
      icon={Brain}
      accentColor="#00e5ff"
    />
  );
}
