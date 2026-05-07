import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ChevronDown, Link2, Hash, Sparkles, LayoutGrid, Brain } from "lucide-react";

type MetaIcon = "link" | "hash" | "sparkle" | "grid" | null;

interface NavItem {
  label: string;
  path: string;
  meta?: MetaIcon;
  badge?: string;
  badgeType?: "info" | "warning" | "alert";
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
      { label: "Home", path: "/home", meta: null },
      { label: "About Our Work", path: "/about", meta: "link" },
      { label: "Evidence + Validation", path: "/innovation-validation", meta: "sparkle" },
      { label: "Hypothetical Perspectives", path: "/hypothesis", meta: null },
    ],
  },
  {
    label: "MASTER CASE STUDY",
    badge: "1199 — 810",
    color: "#374151",
    items: [
      { label: "Our Research", path: "/our-research", meta: "link" },
      { label: "Case Overview", path: "/master-case", meta: "hash" },
      { label: "Case Summary", path: "/master-case/summary", meta: "hash" },
      { label: "Behavioral Metrics", path: "/master-case/dashboard", meta: "link" },
      { label: "Pattern Insights", path: "/master-case/thoughts", meta: null },
      { label: "Behavioral Profile", path: "/master-case/behavioral", meta: "sparkle" },
    ],
  },
  {
    label: "ADHD DAILY MAINTENANCE",
    color: "#374151",
    items: [
      { label: "Daily Maintenance Protocol", path: "/adhd-daily-maintenance", meta: "sparkle" },
    ],
  },
  {
    label: "ADHD + NEUROSCIENCE",
    color: "#374151",
    items: [
      { label: "Neuro Fundamentals", path: "/neuro-1", meta: null },
      { label: "Brain Systems + ADHD", path: "/neuro-2", meta: "sparkle" },
      { label: "Executive Function Control", path: "/neuro-3", meta: "hash" },
      { label: "PTSD Cognitive Processing", path: "/neuroscience/ptsd-cognitive-processing", meta: "sparkle", badge: "NEW", badgeType: "warning" },
    ],
  },
  {
    label: "INSTRUCTIONS",
    color: "#374151",
    items: [
      { label: "Platform Guide", path: "/instructions", meta: "link" },
    ],
  },
  {
    label: "TAKE THE ASSESSMENT",
    color: "#0e7490",
    items: [
      { label: "Take the Assessment", path: "/assessment", meta: "sparkle", badge: "NEW", badgeType: "info" },
    ],
  },
  {
    label: "CORE SYSTEM",
    badge: "809 — 480",
    color: "#374151",
    items: [
      { label: "Live Command System", path: "/vmdar", meta: "sparkle", badge: "LIVE", badgeType: "alert" },
      { label: "Dashboard", path: "/core-dashboard", meta: null },
      { label: "Patient Mental Diagnosis", path: "/patient-diagnosis", meta: "link" },
      { label: "Core Engine", path: "/core-engine", meta: "hash" },
      { label: "Core Intelligence Framework", path: "/core-framework", meta: "sparkle" },
      { label: "Master System Architecture", path: "/master-architecture", meta: "link" },
      { label: "Engine Architecture", path: "/core-architecture", meta: "link" },
      { label: "Module Integers", path: "/markers", meta: null },
      { label: "Behavioral Engine", path: "/behavior-engine", meta: "sparkle" },
      { label: "Psychiatric Medications", path: "/psychiatric-medications", meta: "hash" },
      { label: "Therapies & Meds", path: "/therapies-and-meds", meta: "sparkle" },
      { label: "Disorder Directory", path: "/disorders", meta: "grid" },
      { label: "Disorder Command Interface", path: "/disorder-engine", meta: "sparkle" },
      { label: "Patient Findings Report", path: "/patient-findings-report", meta: "sparkle", badge: "NEW", badgeType: "info" },
    ],
  },
  {
    label: "EVENT / BEHAVIOR LOG",
    color: "#374151",
    items: [
      { label: "Tracking Log", path: "/tracking-log", meta: null },
    ],
  },
  {
    label: "ADHD TREATMENT CLASS",
    badge: "479 — 320",
    color: "#374151",
    items: [
      { label: "ADHD Individual Coach Class", path: "/adhd-coaching", meta: "link" },
      { label: "Current Treatment Resources", path: "/adhd-resources", meta: "hash" },
      { label: "VA Treatment Programs", path: "/va-program", meta: "sparkle" },
    ],
  },
  {
    label: "VETERAN PTSD MODULE",
    color: "#7f1d1d",
    items: [
      { label: "Combat Brain Framework", path: "/ptsd-command-module", meta: "sparkle", badge: "NEW", badgeType: "warning" },
      { label: "Family Guide", path: "/ptsd-command-module/family-guide", meta: "link" },
      { label: "Clinical Integration", path: "/ptsd-command-module/clinical", meta: "hash" },
    ],
  },
  {
    label: "KNOWLEDGE-BASE",
    color: "#374151",
    items: [
      { label: "Learn ADHD", path: "/learn", meta: null },
      { label: "National Resources", path: "/national-resources", meta: "link" },
      { label: "National Peer Groups", path: "/national-peer-groups", meta: "link" },
      { label: "Treatment Programs", path: "/treatment-programs", meta: "sparkle" },
    ],
  },
  {
    label: "LEARNING ADHD",
    color: "#374151",
    items: [
      { label: "Neuroscience", path: "/learning/neuroscience", meta: "sparkle" },
      { label: "ADHD + Neuroscience", path: "/learning/adhd-neuroscience", meta: "sparkle" },
      { label: "Intrusive Thoughts", path: "/learning/intrusive-thoughts", meta: null },
      { label: "Visual Idea Flood", path: "/learning/visual-idea-flood", meta: null },
      { label: "Daily Maintenance", path: "/learning/daily-maintenance", meta: null },
      { label: "Rescue Protocols (12)", path: "/learning/rescue-protocols", meta: "sparkle" },
      { label: "Intensity Categories", path: "/learning/intensity-categories", meta: "hash" },
      { label: "100 Thought Patterns", path: "/learning/100-thought-patterns", meta: "hash" },
      { label: "Symptoms Patterns", path: "/learning/symptoms-patterns", meta: null },
    ],
  },
];

