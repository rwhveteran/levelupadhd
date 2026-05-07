import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ChevronDown, ChevronRight } from "lucide-react";

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <aside className="w-[280px] h-screen bg-[#071a2f] text-white flex flex-col px-4 py-6 overflow-y-auto">

      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center font-bold">
          ST
        </div>
        <div>
          <p className="text-sm text-gray-400">Good Day</p>
          <h2 className="font-semibold text-lg">A Smart Thing</h2>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-8">
        <ActionBox label="Capture Thought" onClick={() => alert("Open Thought Modal")} />
        <ActionBox label="Log Event" onClick={() => alert("Open Event Modal")} />
        <ActionBox label="Record Behavior" onClick={() => alert("Open Behavior Modal")} />
        <ActionBox label="Open App" onClick={() => navigate("/mobile-app")} />
      </div>

      <nav className="space-y-6 text-[15px]">

        <NavGroup title="PRIMARY">
          <Item label="Home" onClick={() => navigate("/")} active={isActive("/")} />
          <Item label="About our Platform" onClick={() => navigate("/about")} active={isActive("/about")} />
          <Item label="Control Panel" onClick={() => navigate("/control")} active={isActive("/control")} />
          <Item label="Mobile App" onClick={() => navigate("/mobile-app")} active={isActive("/mobile-app")} />
        </NavGroup>

        <NavGroup title="CORE SYSTEM">
          <Item label="Our Research" onClick={() => navigate("/research")} active={isActive("/research")} />
          <Item label="Core Engine" onClick={() => navigate("/core-engine")} active={isActive("/core-engine")} />
          <Item label="Instructions" onClick={() => navigate("/instructions")} active={isActive("/instructions")} />
          <Item label="ADHD Assessments" onClick={() => navigate("/assessments")} active={isActive("/assessments")} />
          <Item label="30-Day ADHD Guide" onClick={() => navigate("/guide-30")} active={isActive("/guide-30")} />
          <Item label="Behavior Log" onClick={() => navigate("/behavior-log")} active={isActive("/behavior-log")} />
          <Item label="Behavior Engine" onClick={() => navigate("/behavior-engine")} active={isActive("/behavior-engine")} />
          <Item label="Engine Weights" onClick={() => navigate("/engine-weight")} active={isActive("/engine-weight")} />
        </NavGroup>

        <CollapsibleNavGroup
          title="MASTER CASE STUDY"
          basePath="/master-case"
          items={[
            { label: "Overview", path: "/master-case" },
            { label: "Behavioral Profile", path: "/master-case/profile" },
            { label: "Thought Pattern Analysis", path: "/master-case/thoughts" },
            { label: "Project System Model", path: "/master-case/project-system" },
            { label: "Emotional Intelligence", path: "/master-case/emotional" },
            { label: "Engine Metrics Dashboard", path: "/master-case/dashboard" },
            { label: "Case Summary", path: "/master-case/summary" },
            { label: "Engine Weight System", path: "/master-case/engine-weights" },
            { label: "System Architecture", path: "/master-case/architecture" },
            { label: "Product Model", path: "/master-case/product" },
            { label: "Research Gap + Authority", path: "/master-case/research" },
          ]}
        />

        <NavGroup title="KNOWLEDGE">
          <Item label="Learn" onClick={() => navigate("/learn")} active={isActive("/learn")} />
          <Item label="ADHD Guide" onClick={() => navigate("/adhd-guide")} active={isActive("/adhd-guide")} />
          <Item label="Resources" onClick={() => navigate("/resources")} active={isActive("/resources")} />
          <Item label="Downloads" onClick={() => navigate("/downloads")} active={isActive("/downloads")} />
        </NavGroup>

        <NavGroup title="ORGANIZATION">
          <Item label="Leadership" onClick={() => navigate("/leadership")} active={isActive("/leadership")} />
        </NavGroup>

        <NavGroup title="SUPPORT">
          <Item label="Contact" onClick={() => navigate("/contact")} active={isActive("/contact")} />
          <Item label="Get Help" onClick={() => navigate("/help")} active={isActive("/help")} />
          <Item label="System Settings" onClick={() => navigate("/settings")} active={isActive("/settings")} />
        </NavGroup>

      </nav>

    </aside>
  );
}

function ActionBox({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <div
      onClick={onClick}
      className="bg-blue-600 hover:bg-blue-500 transition rounded-xl p-3 text-center text-sm font-medium cursor-pointer shadow-md"
    >
      {label}
    </div>
  );
}

function NavGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-xs text-gray-500 uppercase mb-2 tracking-wide">{title}</p>
      <div className="space-y-1">{children}</div>
    </div>
  );
}

function CollapsibleNavGroup({
  title,
  basePath,
  items,
}: {
  title: string;
  basePath: string;
  items: { label: string; path: string }[];
}) {
  const location = useLocation();
  const navigate = useNavigate();
  const isInSection = location.pathname.startsWith(basePath);
  const [open, setOpen] = useState(isInSection);

  return (
    <div>
      <button
        onClick={() => setOpen((v) => !v)}
        className={`w-full flex items-center justify-between text-xs uppercase tracking-wide mb-2 transition ${
          isInSection ? "text-blue-400" : "text-gray-500 hover:text-gray-300"
        }`}
      >
        <span>{title}</span>
        {open ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
      </button>

      {open && (
        <div className="space-y-1 pl-2 border-l border-[#1a3a5c] ml-1">
          {items.map((item) => (
            <div
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`px-3 py-2 rounded-lg cursor-pointer transition text-[14px] ${
                location.pathname === item.path
                  ? "bg-blue-600 text-white"
                  : "text-gray-300 hover:bg-blue-800/40"
              }`}
            >
              {item.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Item({
  label,
  onClick,
  active,
}: {
  label: string;
  onClick: () => void;
  active?: boolean;
}) {
  return (
    <div
      onClick={onClick}
      className={`px-4 py-2 rounded-lg cursor-pointer transition ${
        active ? "bg-blue-600 text-white" : "text-gray-300 hover:bg-blue-800/40"
      }`}
    >
      {label}
    </div>
  );
}
