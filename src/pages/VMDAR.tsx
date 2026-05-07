import { useState, useEffect } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { useNavigate } from "react-router-dom";
import { Activity, AlertTriangle, FileText, Pill, Shield, StickyNote, Flag, LayoutDashboard, RefreshCw, X, Printer, BrainCircuit, ChevronDown } from "lucide-react";
import PatientCommandPanel from "../components/PatientCommandPanel";

const TABS = [
  { id: "summary", label: "Summary", icon: LayoutDashboard },
  { id: "assessments", label: "Assessments", icon: FileText },
  { id: "symptoms", label: "Symptoms", icon: Activity },
  { id: "treatment", label: "Treatment", icon: Shield },
  { id: "medications", label: "Medications", icon: Pill },
  { id: "va", label: "VA Resources", icon: Shield },
  { id: "notes", label: "Notes", icon: StickyNote },
  { id: "flags", label: "Flags", icon: Flag },
];

interface MetricSignal {
  name: string;
  value: number;
}

interface Metric {
  title: string;
  value: number;
  color: string;
  explanation: string;
  what: string;
  signals: MetricSignal[];
  backPoints?: string[];
  action?: string;
}

const METRICS: Metric[] = [
  {
    title: "Cognitive Load",
    value: 72,
    color: "#2dd4bf",
    explanation: "How hard your brain is working right now.",
    what: "High = brain is overloaded and making more errors. Yours is close to the overload threshold.",
    backPoints: [
      "Mental fatigue builds faster than normal",
      "Error rate increases under pressure",
      "Focus becomes harder to sustain",
      "Decision-making slows significantly",
    ],
    action: "Reduce input, simplify tasks, prioritize recovery periods",
    signals: [
      { name: "Active task count", value: 74 },
      { name: "Information input rate", value: 69 },
      { name: "Working memory pressure", value: 77 },
      { name: "Decision fatigue index", value: 68 },
    ],
  },
  {
    title: "Drift Index",
    value: 58,
    color: "#f59e0b",
    explanation: "How much your attention wanders off task.",
    what: "Low = focused. High = distracted. Yours means you lose focus sometimes but can recover.",
    backPoints: [
      "Attention slips away from tasks mid-work",
      "Re-engaging takes more effort than average",
      "Task switching increases cognitive cost",
      "Sustained output is inconsistent",
    ],
    action: "Use time-blocking and single-task focus windows",
    signals: [
      { name: "Mind wandering rate", value: 61 },
      { name: "Re-focus latency", value: 55 },
      { name: "Task disengagement freq", value: 57 },
      { name: "Vigilance decay rate", value: 59 },
    ],
  },
  {
    title: "Emotional Stress",
    value: 64,
    color: "#ef4444",
    explanation: "How much stress is currently affecting you.",
    what: "Low = calm. High = pressure is building. Yours means stress is noticeably affecting mood and focus.",
    backPoints: [
      "Stress is actively interfering with thinking",
      "Mood regulation requires more effort",
      "Emotional spikes disrupt task flow",
      "Physical tension may compound fatigue",
    ],
    action: "Regulate with breathwork, movement breaks, and reduced triggers",
    signals: [
      { name: "Cortisol proxy score", value: 67 },
      { name: "Autonomic arousal", value: 62 },
      { name: "Emotional spike frequency", value: 65 },
      { name: "Perceived stress level", value: 62 },
    ],
  },
  {
    title: "Execution Failure",
    value: 49,
    color: "#f59e0b",
    explanation: "How often tasks don't get finished.",
    what: "Low = you follow through. High = things don't get done. Yours means you sometimes struggle to complete tasks.",
    backPoints: [
      "Tasks get started but stall at completion",
      "Initiation barriers delay key work",
      "Follow-through breaks under distraction",
      "Incomplete loops build backlog pressure",
    ],
    action: "Use completion rituals and shrink task scope before starting",
    signals: [
      { name: "Task abandonment rate", value: 51 },
      { name: "Initiation failure score", value: 47 },
      { name: "Derailment frequency", value: 50 },
      { name: "Follow-through deficit", value: 48 },
    ],
  },
  {
    title: "Focus Stability",
    value: 61,
    color: "#2dd4bf",
    explanation: "How steady and consistent your attention is.",
    what: "High = locked in. Low = jumping around. Yours is okay but not strong — focus drifts under pressure.",
    backPoints: [
      "Attention jumps between tasks too easily",
      "Sustained deep work is difficult to enter",
      "Noise and interruption break concentration",
      "Performance drops after focus breaks",
    ],
    action: "Create low-distraction work environments and protect focus blocks",
    signals: [
      { name: "Sustained attention span", value: 63 },
      { name: "Attention consistency", value: 59 },
      { name: "Distraction resistance", value: 62 },
      { name: "On-task recovery speed", value: 60 },
    ],
  },
  {
    title: "Impulse Control",
    value: 54,
    color: "#f59e0b",
    explanation: "How well you control urges before acting.",
    what: "High = controlled. Low = reactive. Yours means you sometimes act too quickly before thinking it through.",
    backPoints: [
      "Decisions happen before full evaluation",
      "Reactive responses replace planned ones",
      "Behavioral override is inconsistent",
      "Impulse latency is shorter than optimal",
    ],
    action: "Add pause protocols before committing — write before acting",
    signals: [
      { name: "Response inhibition score", value: 56 },
      { name: "Trigger reactivity", value: 52 },
      { name: "Behavioral override rate", value: 55 },
      { name: "Impulse latency", value: 53 },
    ],
  },
  {
    title: "Sleep Quality",
    value: 46,
    color: "#ef4444",
    explanation: "How well your brain recovers at night.",
    what: "Low = tired. High = refreshed. Yours is below healthy range — the brain is not recovering fully during sleep.",
    backPoints: [
      "Brain is not fully restoring overnight",
      "REM cycles are interrupted or shortened",
      "Fatigue carries over into the next day",
      "Cognitive deficits compound without recovery",
    ],
    action: "Prioritize sleep hygiene — reduce screens, standardize bedtime",
    signals: [
      { name: "Sleep duration consistency", value: 48 },
      { name: "Night interruptions", value: 38 },
      { name: "REM cycle estimation", value: 46 },
      { name: "Wake stability", value: 50 },
      { name: "Fatigue carryover", value: 43 },
      { name: "Sleep onset time", value: 44 },
      { name: "Screen exposure before sleep", value: 35 },
      { name: "Recovery response", value: 48 },
    ],
  },
  {
    title: "Recovery Score",
    value: 68,
    color: "#22c55e",
    explanation: "How well you bounce back after stress or setbacks.",
    what: "High = resilient. Low = slow to recover. Yours is okay — you recover, but not at full strength.",
    backPoints: [
      "You recover from stress, but incompletely",
      "Emotional reset takes longer than baseline",
      "Adaptive coping is present but not optimized",
      "Full resilience is within reach with support",
    ],
    action: "Build recovery rituals — structured rest, reflection, and reset",
    signals: [
      { name: "Post-stress rebound speed", value: 70 },
      { name: "Emotional reset time", value: 66 },
      { name: "Baseline restoration rate", value: 69 },
      { name: "Adaptive coping score", value: 67 },
    ],
  },
];


