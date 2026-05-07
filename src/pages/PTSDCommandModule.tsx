import { useState } from "react";
import { Shield, Brain, AlertTriangle, FileText, Users, Stethoscope, ChevronDown, ChevronRight } from "lucide-react";

const combatTranslationData = [
  {
    combatTerm: "Secure perimeter",
    brainState: "Hypervigilance",
    nervousSystem: "Sympathetic activation",
    atHomeLooksLike: "Controlling the environment",
    regulationTool: "Predictable structure + schedules",
  },
  {
    combatTerm: "Break contact",
    brainState: "Flight response",
    nervousSystem: "Avoidance activation",
    atHomeLooksLike: "Leaving the room, withdrawing",
    regulationTool: "Tactical pause + diaphragmatic breath",
  },
  {
    combatTerm: "Weapons free",
    brainState: "Fight activation",
    nervousSystem: "Adrenaline spike",
    atHomeLooksLike: "Argument escalation, aggression",
    regulationTool: "Delay conversation — 20-min cool-down",
  },
  {
    combatTerm: "Eyes on threat",
    brainState: "Threat scanning",
    nervousSystem: "Amygdala override",
    atHomeLooksLike: "Scanning rooms, exits, people",
    regulationTool: "Grounding — 5-4-3-2-1 sensory check",
  },
  {
    combatTerm: "Stand to",
    brainState: "Pre-dawn alarm state",
    nervousSystem: "Cortisol surge at 0300-0500",
    atHomeLooksLike: "Insomnia, early waking, night watch",
    regulationTool: "Sleep protocol + low-light routine",
  },
  {
    combatTerm: "IED awareness",
    brainState: "Startle response",
    nervousSystem: "Exaggerated startle reflex",
    atHomeLooksLike: "Overreacting to sounds, backfires",
    regulationTool: "Progressive exposure + reframe narration",
  },
  {
    combatTerm: "Radio silence",
    brainState: "Emotional shutdown",
    nervousSystem: "Dorsal vagal collapse",
    atHomeLooksLike: "Emotional numbness, no response",
    regulationTool: "Gentle re-engagement — no pressure",
  },
  {
    combatTerm: "Fire mission",
    brainState: "Rage state",
    nervousSystem: "Full sympathetic flood",
    atHomeLooksLike: "Explosive anger, property destruction",
    regulationTool: "Remove from environment immediately",
  },
];

const heatMapLevels = [
  {
    level: "REGULATED",
    code: "GREEN",
    color: "#16a34a",
    bg: "rgba(22,163,74,0.12)",
    border: "rgba(22,163,74,0.35)",
    language: "Clear communication, problem-solving, humor",
    bodySymptoms: "Relaxed muscles, steady breath, normal heart rate",
    housingRisk: "Low — able to negotiate, maintain tenancy requirements",
    whatHelps: "Routine maintenance, connection, purpose-driven activity",
  },
  {
    level: "GUARDED",
    code: "YELLOW",
    color: "#ca8a04",
    bg: "rgba(202,138,4,0.12)",
    border: "rgba(202,138,4,0.35)",
    language: "Clipped responses, distraction, low engagement",
    bodySymptoms: "Mild muscle tension, shallow breath, restlessness",
    housingRisk: "Moderate — may miss appointments, reduce communication",
    whatHelps: "Reduce stimulation, structured activity, physical movement",
  },
  {
    level: "ACTIVATED",
    code: "ORANGE",
    color: "#ea580c",
    bg: "rgba(234,88,12,0.12)",
    border: "rgba(234,88,12,0.35)",
    language: "Reactive, defensive, short-fused",
    bodySymptoms: "Racing heart, jaw tension, elevated voice, pacing",
    housingRisk: "High — conflict risk, neighbor complaints, lease violations",
    whatHelps: "Tactical pause, remove from trigger, cold water on face/wrists",
  },
  {
    level: "DYSREGULATED",
    code: "RED",
    color: "#dc2626",
    bg: "rgba(220,38,38,0.12)",
    border: "rgba(220,38,38,0.35)",
    language: "Shutdown or explosive — no reasoning access",
    bodySymptoms: "Shaking, tunnel vision, dissociation, blackout rage",
    housingRisk: "Critical — eviction risk, police contact, emergency intervention",
    whatHelps: "Do not engage — safety protocol, crisis line, de-escalation space",
  },
];

