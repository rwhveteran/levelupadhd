import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ChevronDown, Link2, Hash, Sparkles, LayoutGrid, Brain } from "lucide-react";

type MetaIcon = "link" | "hash" | "sparkle" | "grid" | null;

interface NavItem {
  label: string;
  path: string;
  meta?: MetaIcon;
}

interface NavSection {
  label: string;
  badge?: string;
  color: string;
  items: NavItem[];
}

const sections: NavSection[] = [
  {
    label: "PRIMARY",
    badge: "1200+",
    color: "#2563eb",
    items: [
      { label: "Home", path: "/", meta: null },
      { label: "About Our Work", path: "/about", meta: "link" },
      { label: "Instructions", path: "/instructions", meta: "hash" },
      { label: "Evidence + Validation", path: "/innovation-validation", meta: "sparkle" },
      { label: "Hypothetical Perspectives", path: "/hypothesis", meta: null },
      { label: "Meet our Staff", path: "/staff", meta: "link" },
      { label: "Partners", path: "/partners", meta: "hash" },
      { label: "Get Involved", path: "/get-involved", meta: "sparkle" },
    ],
  },
  {
    label: "MASTER CASE STUDY",
    badge: "1199 — 810",
    color: "#374151",
    items: [
      { label: "Our Research", path: "/master-case", meta: "link" },
      { label: "Case Summary", path: "/master-case/summary", meta: "hash" },
      { label: "ADHD Research Labs", path: "/adhd-labs", meta: null },
      { label: "ADHD Case Study", path: "/master-case", meta: "sparkle" },
      { label: "Case Stats & Numbers", path: "/master-case/summary", meta: "hash" },
      { label: "Behavioral Metrics", path: "/master-case/dashboard", meta: "link" },
      { label: "Pattern Insights", path: "/master-case/thoughts", meta: null },
    ],
  },
  {
    label: "CORE SYSTEM",
    badge: "809 — 480",
    color: "#374151",
    items: [
      { label: "Dashboard", path: "/core-dashboard", meta: null },
      { label: "Core Engine", path: "/core-engine", meta: "hash" },
      { label: "Engine Architecture", path: "/core-architecture", meta: "link" },
      { label: "Module Integers", path: "/markers", meta: null },
      { label: "Behavioral Engine", path: "/behavior-engine", meta: "sparkle" },
    ],
  },
  {
    label: "ADHD ASSESSMENT",
    badge: "479 — 320",
    color: "#374151",
    items: [
      { label: "Take the Assessment", path: "/assessment", meta: "link" },
      { label: "Assessment Log", path: "/assessment-log", meta: "hash" },
    ],
  },
  {
    label: "EVENT / BEHAVIOR LOG",
    color: "#374151",
    items: [
      { label: "Tracking Log", path: "/tracking-log", meta: null },
      { label: "Add Idea / Event", path: "/add-event", meta: "sparkle" },
      { label: "Behavior Log", path: "/behavior-log", meta: "hash" },
    ],
  },
  {
    label: "KNOWLEDGE",
    color: "#374151",
    items: [
      { label: "Learn", path: "/learn", meta: null },
      { label: "Resources", path: "/resources", meta: "link" },
      { label: "30-Day Assessment", path: "/guide-30", meta: "hash" },
      { label: "6-Month Treatment", path: "/treatment", meta: "sparkle" },
      { label: "Downloads", path: "/downloads", meta: null },
    ],
  },
  {
    label: "SYSTEM",
    color: "#374151",
    items: [
      { label: "Control Panel", path: "/control", meta: "grid" },
      { label: "Settings", path: "/settings", meta: "hash" },
      { label: "Contact", path: "/contact", meta: null },
      { label: "Legal", path: "/legal", meta: "link" },
      { label: "Patent", path: "/patent", meta: null },
      { label: "Partners", path: "/partners", meta: "hash" },
      { label: "Help", path: "/help", meta: "sparkle" },
    ],
  },
];