export default function VMDAR() {
  const [tab, setTab] = useState("summary");
  const [showPanel, setShowPanel] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#020617] text-white">

      {/* PATIENT COMMAND PANEL */}
      <div className="px-4 pt-4">
        <PatientCommandPanel onExecutiveSummary={() => setShowPanel(true)} />
      </div>

      {/* CONTROL BAR */}
      <div className="flex items-center gap-1 px-4 py-2 bg-[#06152b]/50 border-b border-blue-500/10 overflow-x-auto">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium whitespace-nowrap transition-all ${
              tab === id
                ? "bg-teal-500/20 text-teal-300 border border-teal-500/30"
                : "text-zinc-400 hover:text-zinc-200 hover:bg-white/5"
            }`}
          >
            <Icon size={12} />
            {label.toUpperCase()}
          </button>
        ))}
      </div>

      {/* STATS GRID */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 p-4">
        {METRICS.map((m) => (
          <MetricCard key={m.title} {...m} />
        ))}
      </div>

      {/* LIVE TREND PANEL */}
      <LiveTrendPanel />

      {/* CLINICAL COMMAND GRID */}
      <ClinicalCommandGrid />

      {/* TAB CONTENT */}
      <div className="px-4 pb-6">
        {tab === "summary" && <SummaryTab navigate={navigate} />}
        {tab === "assessments" && <AssessmentsTab />}
        {tab === "symptoms" && <SymptomsTab />}
        {tab === "treatment" && <TreatmentTab />}
        {tab === "medications" && <MedicationsTab navigate={navigate} />}
        {tab === "va" && <VATab />}
        {tab === "notes" && <NotesTab />}
        {tab === "flags" && <FlagsTab />}
      </div>

      {/* EXECUTIVE PANEL OVERLAY */}
      {showPanel && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm"
            onClick={() => setShowPanel(false)}
          />
          <ExecutivePanel onClose={() => setShowPanel(false)} />
        </>
      )}

    </div>
  );
}

/* ==============================
   EXECUTIVE PANEL
============================== */
const FINDINGS = [
  { title: "Severe Cognitive Overload", percent: 82, detail: "Brain processing capacity is critically strained" },
  { title: "Emotional Instability", percent: 76, detail: "Mood regulation is consistently disrupted" },
  { title: "Executive Dysfunction", percent: 71, detail: "Planning and task completion are significantly impaired" },
  { title: "Impulse Control Issues", percent: 65, detail: "Acting without thinking is occurring frequently" },
  { title: "Sleep Disruption", percent: 60, detail: "Rest quality is insufficient for recovery" },
  { title: "Motivation Drop", percent: 58, detail: "Drive to initiate tasks is below baseline" },
  { title: "Attention Drift", percent: 55, detail: "Sustained focus is difficult to maintain" },
  { title: "Memory Strain", percent: 52, detail: "Short-term recall is under measurable stress" },
  { title: "Stress Sensitivity", percent: 49, detail: "Reactions to minor stressors are amplified" },
  { title: "Behavioral Stability", percent: 44, detail: "Consistent behavior patterns are mostly intact" },
];

const ACTION_STEPS = [
  "Reduce cognitive load immediately — simplify daily task structure",
  "Introduce structured daily routine with fixed anchor points",
  "Begin targeted trauma-focused therapy this cycle",
  "Monitor emotional triggers with a daily log",
  "Review sleep protocol and adjust Prazosin timing",
];

function ExecutivePanel({ onClose }: { onClose: () => void }) {
  const critical = FINDINGS.filter((f) => f.percent > 75).length;
  const elevated = FINDINGS.filter((f) => f.percent > 60 && f.percent <= 75).length;

  return (
    <div className="fixed right-0 top-0 h-full w-full max-w-[420px] bg-[#020617] border-l border-teal-500/20 z-50 flex flex-col shadow-2xl shadow-teal-900/20">

      {/* HEADER */}
      <div className="flex items-center justify-between px-5 py-4 bg-[#06152b] border-b border-teal-500/15 flex-shrink-0">
        <div className="flex items-center gap-2">
          <BrainCircuit size={16} className="text-teal-400" />
          <span className="text-sm font-semibold text-zinc-200 tracking-wide">Executive Summary</span>
        </div>
        <button
          onClick={onClose}
          className="text-zinc-500 hover:text-zinc-200 transition p-1"
        >
          <X size={16} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">

        {/* PATIENT CONTEXT */}
        <div className="bg-gradient-to-br from-[#061A22] to-[#08232A] shadow-[inset_0_1px_0_rgba(255,255,255,0.02)] border border-teal-400/15 rounded-xl p-4">
          <div className="text-[10px] text-teal-400 tracking-widest uppercase mb-2 font-semibold">Patient Overview</div>
          <div className="text-sm text-zinc-300 leading-relaxed">
            Robert Hendrix is experiencing high levels of stress and difficulty staying focused.
            His brain is working harder than normal, which is causing mistakes, frustration,
            and emotional ups and downs throughout the day.
          </div>
          <div className="flex items-center gap-3 mt-3 pt-3 border-t border-teal-500/10">
            <div className="text-center">
              <div className="text-lg font-semibold text-red-400">{critical}</div>
              <div className="text-[10px] text-zinc-600 uppercase tracking-wide">Critical</div>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div className="text-center">
              <div className="text-lg font-semibold text-yellow-400">{elevated}</div>
              <div className="text-[10px] text-zinc-600 uppercase tracking-wide">Elevated</div>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div className="text-center">
              <div className="text-lg font-semibold text-green-400">{FINDINGS.length - critical - elevated}</div>
              <div className="text-[10px] text-zinc-600 uppercase tracking-wide">Stable</div>
            </div>
          </div>
        </div>

        {/* TOP 10 FINDINGS */}
        <div>
          <div className="text-[10px] text-teal-400 tracking-widest uppercase mb-3 font-semibold">Ranked Findings — Severity Order</div>
          <div className="space-y-2">
            {FINDINGS.map((f, i) => {
              const isRed = f.percent > 75;
              const isYellow = f.percent > 60 && f.percent <= 75;
              const barColor = isRed ? "bg-red-500" : isYellow ? "bg-yellow-400" : "bg-green-400";
              const textColor = isRed ? "text-red-400" : isYellow ? "text-yellow-400" : "text-green-400";
              const borderColor = isRed ? "border-red-500/25" : isYellow ? "border-yellow-500/20" : "border-green-500/15";

              return (
                <div key={i} className={`bg-gradient-to-br from-[#061A22] to-[#08232A] shadow-[inset_0_1px_0_rgba(255,255,255,0.02)] border ${borderColor} rounded-xl p-3`}>
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-zinc-600 w-4 flex-shrink-0">{i + 1}.</span>
                      <span className="text-xs text-zinc-200 font-medium">{f.title}</span>
                    </div>
                    <span className={`text-xs font-semibold ${textColor}`}>{f.percent}%</span>
                  </div>
                  <div className="h-1.5 bg-[#020617] rounded-full overflow-hidden mb-1.5">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${barColor}`}
                      style={{ width: `${f.percent}%` }}
                    />
                  </div>
                  <div className="text-[10px] text-zinc-600 leading-relaxed">{f.detail}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ACTION PLAN */}
        <div>
          <div className="text-[10px] text-teal-400 tracking-widest uppercase mb-3 font-semibold">Recommended Actions</div>
          <div className="bg-gradient-to-br from-[#061A22] to-[#08232A] shadow-[inset_0_1px_0_rgba(255,255,255,0.02)] border border-teal-400/15 rounded-xl p-4 space-y-2.5">
            {ACTION_STEPS.map((step, i) => (
              <div key={i} className="flex items-start gap-2.5 text-sm text-zinc-300">
                <span className="flex-shrink-0 w-4 h-4 rounded-full border border-teal-500/30 bg-teal-500/10 text-[10px] text-teal-400 flex items-center justify-center mt-0.5 font-semibold">
                  {i + 1}
                </span>
                <span className="leading-relaxed text-xs">{step}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* FOOTER */}
      <div className="flex-shrink-0 px-5 py-4 border-t border-teal-500/10 bg-[#06152b]">
        <div className="text-[10px] text-zinc-600 mb-3 text-center">
          Report generated: {new Date().toLocaleString()} &bull; VET-0001 &bull; Dr. M. Okafor
        </div>
        <button
          onClick={() => window.print()}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded border border-green-500/40 text-green-400 text-sm font-medium hover:bg-green-500/10 hover:border-green-500/60 transition-all"
        >
          <Printer size={14} />
          Print Executive Report
        </button>
      </div>

    </div>
  );
}

/* ==============================
   METRIC CARD
============================== */
function MetricCard({ title, value, color, explanation, signals, backPoints, action }: Metric) {
  const [showBack, setShowBack] = useState(false);

  const status =
    value >= 70 ? "High" :
    value >= 50 ? "Moderate" :
    "Low";

  const statusStyle =
    value >= 70
      ? { bg: "rgba(239,68,68,0.1)", border: "rgba(239,68,68,0.25)", text: "#f87171" }
      : value >= 50
      ? { bg: "rgba(245,158,11,0.1)", border: "rgba(245,158,11,0.25)", text: "#fbbf24" }
      : { bg: "rgba(34,197,94,0.1)", border: "rgba(34,197,94,0.25)", text: "#4ade80" };

  return (
    <div
      className="relative rounded-xl overflow-hidden cursor-pointer"
      style={{ height: "230px" }}
      onMouseEnter={() => setShowBack(true)}
      onMouseLeave={() => setShowBack(false)}
    >
      {/* FRONT PANEL */}
      <div
        className="absolute inset-0 p-4 flex flex-col justify-between transition-transform duration-350 ease-in-out"
        style={{
          background: "linear-gradient(145deg, #061a22, #04161f)",
          border: "1px solid rgba(45,212,191,0.1)",
          transform: showBack ? "translateY(-100%)" : "translateY(0%)",
          zIndex: 2,
          willChange: "transform",
        }}
      >
        <div>
          <div className="text-sm font-semibold text-zinc-200 mb-1">{title}</div>
          <div className="text-2xl font-bold mb-2" style={{ color }}>{value}%</div>
          <div className="h-1.5 bg-[#020617] rounded-full overflow-hidden mb-3">
            <div
              className="h-full rounded-full"
              style={{ width: `${value}%`, backgroundColor: color, transition: "width 0.7s ease" }}
            />
          </div>
          <span
            className="text-xs font-semibold px-2 py-1 rounded border"
            style={{ backgroundColor: statusStyle.bg, borderColor: statusStyle.border, color: statusStyle.text }}
          >
            {status}
          </span>
        </div>
        <div>
          <p className="text-xs text-zinc-300 leading-relaxed">{explanation}</p>
          <p className="text-[10px] text-teal-500/70 mt-2 tracking-wide">HOVER FOR ANALYSIS</p>
        </div>
      </div>

      {/* BACK PANEL */}
      <div
        className="absolute inset-0 p-4 flex flex-col justify-between transition-transform duration-350 ease-in-out"
        style={{
          background: "linear-gradient(145deg, #0b2e36, #0a2630)",
          border: "1px solid rgba(45,212,191,0.25)",
          transform: showBack ? "translateY(0%)" : "translateY(100%)",
          zIndex: 1,
          willChange: "transform",
        }}
      >
        <div>
          <div className="text-[10px] font-bold tracking-widest text-teal-400 uppercase mb-2">
            What This Means
          </div>
          {backPoints && backPoints.length > 0 && (
            <ul className="space-y-1 mb-3">
              {backPoints.map((pt, i) => (
                <li key={i} className="text-xs text-zinc-300 flex items-start gap-1.5">
                  <span className="text-teal-500 mt-0.5 flex-shrink-0">›</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        {action && (
          <div
            className="text-[10px] text-zinc-400 leading-relaxed px-2 py-1.5 rounded"
            style={{ background: "rgba(45,212,191,0.06)", border: "1px solid rgba(45,212,191,0.12)" }}
          >
            <span className="text-teal-400 font-semibold">Action: </span>{action}
          </div>
        )}
      </div>
    </div>
  );
}

/* ==============================
   CHART DATA UTILITIES
============================== */
function rand(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateTrendData() {
  return Array.from({ length: 20 }).map(() => ({
    time: "",
    cognitive: rand(40, 90),
    emotion: rand(30, 85),
    val: rand(30, 90),
  }));
}

/* ==============================
   LIVE TREND PANEL
============================== */
function LiveTrendPanel() {
  const [data, setData] = useState(generateTrendData);

  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) => [
        ...prev.slice(1),
        {
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
          cognitive: rand(40, 90),
          emotion: rand(30, 85),
          val: rand(30, 90),
        },
      ]);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const latest = data[data.length - 1];
  const prev = data[data.length - 2];
  const cogTrend = latest.cognitive > prev.cognitive ? "up" : "down";
  const emoTrend = latest.emotion > prev.emotion ? "up" : "down";

  return (
    <div className="px-4 pb-4">
      <div className="bg-[#0d2a4a] shadow-[inset_0_1px_0_rgba(255,255,255,0.02)] border border-teal-400/10 rounded-xl overflow-hidden">

        <div className="flex items-center justify-between px-4 py-2.5 bg-[#0a2240] border-b border-teal-400/10">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
            <span className="text-xs font-semibold text-zinc-300 tracking-widest uppercase">Live Signal Trends</span>
            <span className="text-[10px] text-zinc-600">60s rolling window — 2 active signals</span>
          </div>
          <div className="flex items-center gap-4 text-[10px]">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-teal-400 rounded inline-block" />
              <span className="text-zinc-500">Cognitive</span>
              <span className={`font-mono font-semibold ${cogTrend === "up" ? "text-red-400" : "text-green-400"}`}>
                {latest.cognitive}% {cogTrend === "up" ? "▲" : "▼"}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-red-400 rounded inline-block" />
              <span className="text-zinc-500">Emotion</span>
              <span className={`font-mono font-semibold ${emoTrend === "up" ? "text-red-400" : "text-green-400"}`}>
                {latest.emotion}% {emoTrend === "up" ? "▲" : "▼"}
              </span>
            </div>
          </div>
        </div>

        <div className="px-2 pt-2 pb-1">
          <ResponsiveContainer width="100%" height={160}>
            <LineChart data={data}>
              <XAxis dataKey="time" hide />
              <YAxis domain={[0, 100]} hide />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#062A2F",
                  border: "1px solid rgba(20,184,166,0.2)",
                  borderRadius: "4px",
                  fontSize: "10px",
                  color: "#a1a1aa",
                }}
                labelStyle={{ display: "none" }}
              />
              <Line type="monotone" dataKey="cognitive" stroke="#2dd4bf" strokeWidth={2} dot={false} isAnimationActive={false} />
              <Line type="monotone" dataKey="emotion" stroke="#ef4444" strokeWidth={2} dot={false} isAnimationActive={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-4 border-t border-teal-400/10 text-center text-[10px]">
          {[
            { label: "COGNITIVE PEAK", val: `${Math.max(...data.map((d) => d.cognitive))}%`, color: "#2dd4bf" },
            { label: "EMOTION PEAK", val: `${Math.max(...data.map((d) => d.emotion))}%`, color: "#ef4444" },
            { label: "COG FLOOR", val: `${Math.min(...data.map((d) => d.cognitive))}%`, color: "#22c55e" },
            { label: "EMO FLOOR", val: `${Math.min(...data.map((d) => d.emotion))}%`, color: "#22c55e" },
          ].map((s) => (
            <div key={s.label} className="py-2 border-r border-teal-400/10 last:border-r-0">
              <div className="text-zinc-600 mb-0.5 tracking-widest">{s.label}</div>
              <div className="font-mono font-semibold" style={{ color: s.color }}>{s.val}</div>
            </div>
          ))}
        </div>

        {/* PLAIN-ENGLISH LEGEND */}
        <div className="border-t border-teal-400/10 px-4 py-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex gap-3">
            <div className="flex-shrink-0 mt-1">
              <div className="w-8 h-0.5 bg-teal-400 rounded mt-1.5" />
            </div>
            <div>
              <div className="text-sm font-semibold text-teal-300 mb-0.5">Teal Line — Cognitive Load</div>
              <div className="text-xs text-zinc-400 leading-relaxed">
                How hard your brain is working. When this goes up, you are under higher mental pressure. When it comes down, your brain has more capacity available.
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="flex-shrink-0 mt-1">
              <div className="w-8 h-0.5 bg-red-400 rounded mt-1.5" />
            </div>
            <div>
              <div className="text-sm font-semibold text-red-300 mb-0.5">Red Line — Emotional Stress</div>
              <div className="text-xs text-zinc-400 leading-relaxed">
                How stressed you are right now. High = overwhelmed or anxious. Low = calm and steady. Watch for spikes — they usually predict focus crashes.
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#061A22] to-[#08232A] shadow-[inset_0_1px_0_rgba(255,255,255,0.02)] border border-amber-500/15 rounded-xl px-4 py-3">
            <div className="text-xs font-semibold text-amber-300 mb-1.5">When to be concerned</div>
            <div className="text-xs text-zinc-400 leading-relaxed space-y-1">
              <div className="flex items-start gap-1.5">
                <span className="text-red-400 mt-0.5 flex-shrink-0">•</span>
                <span>Red rises while teal drops — stress is overriding focus</span>
              </div>
              <div className="flex items-start gap-1.5">
                <span className="text-amber-400 mt-0.5 flex-shrink-0">•</span>
                <span>Both lines stay high together — brain is near overload</span>
              </div>
              <div className="flex items-start gap-1.5">
                <span className="text-green-400 mt-0.5 flex-shrink-0">•</span>
                <span>Both lines low and stable — optimal functioning window</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

/* ==============================
   MINI CHART (PER PATIENT)
============================== */
function MiniChart({ color }: { color: string }) {
  const [data, setData] = useState(() =>
    Array.from({ length: 20 }).map(() => ({ val: rand(30, 90) }))
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) => [...prev.slice(1), { val: rand(30, 90) }]);
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  return (
    <ResponsiveContainer width="100%" height={40}>
      <LineChart data={data}>
        <Line type="monotone" dataKey="val" stroke={color} strokeWidth={1.5} dot={false} isAnimationActive={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}

/* ==============================
   CLINICAL COMMAND GRID
============================== */

function getAlert(p: { cognitive: number; emotion: number; execution: number }) {
  if (p.cognitive > 85 || p.emotion > 85) return "red";
  if (p.execution > 70 || p.cognitive > 70) return "yellow";
  return "green";
}

function SignalBars({ value, color }: { value: number; color: string }) {
  const filled = Math.round((value / 100) * 30);
  return (
    <div className="flex items-end gap-[2px] mt-1 mb-0.5">
      {Array.from({ length: 30 }).map((_, i) => (
        <div
          key={i}
          className="w-[3px] rounded-sm transition-all duration-500"
          style={{
            height: `${8 + (i % 4) * 3}px`,
            backgroundColor: i < filled ? color : "rgba(255,255,255,0.07)",
          }}
        />
      ))}
    </div>
  );
}

function MiniMetric({ label, val }: { label: string; val: number }) {
  const color = val > 75 ? "#ef4444" : val > 55 ? "#f59e0b" : "#22c55e";
  return (
    <div className="flex flex-col items-center py-1.5 border-r border-teal-400/10 last:border-r-0">
      <div className="text-[9px] text-zinc-600 tracking-widest uppercase mb-0.5">{label}</div>
      <div className="text-xs font-semibold" style={{ color }}>{val}</div>
    </div>
  );
}

function AlertDot({ level }: { level: string }) {
  return (
    <span className={`w-2 h-2 rounded-full flex-shrink-0 ${
      level === "red" ? "bg-red-500 animate-pulse" :
      level === "yellow" ? "bg-yellow-400 animate-pulse" :
      "bg-green-400"
    }`} />
  );
}

function MonitorBar({ label, value }: { label: string; value: number }) {
  const color =
    value > 75 ? "#ef4444" :
    value > 55 ? "#f59e0b" :
    "#22c55e";

  return (
    <div className="mb-2">
      <div className="flex justify-between text-[10px] text-zinc-500 mb-1">
        <span>{label}</span>
        <span style={{ color }}>{value}%</span>
      </div>
      <div className="h-1.5 bg-[#020617] rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${value}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}

const PATIENT_NAMES = ["R. Hendrix", "M. Torres", "J. Wallace", "D. Kim", "A. Patel", "C. Brooks"];

function generateCommandPatients() {
  return Array.from({ length: 6 }).map((_, i) => ({
    id: 440260 + i,
    unit: `200${i}A`,
    name: PATIENT_NAMES[i],
    cognitive: rand(30, 95),
    emotion: rand(30, 95),
    execution: rand(30, 95),
    stability: rand(30, 95),
    drift: rand(10, 80),
  }));
}

function ClinicalCommandGrid() {
  const [patients, setPatients] = useState(generateCommandPatients);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState<"ALL" | "ACTIVE" | "CRITICAL">("ALL");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setPatients(generateCommandPatients());
      setLastUpdate(new Date());
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setPatients(generateCommandPatients());
      setLastUpdate(new Date());
      setRefreshing(false);
    }, 400);
  };

  const filtered = patients.filter((p) => {
    const matchSearch =
      search === "" ||
      String(p.id).includes(search) ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.unit.toLowerCase().includes(search.toLowerCase());
    const alert = getAlert(p);
    const matchFilter =
      filter === "ALL" ||
      (filter === "CRITICAL" && alert === "red") ||
      (filter === "ACTIVE" && alert !== "red");
    return matchSearch && matchFilter;
  });

  const criticalPatients = patients.filter((p) => getAlert(p) === "red");

  return (
    <div className="px-4 pb-4">
      <div className="border border-teal-400/10 rounded-xl overflow-hidden">

        {/* COMMAND HEADER */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 px-4 py-3 bg-[#06152b] border-b border-teal-400/10">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse flex-shrink-0" />
            <span className="text-xs font-semibold text-zinc-300 tracking-widest uppercase">Clinical Command Grid</span>
            <span className="text-[10px] text-zinc-600">Ward 20 — Active Cohort</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-zinc-600 mr-1">
              {lastUpdate.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
            </span>
            <button
              onClick={handleRefresh}
              className="text-zinc-500 hover:text-zinc-300 transition p-1"
            >
              <RefreshCw size={12} className={refreshing ? "animate-spin" : ""} />
            </button>
          </div>
        </div>

        {/* CONTROL BAR */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 px-4 py-2.5 bg-[#030c1a] border-b border-teal-400/10">
          <div className="flex items-center gap-2">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search ID, name, unit..."
              className="bg-[#061A22] border border-teal-400/15 text-xs text-zinc-300 placeholder-zinc-600 px-3 py-1.5 rounded w-48 focus:outline-none focus:border-teal-400/40"
            />
            <span className="text-[10px] text-zinc-600">{filtered.length} patients</span>
          </div>
          <div className="flex items-center gap-1">
            {(["ALL", "ACTIVE", "CRITICAL"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1 text-[10px] font-semibold tracking-widest rounded transition-all ${
                  filter === f
                    ? f === "CRITICAL"
                      ? "bg-red-500/20 text-red-400 border border-red-500/30"
                      : "bg-teal-500/20 text-teal-300 border border-teal-500/30"
                    : "text-zinc-500 border border-white/5 hover:border-white/10 hover:text-zinc-300"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* PATIENT GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, idx) => {
            const alert = getAlert(p);
            const borderLeftColor =
              alert === "red" ? "#ef4444" :
              alert === "yellow" ? "#f59e0b" :
              "#2dd4bf";
            const cogColor =
              p.cognitive > 75 ? "#ef4444" :
              p.cognitive > 55 ? "#f59e0b" :
              "#22c55e";

            return (
              <div
                key={p.id}
                className={`relative bg-gradient-to-br from-[#061A22] to-[#08232A] border-b border-r border-teal-400/8 overflow-hidden ${
                  idx % 3 === 0 ? "" : ""
                }`}
                style={{ borderLeft: `3px solid ${borderLeftColor}` }}
              >
                {/* ALERT BANNER */}
                {alert === "red" && (
                  <div className="bg-red-600/90 text-white text-[10px] font-semibold tracking-widest uppercase px-3 py-1 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                    HIGH RISK — IMMEDIATE REVIEW REQUIRED
                  </div>
                )}
                {alert === "yellow" && (
                  <div className="bg-yellow-500/15 text-yellow-300 text-[10px] font-semibold tracking-widest uppercase px-3 py-1 flex items-center gap-2 border-b border-yellow-500/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse" />
                    ELEVATED — MONITOR CLOSELY
                  </div>
                )}

                <div className="p-3">
                  {/* TILE HEADER */}
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="text-xs font-semibold text-zinc-200">{p.name}</div>
                      <div className="text-[10px] text-zinc-600 mt-0.5 font-mono tracking-wide">
                        #{p.id} &bull; {p.unit}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <AlertDot level={alert} />
                      <span className={`text-[10px] font-semibold uppercase tracking-wider ${
                        alert === "red" ? "text-red-400" :
                        alert === "yellow" ? "text-yellow-400" :
                        "text-green-400"
                      }`}>
                        {alert === "red" ? "Critical" : alert === "yellow" ? "Elevated" : "Stable"}
                      </span>
                    </div>
                  </div>

                  {/* PRIMARY SIGNAL — COGNITIVE */}
                  <div className="mb-2">
                    <div className="flex items-baseline justify-between">
                      <span className="text-[9px] text-zinc-600 uppercase tracking-widest">Cognitive Load</span>
                      <span className="text-lg font-bold font-mono leading-none" style={{ color: cogColor }}>
                        {p.cognitive}<span className="text-xs font-normal text-zinc-600 ml-0.5">%</span>
                      </span>
                    </div>
                    <SignalBars value={p.cognitive} color={cogColor} />
                  </div>

                  {/* MINI LIVE CHART */}
                  <div className="border border-teal-400/10 rounded overflow-hidden mt-2 bg-black/20">
                    <MiniChart color={cogColor} />
                  </div>

                  {/* SECONDARY METRICS ROW */}
                  <div className="grid grid-cols-4 bg-[#06152b]/60 rounded border border-teal-400/10 mt-2">
                    <MiniMetric label="EMO" val={p.emotion} />
                    <MiniMetric label="EXEC" val={p.execution} />
                    <MiniMetric label="STAB" val={p.stability} />
                    <MiniMetric label="DRIFT" val={p.drift} />
                  </div>

                  {/* FOOTER */}
                  <div className="flex items-center justify-between mt-2 pt-1.5 border-t border-teal-400/10">
                    <span className="text-[9px] text-zinc-700 font-mono">SCAN: {lastUpdate.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}</span>
                    <div className="flex items-end gap-[3px]">
                      {[p.cognitive, p.emotion, p.execution, p.stability].map((v, i) => (
                        <div
                          key={i}
                          className="w-1 rounded-sm transition-all duration-700"
                          style={{
                            height: `${Math.max(3, Math.round(v / 12))}px`,
                            backgroundColor: v > 75 ? "#ef4444" : v > 55 ? "#f59e0b" : "#22c55e",
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ALERT TRAY */}
        {criticalPatients.length > 0 && (
          <div className="bg-[#0a0808] border-t border-red-500/20 px-4 py-2.5 flex items-center gap-3 overflow-x-auto">
            <span className="text-[9px] text-red-500 font-semibold tracking-widest uppercase flex-shrink-0 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
              Active Alerts
            </span>
            <div className="flex gap-2">
              {criticalPatients.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center gap-1.5 bg-red-600/20 border border-red-500/30 text-red-300 px-2.5 py-1 rounded text-[10px] font-mono flex-shrink-0"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
                  {p.id} / {p.unit}
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

/* ==============================
   SUMMARY TAB
============================== */
function SummaryTab({ navigate }: { navigate: (path: string) => void }) {
  return (
    <div className="grid md:grid-cols-3 gap-4">
      <Box title="Active Diagnoses">
        <DiagnosisRow label="PTSD" severity="Severe" color="text-red-400" id={6} navigate={navigate} />
        <DiagnosisRow label="ADHD" severity="Moderate" color="text-amber-400" id={10} navigate={navigate} />
      </Box>
      <Box title="Primary Risk Indicators">
        <RiskRow label="High cognitive drift" level="HIGH" />
        <RiskRow label="Emotional dysregulation" level="HIGH" />
        <RiskRow label="Impulse instability" level="MODERATE" />
        <RiskRow label="Sleep disruption" level="MODERATE" />
      </Box>
      <Box title="System Recommendation">
        <div className="text-sm text-zinc-300 leading-relaxed">
          Multi-layer intervention recommended. Combine pharmacological management with trauma-focused CBT and ADHD behavioral coaching.
        </div>
        <div className="mt-3 text-xs text-teal-400 border border-teal-400/20 rounded-lg p-2 bg-teal-500/5">
          Next review scheduled: 04/23/2026
        </div>
      </Box>
      <Box title="Comorbidity Map">
        <div className="text-sm text-zinc-400 mb-2">Known overlapping conditions:</div>
        <div className="flex flex-wrap gap-2">
          {["PTSD", "ADHD", "Anxiety", "Sleep Disorder"].map((c) => (
            <span key={c} className="text-xs bg-teal-500/10 border border-teal-400/20 text-teal-300 px-2 py-0.5 rounded">
              {c}
            </span>
          ))}
        </div>
      </Box>
      <Box title="Treatment Progress">
        <ProgressRow label="PTSD Protocol" pct={62} />
        <ProgressRow label="ADHD Management" pct={74} />
        <ProgressRow label="Medication Adherence" pct={88} />
      </Box>
      <Box title="Clinician Alerts">
        <AlertRow label="EMDR session overdue" type="warn" />
        <AlertRow label="Medication refill due in 5 days" type="info" />
        <AlertRow label="Sleep log gap: 7 days" type="warn" />
      </Box>
    </div>
  );
}

/* ==============================
   ASSESSMENTS TAB
============================== */
function AssessmentsTab() {
  const rows = [
    { date: "04/09/2026", type: "Core Engine", score: "68%", status: "Active", clinician: "Dr. Okafor" },
    { date: "03/30/2026", type: "ADHD Assessment", score: "72%", status: "Reviewed", clinician: "Dr. Okafor" },
    { date: "03/15/2026", type: "PTSD Checklist (PCL-5)", score: "58/80", status: "Reviewed", clinician: "Dr. Lee" },
    { date: "02/28/2026", type: "GAD-7", score: "14/21", status: "Archived", clinician: "Dr. Lee" },
    { date: "02/10/2026", type: "PHQ-9", score: "12/27", status: "Archived", clinician: "Dr. Singh" },
  ];

  return (
    <div className="bg-gradient-to-br from-[#061A22] to-[#08232A] shadow-[inset_0_1px_0_rgba(255,255,255,0.02)] border border-teal-400/10 rounded-xl overflow-hidden">
      <div className="p-4 border-b border-teal-400/10 flex items-center justify-between">
        <div className="text-sm font-medium">Assessment History</div>
        <span className="text-xs text-zinc-500">{rows.length} records</span>
      </div>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-teal-400/10">
            <th className="text-left p-3 text-xs text-zinc-500 font-normal">Date</th>
            <th className="text-left p-3 text-xs text-zinc-500 font-normal">Assessment Type</th>
            <th className="text-left p-3 text-xs text-zinc-500 font-normal">Score</th>
            <th className="text-left p-3 text-xs text-zinc-500 font-normal">Clinician</th>
            <th className="text-left p-3 text-xs text-zinc-500 font-normal">Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-teal-400/8 hover:bg-teal-500/5 transition">
              <td className="p-3 text-zinc-400">{r.date}</td>
              <td className="p-3 text-zinc-200">{r.type}</td>
              <td className="p-3 text-teal-400 font-medium">{r.score}</td>
              <td className="p-3 text-zinc-400">{r.clinician}</td>
              <td className="p-3"><StatusBadge status={r.status} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ==============================
   SYMPTOMS TAB
============================== */
function SymptomsTab() {
  const categories = [
    {
      label: "PTSD Symptoms",
      items: ["Intrusive flashbacks", "Nightmares (3–4x/week)", "Hypervigilance", "Emotional numbing", "Avoidance behavior"],
    },
    {
      label: "ADHD Symptoms",
      items: ["Sustained inattention", "Task-switching difficulty", "Impulsivity spikes", "Working memory deficit", "Time blindness"],
    },
    {
      label: "Co-occurring",
      items: ["Disrupted sleep architecture", "Chronic irritability", "Elevated anxiety baseline"],
    },
  ];

  return (
    <div className="grid md:grid-cols-3 gap-4">
      {categories.map((cat) => (
        <Box key={cat.label} title={cat.label}>
          {cat.items.map((item) => (
            <div key={item} className="flex items-start gap-2 mb-2 text-sm text-zinc-300">
              <span className="mt-1 w-1.5 h-1.5 rounded-full bg-teal-400 flex-shrink-0" />
              {item}
            </div>
          ))}
        </Box>
      ))}
    </div>
  );
}

/* ==============================
   TREATMENT TAB
============================== */
function TreatmentTab() {
  const protocols = [
    { name: "EMDR Therapy", status: "In Progress", sessions: "8 of 12 completed", next: "04/18/2026" },
    { name: "Trauma-focused CBT", status: "Active", sessions: "6 of 10 completed", next: "04/14/2026" },
    { name: "ADHD Behavioral Coaching", status: "Active", sessions: "4 of 8 completed", next: "04/16/2026" },
    { name: "Group Therapy (PTSD)", status: "Enrolled", sessions: "Bi-weekly", next: "04/11/2026" },
  ];

  return (
    <div className="space-y-3">
      {protocols.map((p) => (
        <div key={p.name} className="bg-gradient-to-br from-[#061A22] to-[#08232A] shadow-[inset_0_1px_0_rgba(255,255,255,0.02)] border border-teal-400/10 rounded-xl p-4 flex items-center justify-between gap-4 transition-all duration-300 hover:border-teal-300/40 hover:shadow-[0_0_20px_rgba(20,184,166,0.2)]">
          <div>
            <div className="font-medium text-sm">{p.name}</div>
            <div className="text-xs text-zinc-500 mt-0.5">{p.sessions}</div>
          </div>
          <div className="text-right">
            <StatusBadge status={p.status} />
            <div className="text-xs text-zinc-500 mt-1">Next: {p.next}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ==============================
   MEDICATIONS TAB
============================== */
function MedicationsTab({ navigate }: { navigate: (path: string) => void }) {
  const meds = [
    { name: "Sertraline", brand: "Zoloft", class: "SSRI", dose: "100mg daily", indication: "PTSD / Anxiety", effectiveness: "Moderate" },
    { name: "Amphetamine Mixed Salts", brand: "Adderall", class: "Stimulant", dose: "20mg AM", indication: "ADHD", effectiveness: "Good" },
    { name: "Prazosin", brand: "Minipress", class: "Alpha-1 Blocker", dose: "2mg nightly", indication: "PTSD Nightmares", effectiveness: "Moderate" },
  ];

  return (
    <div className="space-y-3">
      {meds.map((m) => (
        <div key={m.name} className="bg-gradient-to-br from-[#061A22] to-[#08232A] shadow-[inset_0_1px_0_rgba(255,255,255,0.02)] border border-teal-400/10 rounded-xl p-4 transition-all duration-300 hover:border-teal-300/40 hover:shadow-[0_0_20px_rgba(20,184,166,0.2)]">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="font-medium">{m.name}</div>
              <div className="text-sm text-zinc-400">{m.brand} &bull; {m.class} &bull; {m.dose}</div>
              <div className="text-xs text-zinc-500 mt-1">Indication: {m.indication}</div>
            </div>
            <div className="text-right flex-shrink-0">
              <div className="text-xs text-zinc-500 mb-1">Effectiveness</div>
              <EffectBadge level={m.effectiveness} />
            </div>
          </div>
          <button
            onClick={() => navigate("/psychiatric-medications")}
            className="mt-3 text-xs text-teal-400 hover:text-teal-300 transition"
          >
            View in A-Z Directory →
          </button>
        </div>
      ))}
    </div>
  );
}

/* ==============================
   VA TAB
============================== */
function VATab() {
  const resources = [
    { name: "VA PTSD Clinics", program: "Specialized PTSD Care", status: "Enrolled", contact: "1-800-827-1000" },
    { name: "Vet Centers", program: "Community-Based Counseling", status: "Active", contact: "1-877-927-8387" },
    { name: "VA ADHD Services", program: "Neurodevelopmental Care", status: "Enrolled", contact: "Local VA" },
    { name: "VA Mental Health Services", program: "General Psychiatry", status: "Active", contact: "1-800-827-1000" },
  ];

  return (
    <div className="space-y-3">
      {resources.map((r) => (
        <div key={r.name} className="bg-gradient-to-br from-[#061A22] to-[#08232A] shadow-[inset_0_1px_0_rgba(255,255,255,0.02)] border border-teal-400/10 rounded-xl p-4 flex items-center justify-between transition-all duration-300 hover:border-teal-300/40 hover:shadow-[0_0_20px_rgba(20,184,166,0.2)]">
          <div>
            <div className="font-medium text-sm">{r.name}</div>
            <div className="text-xs text-zinc-500 mt-0.5">{r.program}</div>
            <div className="text-xs text-zinc-600 mt-0.5">Contact: {r.contact}</div>
          </div>
          <StatusBadge status={r.status} />
        </div>
      ))}
    </div>
  );
}

/* ==============================
   NOTES TAB
============================== */
function NotesTab() {
  const notes = [
    { date: "04/09/2026", author: "Dr. Okafor", note: "Patient reports improvement in daytime focus following Adderall dose adjustment. Sleep remains disrupted. EMDR progressing well — processing session 8 next visit." },
    { date: "03/30/2026", author: "Dr. Okafor", note: "Reviewed ADHD assessment results. Score consistent with moderate presentation. Recommend continuation of current stimulant regimen with reassessment in 60 days." },
    { date: "03/15/2026", author: "Dr. Lee", note: "PCL-5 score indicates persistent PTSD symptom burden. Nightmares reported 3-4x per week. Prazosin dose maintained at 2mg. Referral to group therapy initiated." },
  ];

  return (
    <div className="space-y-4">
      {notes.map((n, i) => (
        <div key={i} className="bg-gradient-to-br from-[#061A22] to-[#08232A] shadow-[inset_0_1px_0_rgba(255,255,255,0.02)] border border-teal-400/10 rounded-xl p-4 transition-all duration-300 hover:border-teal-300/40">
          <div className="flex items-center gap-3 mb-3">
            <div className="text-xs text-teal-400 font-medium">{n.author}</div>
            <div className="text-xs text-zinc-600">{n.date}</div>
          </div>
          <div className="text-sm text-zinc-300 leading-relaxed">{n.note}</div>
        </div>
      ))}
    </div>
  );
}

/* ==============================
   FLAGS TAB
============================== */
function FlagsTab() {
  const flags = [
    { label: "High sustained stress load", type: "critical", date: "04/09/2026" },
    { label: "Moderate cognitive drift detected", type: "warning", date: "04/09/2026" },
    { label: "EMDR session overdue", type: "warning", date: "04/05/2026" },
    { label: "Medication refill due in 5 days", type: "info", date: "04/09/2026" },
    { label: "Sleep log gap: 7 days", type: "warning", date: "04/07/2026" },
    { label: "Recovery score stable", type: "ok", date: "04/09/2026" },
  ];

  return (
    <div className="space-y-2">
      {flags.map((f, i) => {
        const config = {
          critical: { bg: "bg-red-500/10", border: "border-red-500/30", dot: "bg-red-400", text: "text-red-300", label: "CRITICAL" },
          warning: { bg: "bg-amber-500/10", border: "border-amber-500/30", dot: "bg-amber-400", text: "text-amber-300", label: "WARNING" },
          info: { bg: "bg-teal-500/10", border: "border-teal-400/30", dot: "bg-teal-400", text: "text-teal-300", label: "INFO" },
          ok: { bg: "bg-green-500/10", border: "border-green-500/30", dot: "bg-green-400", text: "text-green-300", label: "OK" },
        }[f.type] ?? { bg: "", border: "", dot: "bg-zinc-400", text: "text-zinc-300", label: "" };

        return (
          <div key={i} className={`flex items-center gap-3 p-3 rounded-xl border ${config.bg} ${config.border}`}>
            <span className={`w-2 h-2 rounded-full flex-shrink-0 ${config.dot}`} />
            <span className={`text-xs font-semibold w-16 flex-shrink-0 ${config.text}`}>{config.label}</span>
            <span className="text-sm text-zinc-300 flex-1">{f.label}</span>
            <span className="text-xs text-zinc-600 flex-shrink-0">{f.date}</span>
          </div>
        );
      })}
    </div>
  );
}

/* ==============================
   SHARED COMPONENTS
============================== */
function Box({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-[#0d2a4a] shadow-[inset_0_1px_0_rgba(255,255,255,0.02)] border border-teal-400/10 p-4 rounded-xl transition-all duration-300 hover:border-teal-300/40 hover:shadow-[0_0_20px_rgba(20,184,166,0.15)]">
      <div className="text-xs text-teal-400 tracking-wider uppercase mb-3 font-medium">{title}</div>
      <div className="text-sm text-zinc-300">{children}</div>
    </div>
  );
}

function DiagnosisRow({ label, severity, color, id, navigate }: { label: string; severity: string; color: string; id: number; navigate: (p: string) => void }) {
  return (
    <button
      onClick={() => navigate(`/disorder/${id}`)}
      className="flex items-center justify-between w-full mb-2 hover:opacity-80 transition"
    >
      <span className="text-zinc-200">{label}</span>
      <span className={`text-xs font-medium ${color}`}>{severity}</span>
    </button>
  );
}

function RiskRow({ label, level }: { label: string; level: string }) {
  const color = level === "HIGH" ? "text-red-400 bg-red-500/10 border-red-500/20" : "text-amber-400 bg-amber-500/10 border-amber-500/20";
  return (
    <div className="flex items-center justify-between mb-2">
      <span className="text-zinc-300">{label}</span>
      <span className={`text-xs px-1.5 py-0.5 rounded border ${color}`}>{level}</span>
    </div>
  );
}

function ProgressRow({ label, pct }: { label: string; pct: number }) {
  return (
    <div className="mb-3">
      <div className="flex justify-between text-xs mb-1">
        <span className="text-zinc-400">{label}</span>
        <span className="text-teal-400">{pct}%</span>
      </div>
      <div className="h-1 bg-[#020617] rounded-full overflow-hidden">
        <div className="h-full bg-teal-400 rounded-full" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function AlertRow({ label, type }: { label: string; type: "warn" | "info" }) {
  return (
    <div className={`flex items-start gap-2 mb-2 text-xs ${type === "warn" ? "text-amber-400" : "text-teal-400"}`}>
      <AlertTriangle size={12} className="mt-0.5 flex-shrink-0" />
      {label}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    Active: "text-green-400 bg-green-500/10 border-green-500/20",
    "In Progress": "text-teal-400 bg-teal-500/10 border-teal-400/20",
    Enrolled: "text-teal-400 bg-teal-500/10 border-teal-400/20",
    Reviewed: "text-zinc-300 bg-white/5 border-white/10",
    Archived: "text-zinc-500 bg-white/5 border-white/10",
  };
  const cls = map[status] ?? "text-zinc-400 bg-white/5 border-white/10";
  return <span className={`text-xs px-2 py-0.5 rounded border ${cls}`}>{status}</span>;
}

function EffectBadge({ level }: { level: string }) {
  const map: Record<string, string> = {
    Good: "text-green-400 bg-green-500/10 border-green-500/20",
    Moderate: "text-amber-400 bg-amber-500/10 border-amber-500/20",
    Low: "text-red-400 bg-red-500/10 border-red-500/20",
  };
  const cls = map[level] ?? "text-zinc-400 bg-white/5 border-white/10";
  return <span className={`text-xs px-2 py-0.5 rounded border ${cls}`}>{level}</span>;
}

// MonitorBar is defined but kept for potential future use within ClinicalCommandGrid
export { MonitorBar };