const forms = [
  {
    name: "Combat Brain Activation Scale (CBAS)",
    description: "Daily self-assessment tool rating activation level from 0–10 across 6 domains",
    forUse: "Veterans, Peer Support, Case Managers",
  },
  {
    name: "Early Warning Signals Tracker",
    description: "14-day log identifying personal pre-escalation patterns before they reach critical levels",
    forUse: "Individual use, therapy integration",
  },
  {
    name: "Trigger Stacking Log",
    description: "Documents compounding stressors that build to dysregulation over hours or days",
    forUse: "Clinical sessions, HUD-VASH check-ins",
  },
  {
    name: "Family Translation Worksheet",
    description: "Side-by-side behavioral translation guide for partners and family members",
    forUse: "Couples counseling, family psychoeducation",
  },
  {
    name: "Shared Regulation Agreement",
    description: "Mutual household plan for responding to escalation — agreed upon during regulation",
    forUse: "Household, couples, transitional housing programs",
  },
  {
    name: "Whole Health Action Plan",
    description: "VA-aligned 6-domain regulation plan connecting PTSD management to overall wellness",
    forUse: "VA Whole Health workshops, primary care integration",
  },
];

const familyScripts = [
  { avoid: "Calm down.", use: "I see you're keyed up. Let's take a tactical pause." },
  { avoid: "Why are you always so angry?", use: "Your nervous system is in threat mode. That's not a choice." },
  { avoid: "You're being controlling.", use: "You need perimeter security right now. What would help you feel safe?" },
  { avoid: "Just talk to me.", use: "I'm here when you're ready. No pressure on timing." },
  { avoid: "You're scaring me.", use: "I need to step back for a few minutes. I'm not leaving — I'm giving you space." },
  { avoid: "This is ridiculous.", use: "This is your nervous system, not your character. I know the difference." },
];

const clinicalLinks = [
  {
    domain: "Whole Health",
    connection: "PTSD regulation maps directly to the VA Whole Health Circle of Health — mind, body, spirit, relationships, surroundings.",
    risk: "Dysregulation disrupts all 8 domains simultaneously.",
  },
  {
    domain: "Trauma-Informed Care",
    connection: "This framework operationalizes TIC principles by naming safety, trustworthiness, and autonomy in language veterans already use.",
    risk: "Standard care language can re-traumatize without cultural translation.",
  },
  {
    domain: "Housing Stabilization",
    connection: "Activation levels directly predict tenancy risk. Green = stable. Orange and Red = active housing threat.",
    risk: "Unmanaged dysregulation leads to lease violations, eviction, and return to homelessness.",
  },
  {
    domain: "Substance Use Prevention",
    connection: "Activation without regulation tools leads to self-medication. This framework provides non-substance regulation alternatives.",
    risk: "Relapse most commonly occurs at Orange/Red states without a regulation plan.",
  },
  {
    domain: "Continuity of Care",
    connection: "Appointment attendance, engagement, and care plan adherence are directly impacted by activation state at time of visit.",
    risk: "Veterans in Yellow+ states often no-show or disengage from care entirely.",
  },
];

type SectionKey = "overview" | "charts" | "heatmap" | "forms" | "family" | "clinical";