function MetaIcon({ type }: { type: MetaIcon }) {
  if (!type) return null;
  const cls = "text-gray-500 flex-shrink-0";
  if (type === "link") return <Link2 size={13} className={cls} />;
  if (type === "hash") return <Hash size={13} className={cls} />;
  if (type === "sparkle") return <Sparkles size={13} className={cls} />;
  if (type === "grid") return <LayoutGrid size={13} className={cls} />;
  return null;
}

export default function NavPreview() {
  const location = useLocation();
  const navigate = useNavigate();

  const getDefaultOpen = () => {
    const result: Record<string, boolean> = {};
    sections.forEach((s, i) => {
      const inSection = s.items.some((item) => location.pathname === item.path);
      result[s.label] = i === 0 || inSection;
    });
    return result;
  };

  const [openSections, setOpenSections] = useState<Record<string, boolean>>(getDefaultOpen);
  const [activeTab, setActiveTab] = useState("PRIMARY");
  const [brainPhase, setBrainPhase] = useState<"idle" | "expand" | "flash1" | "flash2" | "flash3" | "contract">("idle");
  const [boltVisible, setBoltVisible] = useState(false);

  useEffect(() => {
    const runSequence = () => {
      setBrainPhase("expand");
      setBoltVisible(false);

      setTimeout(() => {
        setBoltVisible(true);
        setBrainPhase("flash1");
        setTimeout(() => {
          setBoltVisible(false);
          setTimeout(() => {
            setBoltVisible(true);
            setBrainPhase("flash2");
            setTimeout(() => {
              setBoltVisible(false);
              setTimeout(() => {
                setBoltVisible(true);
                setBrainPhase("flash3");
                setTimeout(() => {
                  setBoltVisible(false);
                  setBrainPhase("contract");
                  setTimeout(() => setBrainPhase("idle"), 400);
                }, 300);
              }, 250);
            }, 300);
          }, 250);
        }, 300);
      }, 400);
    };

    runSequence();
    const interval = setInterval(runSequence, 10000);
    return () => clearInterval(interval);
  }, []);

  const toggle = (label: string) => {
    setOpenSections((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  return (
    <div className="min-h-screen bg-[#0d1117] flex items-start justify-center py-10 px-4">
      <div className="w-[320px] bg-[#161b22] rounded-2xl overflow-hidden shadow-2xl border border-white/5">

        {/* HEADER */}
        <div className="flex items-center gap-3 px-4 pt-4 pb-2">
          <div className="relative flex-shrink-0 w-10 h-10 flex items-center justify-center">
            {brainPhase === "expand" && (
              <>
                <div className="absolute inset-0 rounded-full bg-blue-400/50 blur-xl scale-150 animate-ping" />
                <div className="absolute -inset-2 rounded-full bg-blue-500/20 blur-2xl" />
                <div className="absolute inset-0 rounded-full border-2 border-blue-400/60 scale-110 animate-ping" />
              </>
            )}
            {(brainPhase === "flash1" || brainPhase === "flash2" || brainPhase === "flash3") && (
              <>
                <div className="absolute inset-0 rounded-full bg-yellow-300/50 blur-xl scale-150" />
                <div className="absolute -inset-3 rounded-full bg-yellow-400/25 blur-2xl" />
              </>
            )}
            {brainPhase === "contract" && (
              <div className="absolute inset-0 rounded-full bg-blue-400/20 blur-lg" />
            )}
            <Brain
              size={28}
              className={`relative z-10 transition-all duration-300 ${
                brainPhase === "expand"
                  ? "scale-150 text-blue-200"
                  : brainPhase === "flash1" || brainPhase === "flash2" || brainPhase === "flash3"
                  ? "scale-140 text-yellow-200"
                  : brainPhase === "contract"
                  ? "scale-90 text-blue-400"
                  : "scale-100 text-blue-400"
              }`}
              style={{
                filter:
                  brainPhase === "expand"
                    ? "drop-shadow(0 0 8px rgba(96,165,250,1)) drop-shadow(0 0 16px rgba(96,165,250,0.7))"
                    : brainPhase === "flash1" || brainPhase === "flash2" || brainPhase === "flash3"
                    ? "drop-shadow(0 0 8px rgba(253,224,71,1)) drop-shadow(0 0 16px rgba(253,224,71,0.7))"
                    : undefined,
              }}
            />
            {boltVisible && (
              <svg
                className="absolute inset-0 w-full h-full z-20 pointer-events-none"
                viewBox="0 0 40 40"
                fill="none"
              >
                <path
                  d="M23 5 L14 20 L19 20 L17 35 L28 17 L23 17 Z"
                  fill="rgba(255,255,255,0.98)"
                  stroke="rgba(253,224,71,0.9)"
                  strokeWidth="1"
                  style={{ filter: "drop-shadow(0 0 6px rgba(253,224,71,1)) drop-shadow(0 0 12px rgba(255,255,255,0.8))" }}
                />
              </svg>
            )}
          </div>
          <div className="flex flex-col">
            <span className="text-base font-semibold text-white tracking-wide leading-tight">ADHD Cognitive Engine</span>
            <span className="text-[10px] text-gray-400 tracking-wider uppercase mt-0.5">Behavioral Intelligence System</span>
          </div>
        </div>

        {/* TOP TABS */}
        <div className="px-3 pt-1 pb-2">
          <div className="bg-[#0b162c] rounded-xl p-1 flex justify-between">
            {["PRIMARY", "CAPTURE", "INSIGHTS"].map((tab) => {
              const isActive = activeTab === tab;
              return (
                <div
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`
                    flex-1 text-center py-2 rounded-lg text-xs font-medium cursor-pointer transition-all
                    ${isActive ? "bg-[#1c2c4a] text-white shadow-inner" : "text-gray-400 hover:text-white"}
                  `}
                >
                  {tab}
                </div>
              );
            })}
          </div>
        </div>

        <div className="h-px bg-white/5 mx-3" />

        {/* Section List */}
        <div className="py-2 overflow-y-auto max-h-[75vh]">
          {sections.map((section) => {
            const isOpen = openSections[section.label];
            const isSectionActive = section.items.some((item) => location.pathname === item.path);

            return (
              <div key={section.label}>

                {/* Section Header Row */}
                <div
                  onClick={() => toggle(section.label)}
                  className={`
                    flex items-center gap-2 px-3 py-2 mx-1 rounded-lg cursor-pointer select-none group transition-all
                    ${isSectionActive ? "bg-[#2563eb]" : "hover:bg-white/5"}
                  `}
                >
                  <span className={`transition-transform ${isOpen ? "rotate-0" : "-rotate-90"} flex-shrink-0`}>
                    <ChevronDown
                      size={14}
                      className={isSectionActive ? "text-white" : "text-gray-500 group-hover:text-gray-300"}
                    />
                  </span>

                  <div
                    className="w-4 h-4 rounded-sm flex-shrink-0"
                    style={{ backgroundColor: isSectionActive ? "rgba(255,255,255,0.3)" : section.color }}
                  />

                  <span className={`flex-1 text-sm font-medium truncate ${isSectionActive ? "text-white" : "text-gray-300"}`}>
                    {section.label}
                  </span>

                  {section.badge && (
                    <span className={`text-xs flex-shrink-0 ${isSectionActive ? "text-blue-200" : "text-gray-500"}`}>
                      {section.badge}
                    </span>
                  )}
                </div>

                {/* Sub-items */}
                {isOpen && (
                  <div className="mb-1">
                    {section.items.map((item) => {
                      const itemActive = location.pathname === item.path;
                      return (
                        <div
                          key={item.label + item.path}
                          onClick={() => navigate(item.path)}
                          className={`
                            flex items-center gap-2 pl-10 pr-3 py-1.5 mx-1 rounded-lg cursor-pointer select-none transition-all
                            ${itemActive ? "bg-white/10 text-white" : "text-gray-400 hover:bg-white/5 hover:text-gray-200"}
                          `}
                        >
                          <div
                            className={`w-3.5 h-3.5 rounded-sm flex-shrink-0 transition-all duration-500 ${itemActive ? "animate-pulse" : ""}`}
                            style={{ backgroundColor: itemActive ? "#2563eb" : "#374151" }}
                          />
                          <span className="flex-1 text-sm truncate">{item.label}</span>
                          {item.meta && <MetaIcon type={item.meta} />}
                        </div>
                      );
                    })}
                  </div>
                )}

              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
