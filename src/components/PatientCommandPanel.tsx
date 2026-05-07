import { useState } from "react";
import { BarChart2, Download, Printer, Mail, Link2 } from "lucide-react";

type Tab = "hero" | "assessment" | "disorders" | "symptoms" | "treatment";

const PANEL_TABS: { id: Tab; label: string }[] = [
  { id: "hero", label: "Patient" },
  { id: "assessment", label: "Assessment" },
  { id: "disorders", label: "Disorders" },
  { id: "symptoms", label: "Symptoms" },
  { id: "treatment", label: "Treatment" },
];

interface PatientCommandPanelProps {
  onExecutiveSummary: () => void;
}

export default function PatientCommandPanel({ onExecutiveSummary }: PatientCommandPanelProps) {
  const [tab, setTab] = useState<Tab>("hero");
  const [animating, setAnimating] = useState(false);
  const [displayTab, setDisplayTab] = useState<Tab>("hero");
  const [slideDir, setSlideDir] = useState<"left" | "right">("right");
  const tabOrder = PANEL_TABS.map((t) => t.id);

  const switchTab = (next: Tab) => {
    if (next === tab || animating) return;
    const fromIdx = tabOrder.indexOf(tab);
    const toIdx = tabOrder.indexOf(next);
    setSlideDir(toIdx > fromIdx ? "left" : "right");
    setAnimating(true);
    setTimeout(() => {
      setDisplayTab(next);
      setTab(next);
      setAnimating(false);
    }, 220);
  };

  return (
    <div className="border border-teal-500/20 rounded-xl overflow-hidden bg-[#06152b] shadow-[0_0_30px_rgba(20,184,166,0.08)]">
      {/* TAB BAR */}
      <div className="flex items-center gap-1 px-4 py-2 border-b border-teal-900/30 bg-[#050f1f]">
        {PANEL_TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => switchTab(t.id)}
            className={`text-xs px-3 py-1 rounded transition-all ${
              tab === t.id
                ? "bg-teal-500/20 text-teal-300 border border-teal-500/30"
                : "text-zinc-400 hover:text-white hover:bg-white/5"
            }`}
          >
            {t.label}
          </button>
        ))}
        <div className="ml-auto">
          <button
            onClick={onExecutiveSummary}
            className="text-xs px-3 py-1 rounded border border-teal-400/30 text-teal-400 hover:bg-teal-500/10 transition-all"
          >
            Executive Summary
          </button>
        </div>
      </div>

      {/* SLIDING CONTENT */}
      <div className="relative overflow-hidden" style={{ minHeight: "160px" }}>
        <div
          className={`transition-all duration-200 ${
            animating
              ? slideDir === "left"
                ? "-translate-x-4 opacity-0"
                : "translate-x-4 opacity-0"
              : "translate-x-0 opacity-100"
          }`}
        >
          <div className="p-4">
            {displayTab === "hero" && <PatientHero />}
            {displayTab === "assessment" && <AssessmentSummary />}
            {displayTab === "disorders" && <DisorderSummary />}
            {displayTab === "symptoms" && <SymptomsSummary />}
            {displayTab === "treatment" && <TreatmentPlan />}
          </div>
        </div>
      </div>
    </div>
  );
}