export default function PTSDCommandModule() {
  const [activeSection, setActiveSection] = useState<SectionKey>("overview");

  const sections: { key: SectionKey; label: string; icon: React.ReactNode }[] = [
    { key: "overview", label: "Command Brief", icon: <Shield size={15} /> },
    { key: "charts", label: "Combat Translation", icon: <Brain size={15} /> },
    { key: "heatmap", label: "Activation Heat Map", icon: <AlertTriangle size={15} /> },
    { key: "forms", label: "Clinical Forms", icon: <FileText size={15} /> },
    { key: "family", label: "Family Guide", icon: <Users size={15} /> },
    { key: "clinical", label: "Clinical Integration", icon: <Stethoscope size={15} /> },
  ];

  return (
    <div className="min-h-screen bg-[#04090f] text-white">
      <div className="max-w-6xl mx-auto px-6 py-10">

        {/* PAGE HEADER */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[10px] font-bold tracking-widest text-teal-400 uppercase bg-teal-400/10 border border-teal-400/20 px-3 py-1 rounded-full">
              VETERAN PTSD MODULE
            </span>
            <span className="text-[10px] font-bold tracking-widest text-amber-400 uppercase bg-amber-400/10 border border-amber-400/20 px-3 py-1 rounded-full">
              HUD-VASH ALIGNED
            </span>
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight mb-2">
            Combat Brain Translation &amp; Regulation Framework
          </h1>
          <p className="text-slate-400 text-base max-w-2xl">
            Structured, Trauma-Informed, Housing-Stability Aligned. Operational translation of trauma into functional stability tools.
          </p>
        </div>

        {/* SECTION NAV */}
        <div className="flex flex-wrap gap-2 mb-8 pb-6 border-b border-white/5">
          {sections.map((s) => (
            <button
              key={s.key}
              onClick={() => setActiveSection(s.key)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all"
              style={
                activeSection === s.key
                  ? {
                      background: "linear-gradient(145deg, #1fa58f, #157a6c)",
                      color: "#fff",
                      boxShadow: "0 0 12px rgba(0,255,200,0.2)",
                    }
                  : {
                      background: "rgba(255,255,255,0.04)",
                      color: "#94a3b8",
                    }
              }
            >
              {s.icon}
              {s.label}
            </button>
          ))}
        </div>

        {/* SECTION: COMMAND BRIEF */}
        {activeSection === "overview" && (
          <div className="space-y-6">
            <div
              className="rounded-2xl p-8 border"
              style={{
                background: "linear-gradient(145deg, #0a1f2e, #081729)",
                borderColor: "rgba(0,255,200,0.15)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
              }}
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-teal-400/10 border border-teal-400/25 flex items-center justify-center flex-shrink-0">
                  <Shield size={22} className="text-teal-400" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white mb-1">COMMAND BRIEF — OPERATIONAL OVERVIEW</h2>
                  <p className="text-teal-400 text-sm font-medium tracking-wide">CLASSIFICATION: CLINICAL / EDUCATIONAL — NOT FOR DIAGNOSTIC USE</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xs font-bold tracking-widest text-slate-400 uppercase mb-2">MISSION</h3>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      Translate combat nervous system responses into functional, non-clinical language that Veterans, families, case managers, and housing staff can use to prevent escalation and protect housing stability.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xs font-bold tracking-widest text-slate-400 uppercase mb-2">CORE STATEMENT</h3>
                    <div
                      className="rounded-xl p-4 border"
                      style={{ background: "rgba(0,255,200,0.06)", borderColor: "rgba(0,255,200,0.2)" }}
                    >
                      <p className="text-teal-200 text-sm font-semibold italic leading-relaxed">
                        "This is not an excuse. This is an explanation."
                      </p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xs font-bold tracking-widest text-slate-400 uppercase mb-2">FOR USE BY</h3>
                    <ul className="space-y-1.5">
                      {["Veterans with combat PTSD", "Family members and partners", "HUD-VASH Case Managers", "VA Whole Health staff", "Peer support specialists", "Transitional housing program staff"].map((item) => (
                        <li key={item} className="flex items-center gap-2 text-sm text-slate-300">
                          <div className="w-1.5 h-1.5 rounded-full bg-teal-400 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="border-t border-white/5 pt-6">
                <h3 className="text-xs font-bold tracking-widest text-slate-400 uppercase mb-4">NEUROLOGICAL BASIS</h3>
                <p className="text-slate-300 text-sm leading-relaxed mb-3">
                  Survival responses are automatic neurological patterns shaped by training and trauma exposure. The combat brain does not distinguish between a battlefield and a living room. It responds to perceived threat patterns — not actual present-moment danger.
                </p>
                <p className="text-slate-300 text-sm leading-relaxed">
                  The amygdala, which processes threat, operates faster than the prefrontal cortex, which processes reasoning. During activation, rational communication becomes neurologically inaccessible — not willfully withheld.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { label: "Combat Terms Translated", value: "8+", sub: "Behavioral equivalents mapped" },
                { label: "Activation Levels", value: "4", sub: "Green through Red risk states" },
                { label: "Clinical Forms", value: "6", sub: "Assessment and tracking tools" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl p-5 border text-center"
                  style={{ background: "rgba(255,255,255,0.02)", borderColor: "rgba(255,255,255,0.06)" }}
                >
                  <div className="text-3xl font-bold text-teal-400 mb-1">{stat.value}</div>
                  <div className="text-sm font-semibold text-white mb-0.5">{stat.label}</div>
                  <div className="text-xs text-slate-500">{stat.sub}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SECTION: COMBAT TRANSLATION CHARTS */}
        {activeSection === "charts" && (
          <div className="space-y-6">
            <div className="mb-2">
              <h2 className="text-xl font-bold text-white mb-1">Combat Behavior Translation Matrix</h2>
              <p className="text-slate-400 text-sm">Each combat behavior mapped to its neurological origin and civilian equivalent, with a regulation tool for each state.</p>
            </div>
            <div
              className="rounded-2xl border overflow-hidden"
              style={{ borderColor: "rgba(255,255,255,0.08)" }}
            >
              <div
                className="grid grid-cols-5 gap-0 px-4 py-3 text-[10px] font-bold tracking-widest text-slate-500 uppercase border-b"
                style={{ borderColor: "rgba(255,255,255,0.06)", background: "rgba(0,0,0,0.3)" }}
              >
                <div>Combat Term</div>
                <div>Brain State</div>
                <div>Nervous System</div>
                <div>At Home</div>
                <div>Regulation Tool</div>
              </div>
              {combatTranslationData.map((row, i) => (
                <div
                  key={i}
                  className="grid grid-cols-5 gap-0 px-4 py-4 border-b text-sm transition-all"
                  style={{
                    borderColor: "rgba(255,255,255,0.04)",
                    background: i % 2 === 0 ? "rgba(255,255,255,0.01)" : "transparent",
                  }}
                >
                  <div className="font-semibold text-teal-300 pr-3">{row.combatTerm}</div>
                  <div className="text-amber-300 pr-3 font-medium">{row.brainState}</div>
                  <div className="text-slate-400 pr-3 text-xs">{row.nervousSystem}</div>
                  <div className="text-slate-300 pr-3 text-xs">{row.atHomeLooksLike}</div>
                  <div className="text-emerald-400 text-xs">{row.regulationTool}</div>
                </div>
              ))}
            </div>
            <div
              className="rounded-xl p-5 border"
              style={{ background: "rgba(0,255,200,0.04)", borderColor: "rgba(0,255,200,0.12)" }}
            >
              <p className="text-slate-300 text-sm leading-relaxed">
                <span className="text-teal-400 font-semibold">Clinical Note:</span> These translations are not diagnostic criteria. They are functional behavioral equivalents designed to reduce misattribution of neurological responses as character flaws, willful defiance, or abusive intent.
              </p>
            </div>
          </div>
        )}

        {/* SECTION: ACTIVATION HEAT MAP */}
        {activeSection === "heatmap" && (
          <div className="space-y-6">
            <div className="mb-2">
              <h2 className="text-xl font-bold text-white mb-1">Survival Mode Activation Heat Map</h2>
              <p className="text-slate-400 text-sm">Four activation states with language, body symptoms, housing risk level, and regulation approach for each.</p>
            </div>
            <div className="space-y-4">
              {heatMapLevels.map((level) => (
                <div
                  key={level.code}
                  className="rounded-2xl p-6 border"
                  style={{ background: level.bg, borderColor: level.border }}
                >
                  <div className="flex items-center gap-3 mb-5">
                    <div
                      className="w-4 h-4 rounded-full flex-shrink-0"
                      style={{ backgroundColor: level.color, boxShadow: `0 0 10px ${level.color}` }}
                    />
                    <span className="text-lg font-bold" style={{ color: level.color }}>
                      {level.code}
                    </span>
                    <span className="text-white font-semibold text-base">{level.level}</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {[
                      { label: "Language", value: level.language },
                      { label: "Body Symptoms", value: level.bodySymptoms },
                      { label: "Housing Risk", value: level.housingRisk },
                      { label: "What Helps", value: level.whatHelps },
                    ].map((item) => (
                      <div key={item.label}>
                        <div className="text-[10px] font-bold tracking-widest text-slate-500 uppercase mb-1.5">{item.label}</div>
                        <p className="text-slate-300 text-xs leading-relaxed">{item.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div
              className="rounded-xl p-5 border"
              style={{ background: "rgba(220,38,38,0.06)", borderColor: "rgba(220,38,38,0.2)" }}
            >
              <p className="text-slate-300 text-sm leading-relaxed">
                <span className="text-red-400 font-semibold">HUD-VASH Housing Risk Note:</span> Activation at Orange and Red states significantly increases the probability of lease violations, neighbor conflicts, and eviction proceedings. Early identification of Yellow state is the critical intervention point.
              </p>
            </div>
          </div>
        )}

        {/* SECTION: CLINICAL FORMS */}
        {activeSection === "forms" && (
          <div className="space-y-6">
            <div className="mb-2">
              <h2 className="text-xl font-bold text-white mb-1">Clinical Assessment Forms</h2>
              <p className="text-slate-400 text-sm">Formalized tools for peer support, clinical sessions, VA Whole Health workshops, and transitional housing programs.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {forms.map((form, i) => (
                <div
                  key={i}
                  className="rounded-2xl p-6 border transition-all hover:border-teal-400/25 group"
                  style={{
                    background: "rgba(255,255,255,0.02)",
                    borderColor: "rgba(255,255,255,0.07)",
                  }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-8 h-8 rounded-lg bg-teal-400/10 border border-teal-400/20 flex items-center justify-center flex-shrink-0">
                      <FileText size={14} className="text-teal-400" />
                    </div>
                    <span className="text-[9px] font-bold tracking-widest text-slate-500 uppercase border border-white/10 rounded px-2 py-0.5">
                      PDF Ready
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-white mb-2">{form.name}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed mb-3">{form.description}</p>
                  <div className="text-[10px] font-semibold text-teal-500 tracking-wide">FOR USE: {form.forUse}</div>
                </div>
              ))}
            </div>
            <div
              className="rounded-xl p-5 border"
              style={{ background: "rgba(0,255,200,0.04)", borderColor: "rgba(0,255,200,0.12)" }}
            >
              <p className="text-slate-300 text-sm leading-relaxed">
                These forms are designed for program-level implementation across peer support groups, couples counseling, VA Whole Health workshops, and transitional housing intake processes. Print-ready PDF versions are in development.
              </p>
            </div>
          </div>
        )}

        {/* SECTION: FAMILY GUIDE */}
        {activeSection === "family" && (
          <div className="space-y-6">
            <div className="mb-2">
              <h2 className="text-xl font-bold text-white mb-1">Understanding the Combat Brain at Home</h2>
              <p className="text-slate-400 text-sm">A guide for families, partners, and caregivers. Families need scripts — not theory.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div
                className="rounded-2xl p-6 border"
                style={{ background: "rgba(220,38,38,0.07)", borderColor: "rgba(220,38,38,0.2)" }}
              >
                <h3 className="text-sm font-bold text-red-300 mb-3 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-red-400" />
                  WHAT IT IS NOT
                </h3>
                <ul className="space-y-2">
                  {["Attitude or disrespect", "A choice or willful behavior", "A character flaw", "An attempt to control you", "A sign they don't love you", "Something they can 'just stop'"].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs text-slate-300">
                      <div className="w-1 h-1 rounded-full bg-red-400 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div
                className="rounded-2xl p-6 border"
                style={{ background: "rgba(22,163,74,0.07)", borderColor: "rgba(22,163,74,0.2)" }}
              >
                <h3 className="text-sm font-bold text-emerald-300 mb-3 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-400" />
                  WHAT IT IS
                </h3>
                <ul className="space-y-2">
                  {["Amygdala-driven survival wiring", "Automatic neurological response", "Threat-pattern recognition from training", "Pre-verbal, pre-rational brain activation", "Nervous system — not personality", "A wound that needs a regulation plan"].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs text-slate-300">
                      <div className="w-1 h-1 rounded-full bg-emerald-400 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                <Users size={15} className="text-teal-400" />
                Communication Scripts — Replace These Phrases
              </h3>
              <div className="space-y-3">
                {familyScripts.map((script, i) => (
                  <div
                    key={i}
                    className="rounded-xl overflow-hidden border"
                    style={{ borderColor: "rgba(255,255,255,0.06)" }}
                  >
                    <div
                      className="flex items-center gap-3 px-4 py-3"
                      style={{ background: "rgba(220,38,38,0.08)" }}
                    >
                      <span className="text-[9px] font-bold tracking-widest text-red-400 uppercase flex-shrink-0">AVOID</span>
                      <span className="text-red-200 text-sm">{script.avoid}</span>
                    </div>
                    <div
                      className="flex items-center gap-3 px-4 py-3"
                      style={{ background: "rgba(22,163,74,0.08)" }}
                    >
                      <span className="text-[9px] font-bold tracking-widest text-emerald-400 uppercase flex-shrink-0">USE &nbsp;&nbsp;&nbsp;</span>
                      <span className="text-emerald-200 text-sm font-medium">{script.use}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div
              className="rounded-xl p-5 border"
              style={{ background: "rgba(0,255,200,0.04)", borderColor: "rgba(0,255,200,0.12)" }}
            >
              <p className="text-slate-300 text-sm leading-relaxed">
                <span className="text-teal-400 font-semibold">Key Principle:</span> Intervene at Level 2 (Yellow — Guarded) before the system reaches Level 4 (Red — Dysregulated). Once dysregulation is complete, reasoning and language are neurologically offline.
              </p>
            </div>
          </div>
        )}

        {/* SECTION: CLINICAL INTEGRATION */}
        {activeSection === "clinical" && (
          <div className="space-y-6">
            <div className="mb-2">
              <h2 className="text-xl font-bold text-white mb-1">Clinical Integration Framework</h2>
              <p className="text-slate-400 text-sm">Connecting PTSD regulation directly to federal program alignment, housing stability, and relapse prevention.</p>
            </div>

            <div className="space-y-4">
              {clinicalLinks.map((item, i) => (
                <div
                  key={i}
                  className="rounded-2xl p-6 border"
                  style={{ background: "rgba(255,255,255,0.02)", borderColor: "rgba(255,255,255,0.07)" }}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-9 h-9 rounded-lg bg-teal-400/10 border border-teal-400/20 flex items-center justify-center flex-shrink-0">
                      <Stethoscope size={15} className="text-teal-400" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-bold text-white mb-2">{item.domain}</h3>
                      <p className="text-slate-300 text-sm leading-relaxed mb-3">{item.connection}</p>
                      <div
                        className="flex items-start gap-2 rounded-lg px-3 py-2 text-xs"
                        style={{ background: "rgba(220,38,38,0.08)", borderLeft: "3px solid rgba(220,38,38,0.5)" }}
                      >
                        <AlertTriangle size={11} className="text-red-400 flex-shrink-0 mt-0.5" />
                        <span className="text-red-300">{item.risk}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div
              className="rounded-2xl p-7 border"
              style={{
                background: "linear-gradient(145deg, #0a1f2e, #081729)",
                borderColor: "rgba(0,255,200,0.2)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
              }}
            >
              <h3 className="text-base font-bold text-teal-300 mb-4">Survival Dominance Risk Matrix</h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                Unmanaged survival dominance — persistent activation above Green — increases probability of:
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {["Missed VA appointments", "Conflict escalation", "Lease violations", "Social isolation", "Substance relapse", "Return to homelessness"].map((risk) => (
                  <div
                    key={risk}
                    className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-xs font-medium"
                    style={{ background: "rgba(220,38,38,0.1)", borderLeft: "2px solid rgba(220,38,38,0.4)", color: "#fca5a5" }}
                  >
                    <ChevronRight size={10} className="flex-shrink-0" />
                    {risk}
                  </div>
                ))}
              </div>
              <p className="text-teal-300 text-sm font-semibold mt-5">
                This framework links PTSD regulation directly to eviction prevention and housing stability outcomes.
              </p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