function SidebarMetaIcon({ type }: { type: MetaIcon }) {
  if (!type) return null;
  const cls = "text-zinc-600 flex-shrink-0";
  if (type === "link") return <Link2 size={11} className={cls} />;
  if (type === "hash") return <Hash size={11} className={cls} />;
  if (type === "sparkle") return <Sparkles size={11} className={cls} />;
  if (type === "grid") return <LayoutGrid size={11} className={cls} />;
  return null;
}

function ItemBadge({ label, type }: { label: string; type?: "info" | "warning" | "alert" }) {
  const styles = {
    info: { bg: "#0ea5e9", text: "#fff" },
    warning: { bg: "#f59e0b", text: "#000" },
    alert: { bg: "#ef4444", text: "#fff" },
  };
  const s = styles[type ?? "info"];
  return (
    <span
      className="text-[9px] font-bold tracking-wider px-1.5 py-0.5 rounded-full flex-shrink-0"
      style={{ backgroundColor: s.bg, color: s.text }}
    >
      {label}
    </span>
  );
}

function SubmenuBox({ children, visible }: { children: React.ReactNode; visible: boolean }) {
  return (
    <div
      className="mx-2 mb-1 rounded-[14px] overflow-hidden"
      style={{
        background: "rgba(20, 60, 70, 0.35)",
        border: "1px solid #1c4558",
        transformOrigin: "top",
        animation: visible ? "sidebarExpand 0.2s ease forwards" : "none",
        padding: "4px 0",
      }}
    >
      {children}
    </div>
  );
}