function PatientHero() {
  return (
    <div className="space-y-3">
      {/* HERO COMMAND STRIP */}
      <div className="relative bg-gradient-to-r from-[#062A2F] via-[#0A3A40] to-[#062A2F] border border-teal-400/20 rounded-xl p-4 shadow-[0_0_25px_rgba(20,184,166,0.15)]">
        <div className="absolute inset-0 rounded-xl pointer-events-none bg-[radial-gradient(circle_at_20%_50%,rgba(20,184,166,0.12),transparent_60%)]" />
        <div className="relative flex justify-between items-start">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="bg-teal-500/15 text-teal-300 px-3 py-1 rounded-full text-xs font-semibold border border-teal-400/20 shadow-[0_0_10px_rgba(20,184,166,0.3)]">
                ACTIVE MONITORING
              </span>
              <span className="text-xs text-zinc-500">VET-0001 &bull; MRN: 00002403</span>
            </div>
            <div className="text-lg font-semibold text-white">Robert Hendrix</div>
            <div className="text-xs text-zinc-400">Age 45 &bull; DOB 01/10/1977 &bull; USAF &bull; Male</div>
            <div className="text-xs text-zinc-400">Primary Diagnosis: <span className="text-zinc-200">PTSD + ADHD</span></div>
          </div>
          <div className="flex items-center justify-end gap-3 shrink-0">
            <div className="grid grid-cols-4 gap-2">
              <InfoBox label="Assessment" value="04/09/2026" sub="Last Review" />
              <InfoBox label="Doctor" value="Dr. M. Okafor" sub="Primary Clinician" />
              <InfoBox label="Head Nurse" value="Nurse J. Carter" sub="Shift Supervisor" />
              <InfoBox label="Facility" value="VA Medical Center" sub="Denver Unit" />
            </div>
            <div className="flex gap-1.5 ml-1">
              {[BarChart2, Download, Printer, Mail, Link2].map((Icon, i) => (
                <button
                  key={i}
                  className="w-8 h-8 flex items-center justify-center rounded bg-[#062A2F] border border-teal-500/20 text-teal-400 hover:bg-teal-500/15 hover:border-teal-400/50 hover:-translate-y-px transition-all"
                >
                  <Icon size={14} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-x-4 gap-y-2 pt-2 border-t border-teal-500/10">
        <Info label="Encounter" value="04/09/2026 08:30" />
        <Info label="Status" value="ACTIVE" color="green" />
        <Info label="Location" value="Behavioral Health" />
        <Info label="Room / Bed" value="B-12 / 2A" />
        <Info label="Account #" value="GZ000022/18" mono />
        <Info label="Case Type" value="High Risk" color="amber" />
      </div>
    </div>
  );
}

function AssessmentSummary() {
  return (
    <div className="space-y-2">
      <div className="text-xs text-zinc-500 uppercase tracking-widest mb-3">Assessment Scores — 04/09/2026</div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <Mini label="Cognitive Load" value="72%" pct={72} />
        <Mini label="Emotional Stress" value="64%" pct={64} color="red" />
        <Mini label="Drift Index" value="58%" pct={58} color="amber" />
        <Mini label="Recovery Score" value="68%" pct={68} color="green" />
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-2">
        <Mini label="Execution Failure" value="49%" pct={49} color="amber" />
        <Mini label="Regulation" value="55%" pct={55} />
        <Mini label="Sleep Quality" value="43%" pct={43} color="red" />
        <Mini label="Medication Adh." value="88%" pct={88} color="green" />
      </div>
    </div>
  );
}

function DisorderSummary() {
  const disorders = [
    { name: "PTSD", severity: "Severe", badge: "red" },
    { name: "ADHD (Combined)", severity: "Moderate", badge: "amber" },
    { name: "Insomnia", severity: "Mild–Moderate", badge: "amber" },
    { name: "Hypervigilance", severity: "Elevated", badge: "orange" },
  ];
  return (
    <div className="space-y-2">
      <div className="text-xs text-zinc-500 uppercase tracking-widest mb-3">Active Diagnoses</div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {disorders.map((d) => (
          <div
            key={d.name}
            className="flex justify-between items-center bg-gradient-to-br from-[#062A2F] to-[#041F24] px-3 py-2 rounded-xl border border-teal-400/10 transition-all duration-300 hover:border-teal-300/40 hover:shadow-[0_0_20px_rgba(20,184,166,0.2)] hover:-translate-y-1"
          >
            <span className="text-sm text-zinc-200">{d.name}</span>
            <SeverityBadge level={d.badge} label={d.severity} />
          </div>
        ))}
      </div>
    </div>
  );
}

function SymptomsSummary() {
  const symptoms = [
    "Hypervigilance",
    "Attention drift",
    "Sleep disruption",
    "Emotional spikes",
    "Impulsivity",
    "Intrusive thoughts",
    "Avoidance behaviors",
    "Working memory deficits",
  ];
  return (
    <div className="space-y-2">
      <div className="text-xs text-zinc-500 uppercase tracking-widest mb-3">Active Symptom Profile</div>
      <div className="grid grid-cols-2 gap-x-6 gap-y-1.5">
        {symptoms.map((s) => (
          <div key={s} className="flex items-center gap-2 text-sm text-zinc-300">
            <div className="w-1.5 h-1.5 rounded-full bg-teal-400/60 shrink-0" />
            {s}
          </div>
        ))}
      </div>
    </div>
  );
}

function TreatmentPlan() {
  const items = [
    { label: "Trauma-focused CBT", status: "Active", badge: "green" },
    { label: "ADHD Coaching", status: "Active", badge: "green" },
    { label: "Medication Adherence", status: "88%", badge: "teal" },
    { label: "Sleep Stabilization Protocol", status: "In Progress", badge: "amber" },
    { label: "Mindfulness + Grounding", status: "Recommended", badge: "teal" },
    { label: "Group Therapy", status: "Pending", badge: "zinc" },
  ];
  return (
    <div className="space-y-2">
      <div className="text-xs text-zinc-500 uppercase tracking-widest mb-3">Treatment Plan</div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {items.map((item) => (
          <div
            key={item.label}
            className="flex justify-between items-center bg-gradient-to-br from-[#062A2F] to-[#041F24] px-3 py-2 rounded-xl border border-teal-400/10 transition-all duration-300 hover:border-teal-300/40 hover:shadow-[0_0_20px_rgba(20,184,166,0.2)] hover:-translate-y-1"
          >
            <span className="text-sm text-zinc-200">{item.label}</span>
            <SeverityBadge level={item.badge} label={item.status} />
          </div>
        ))}
      </div>
    </div>
  );
}

function SeverityBadge({ level, label }: { level: string; label: string }) {
  const cls =
    level === "red"
      ? "bg-red-500/15 text-red-300 border-red-400/20"
      : level === "amber" || level === "orange"
      ? "bg-amber-500/15 text-amber-300 border-amber-400/20"
      : level === "green"
      ? "bg-green-500/15 text-green-300 border-green-400/20"
      : level === "zinc"
      ? "bg-zinc-500/15 text-zinc-400 border-zinc-400/20"
      : "bg-teal-500/15 text-teal-300 border-teal-400/20";
  return (
    <span className={`text-xs px-2 py-1 rounded border font-medium ${cls}`}>{label}</span>
  );
}

function Info({
  label,
  value,
  color,
  mono,
}: {
  label: string;
  value: string;
  color?: "green" | "amber" | "red";
  mono?: boolean;
}) {
  const colorClass =
    color === "green"
      ? "text-green-400"
      : color === "amber"
      ? "text-amber-400"
      : color === "red"
      ? "text-red-400"
      : "text-white";
  return (
    <div>
      <div className="text-xs text-zinc-600 uppercase tracking-widest mb-0.5">{label}</div>
      <div className={`text-sm font-medium ${colorClass} ${mono ? "font-mono" : ""}`}>{value}</div>
    </div>
  );
}

function InfoBox({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="bg-[#062A2F] px-3 py-2 rounded border border-teal-400/15 min-w-[130px]">
      <div className="text-[10px] text-teal-600 uppercase tracking-widest mb-0.5">{label}</div>
      <div className="text-sm text-white font-medium whitespace-nowrap">{value}</div>
      {sub && <div className="text-[10px] text-zinc-600 mt-0.5">{sub}</div>}
    </div>
  );
}

function Mini({
  label,
  value,
  pct,
  color,
}: {
  label: string;
  value: string;
  pct: number;
  color?: "red" | "green" | "amber";
}) {
  const textClass =
    color === "red"
      ? "text-red-400"
      : color === "green"
      ? "text-green-400"
      : color === "amber"
      ? "text-amber-400"
      : "text-teal-300";

  const barClass =
    color === "red"
      ? "bg-red-400"
      : color === "green"
      ? "bg-green-400"
      : color === "amber"
      ? "bg-amber-400"
      : "bg-teal-400";

  return (
    <div className="bg-gradient-to-br from-[#062A2F] to-[#041F24] px-3 py-2 rounded-xl border border-teal-400/10 transition-all duration-300 hover:border-teal-300/40 hover:shadow-[0_0_20px_rgba(20,184,166,0.2)] hover:-translate-y-1">
      <div className="text-xs text-zinc-500 mb-1">{label}</div>
      <div className={`text-sm font-bold mb-1.5 ${textClass}`}>{value}</div>
      <div className="h-1.5 bg-[#0B2A2F] rounded-full overflow-hidden">
        <div className={`h-full ${barClass} transition-all`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
