import ComingSoonPage from "../components/ComingSoonPage";
import { Users } from "lucide-react";

export default function NationalPeerGroups() {
  return (
    <ComingSoonPage
      title="National Peer Groups"
      subtitle="Knowledge-Base"
      description="Directory of national peer support groups, communities, and networks for individuals living with ADHD and their families."
      icon={Users}
      accentColor="#0ea5e9"
    />
  );
}