export default function UltraSidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const getDefaultOpen = () => {
    const active = sections.find((s) => s.items.some((item) => location.pathname === item.path));
    return active ? active.label : sections[0].label;
  };

  const [openSection, setOpenSection] = useState<string | null>(getDefaultOpen);
  const [activeTab, setActiveTab] = useState("Add Client");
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
    setOpenSection((prev) => (prev === label ? null : label));
  };

  return (
    <>
      <style>{`
        @keyframes sidebarExpand {
          from { opacity: 0; transform: scaleY(0.94); }
          to   { opacity: 1; transform: scaleY(1); }
        }
      `}</style>

      <div className="fixed top-0 left-14 h-screen w-[312px] bg-[#070f1e] flex flex-col border-r border-white/5 z-40 overflow-hidden">

        {/* HEADER */}
        <div className="flex items-center gap-3 px-4 pt-4 pb-2 flex-shrink-0">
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
                  ? "text-yellow-200"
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
        <div className="px-3 pt-1 pb-2 flex-shrink-0">
          <div className="bg-[#071a1f] rounded-xl p-1 flex justify-between gap-1">
            {["Add Client", "Diagnose", "Care Plan"].map((tab) => {
              const isActive = activeTab === tab;
              return (
                <div
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className="flex-1 text-center py-2 rounded-lg text-xs font-semibold cursor-pointer transition-all select-none"
                  style={
                    isActive
                      ? {
                          background: "linear-gradient(145deg, #1fa58f, #157a6c)",
                          color: "#fff",
                          boxShadow: "0 0 14px rgba(0,255,200,0.25)",
                        }
                      : {
                          background: "rgba(0,255,200,0.06)",
                          color: "#7ecdc4",
                        }
                  }
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      (e.currentTarget as HTMLDivElement).style.background = "rgba(0,255,200,0.12)";
                      (e.currentTarget as HTMLDivElement).style.color = "#b2f0e8";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      (e.currentTarget as HTMLDivElement).style.background = "rgba(0,255,200,0.06)";
                      (e.currentTarget as HTMLDivElement).style.color = "#7ecdc4";
                    }
                  }}
                >
                  {tab}
                </div>
              );
            })}
          </div>
        </div>

        <div className="h-px bg-white/5 mx-3 mb-1 flex-shrink-0" />

        {/* NAV SECTIONS */}
        <div className="flex-1 overflow-y-auto py-0.5">
          {sections.map((section) => {
            const isOpen = openSection === section.label;
            const isSectionActive = section.items.some((item) => location.pathname === item.path);

            return (
              <div key={section.label}>

                {/* SECTION HEADER */}
                <div
                  onClick={() => toggle(section.label)}
                  className="flex items-center gap-2 px-3 py-1.5 mx-2 rounded-lg cursor-pointer select-none group transition-all"
                  style={{ background: "transparent" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.03)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.background = "transparent";
                  }}
                >
                  <span className={`transition-transform duration-200 flex-shrink-0 ${isOpen ? "rotate-0" : "-rotate-90"}`}>
                    <ChevronDown
                      size={13}
                      className={isSectionActive ? "text-teal-400" : "text-zinc-600 group-hover:text-zinc-400"}
                    />
                  </span>
                  <div
                    className="w-3.5 h-3.5 rounded-sm flex-shrink-0"
                    style={{ backgroundColor: isSectionActive ? "#2dd4bf" : section.color }}
                  />
                  <span className={`flex-1 text-xs font-semibold tracking-wide truncate ${
                    isSectionActive ? "text-teal-300" : "text-zinc-400 group-hover:text-zinc-200"
                  }`}>
                    {section.label}
                  </span>
                  {section.badge && (
                    <span className={`text-[10px] flex-shrink-0 ${isSectionActive ? "text-teal-500" : "text-zinc-600"}`}>
                      {section.badge}
                    </span>
                  )}
                </div>

                {/* SUBMENU BOX */}
                {isOpen && (
                  <SubmenuBox visible={isOpen}>
                    {section.items.map((item) => {
                      const active = location.pathname === item.path;
                      return (
                        <div
                          key={item.label + item.path}
                          onClick={() => navigate(item.path)}
                          className="flex items-center gap-2 cursor-pointer select-none transition-all group"
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            padding: "6px 12px",
                            margin: "2px 10px",
                            borderRadius: "8px",
                            width: "calc(100% - 20px)",
                            transition: "all 0.25s ease",
                            lineHeight: "1.2",
                            ...(active
                              ? {
                                  background: "linear-gradient(90deg, rgba(60,200,180,0.15), rgba(60,200,180,0.08))",
                                  boxShadow: "inset 3px 0 0 rgba(80,220,200,0.7)",
                                }
                              : {}),
                          }}
                          onMouseEnter={(e) => {
                            if (!active) {
                              (e.currentTarget as HTMLDivElement).style.background =
                                "linear-gradient(90deg, rgba(60,200,180,0.12), rgba(60,200,180,0.06))";
                              (e.currentTarget as HTMLDivElement).style.boxShadow =
                                "inset 3px 0 0 rgba(80,220,200,0.3)";
                            }
                          }}
                          onMouseLeave={(e) => {
                            if (!active) {
                              (e.currentTarget as HTMLDivElement).style.background = "";
                              (e.currentTarget as HTMLDivElement).style.boxShadow = "";
                            }
                          }}
                        >
                          <div
                            className="w-1.5 h-1.5 rounded-full flex-shrink-0 transition-all"
                            style={{ backgroundColor: active ? "#2dd4bf" : "#1e3a4a" }}
                          />
                          <span
                            className={`flex-1 text-[13px] truncate transition-colors ${
                              active
                                ? "text-teal-300 font-semibold"
                                : "text-zinc-400 group-hover:text-zinc-200"
                            }`}
                          >
                            {item.label}
                          </span>
                          {item.badge && <ItemBadge label={item.badge} type={item.badgeType} />}
                          {item.meta && !item.badge && <SidebarMetaIcon type={item.meta} />}
                        </div>
                      );
                    })}
                  </SubmenuBox>
                )}

              </div>
            );
          })}
        </div>

      </div>
    </>
  );
}
