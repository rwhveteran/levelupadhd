import { useNavigate, useLocation } from "react-router-dom";
import { Home, Brain, Activity, FileText, ClipboardList, BookOpen } from "lucide-react";

const railItems = [
  { icon: Home, path: "/home", label: "Home" },
  { icon: Brain, path: "/assessment", label: "Assessment" },
  { icon: Activity, path: "/core-dashboard", label: "Dashboard" },
  { icon: ClipboardList, path: "/tracking-log", label: "Log" },
  { icon: FileText, path: "/our-research", label: "Research" },
  { icon: BookOpen, path: "/learn", label: "Learn" },
];

export default function IconRail() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div
      className="fixed top-0 left-0 h-screen w-14 flex flex-col items-center py-4 gap-2 z-50"
      style={{ background: "#081c2b", borderRight: "1px solid #0e2a3a" }}
    >
      {railItems.map(({ icon: Icon, path, label }) => {
        const isActive = location.pathname === path || location.pathname.startsWith(path + "/");
        return (
          <button
            key={path}
            onClick={() => navigate(path)}
            title={label}
            className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-200"
            style={
              isActive
                ? { background: "#12384c", color: "#2dd4bf" }
                : { color: "#4b7a8a" }
            }
            onMouseEnter={(e) => {
              if (!isActive) {
                (e.currentTarget as HTMLButtonElement).style.background = "#12384c";
                (e.currentTarget as HTMLButtonElement).style.color = "#fff";
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive) {
                (e.currentTarget as HTMLButtonElement).style.background = "";
                (e.currentTarget as HTMLButtonElement).style.color = "#4b7a8a";
              }
            }}
          >
            <Icon size={18} />
          </button>
        );
      })}
    </div>
  );
}
