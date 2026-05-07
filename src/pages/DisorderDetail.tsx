import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { getDisorderById, getMedicationsForDisorder } from "../lib/crosslinks";

const CLASS_COLORS: Record<string, string> = {
  "Stimulant": "bg-amber-500/10 text-amber-400 border-amber-500/20",
  "SSRI": "bg-blue-500/10 text-blue-400 border-blue-500/20",
  "SNRI": "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  "NDRI": "bg-sky-500/10 text-sky-400 border-sky-500/20",
  "NRI": "bg-teal-500/10 text-teal-400 border-teal-500/20",
  "NaSSA": "bg-teal-500/10 text-teal-400 border-teal-500/20",
  "Mood Stabilizer": "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  "Atypical Antipsychotic": "bg-rose-500/10 text-rose-300 border-rose-500/20",
  "Typical Antipsychotic": "bg-rose-700/10 text-rose-400 border-rose-700/20",
  "Benzodiazepine": "bg-red-500/10 text-red-400 border-red-500/20",
  "Azapirone": "bg-blue-500/10 text-blue-400 border-blue-500/20",
  "Alpha-2 Agonist": "bg-zinc-500/10 text-zinc-400 border-zinc-500/20",
  "Alpha-1 Blocker": "bg-zinc-500/10 text-zinc-400 border-zinc-500/20",
  "Opioid Antagonist": "bg-orange-500/10 text-orange-400 border-orange-500/20",
  "Opioid Partial Agonist": "bg-orange-500/10 text-orange-400 border-orange-500/20",
  "GABA/NMDA Modulator": "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  "AChE Inhibitor": "bg-blue-500/10 text-blue-400 border-blue-500/20",
  "NMDA Antagonist": "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  "Wakefulness Agent": "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  "TCA": "bg-zinc-400/10 text-zinc-300 border-zinc-400/20",
};

function getClassColors(cls: string) {
  return CLASS_COLORS[cls] ?? "bg-zinc-700/20 text-zinc-400 border-zinc-700/30";
}

function Section({ title, items }: { title: string; items: string[] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-white/10 rounded overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 bg-[#0d1b34] hover:bg-[#112040] transition-colors text-left"
      >
        <div className="flex items-center gap-3">
          <div className="text-blue-400 font-bold text-lg w-5 text-center">
            {open ? "−" : "+"}
          </div>
          <span className="font-medium text-sm">{title}</span>
          <span className="text-xs text-zinc-500 bg-white/5 px-2 py-0.5 rounded-full">{items.length}</span>
        </div>
        <ChevronDown size={15} className={`text-zinc-500 transition-transform duration-200 ${open ? "rotate-0" : "-rotate-90"}`} />
      </button>
      {open && (
        <div className="bg-[#081224] divide-y divide-white/5">
          {items.map((item, i) => (
            <div key={i} className="px-5 py-3 text-sm text-zinc-300 hover:bg-white/[0.03] transition-colors">
              <span className="text-zinc-500 mr-2 font-mono text-xs">{String(i + 1).padStart(2, "0")}</span>
              {item}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ManageabilityBar({ value }: { value: number }) {
  const color = value >= 70 ? "bg-emerald-500" : value >= 50 ? "bg-yellow-500" : "bg-red-500";
  return (
    <div className="mt-2">
      <div className="flex justify-between text-xs text-zinc-500 mb-1">
        <span>0%</span>
        <span className="font-mono text-white">{value}%</span>
        <span>100%</span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all ${color}`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

export default function DisorderDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const numericId = id ? parseInt(id, 10) : NaN;
  const disorder = !isNaN(numericId) ? getDisorderById(numericId) : undefined;

  if (!disorder) {
    return (
      <div className="min-h-screen bg-[#081224] text-white p-6">
        <button
          onClick={() => navigate(-1)}
          className="text-xs text-zinc-500 hover:text-zinc-300 mb-6 inline-flex items-center gap-1 transition-colors"
        >
          &larr; Back
        </button>
        <div className="text-center mt-20">
          <div className="text-4xl font-mono text-zinc-700 mb-4">404</div>
          <div className="text-zinc-400 text-lg mb-2">Disorder not found</div>
          <div className="text-zinc-600 text-sm font-mono">ID: {id}</div>
        </div>
      </div>
    );
  }

  const linkedMeds = getMedicationsForDisorder(disorder);
  const severityColor =
    disorder.severity === "Severe" ? "bg-red-500/10 text-red-400 border-red-500/20"
    : disorder.severity === "Moderate" ? "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"
    : disorder.severity === "Mild" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
    : "bg-zinc-500/10 text-zinc-400 border-zinc-500/20";

  return (
    <div className="min-h-screen bg-[#081224] text-white">
      <div className="max-w-4xl mx-auto p-6">
        <button
          onClick={() => navigate(-1)}
          className="text-xs text-zinc-500 hover:text-zinc-300 mb-6 inline-flex items-center gap-1 transition-colors"
        >
          &larr; Back
        </button>

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-mono text-zinc-600 tracking-widest uppercase">{disorder.category}</span>
            {disorder.vaFlag && (
              <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-mono">VA</span>
            )}
          </div>
          <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
            <h1 className="text-3xl font-bold tracking-tight">{disorder.name}</h1>
            <span className={`text-xs px-3 py-1 rounded border font-mono ${severityColor}`}>
              {disorder.severity}
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            <div className="bg-[#0d1b34] rounded p-3 border border-white/5">
              <div className="text-xs text-zinc-500 mb-1 font-mono uppercase tracking-widest">Severity</div>
              <div className="text-sm font-medium">{disorder.severity}</div>
            </div>
            <div className="bg-[#0d1b34] rounded p-4 border border-white/5 col-span-2">
              <div className="text-xs text-zinc-500 mb-1 font-mono uppercase tracking-widest">Manageability Score</div>
              <ManageabilityBar value={disorder.manageability} />
            </div>
          </div>
        </div>

        {/* Clinical Sections */}
        <div className="space-y-3 mb-8">
          {disorder.symptoms.length > 0 && (
            <Section title="Symptoms" items={disorder.symptoms} />
          )}
          {disorder.treatments.length > 0 && (
            <Section title="Evidence-Based Treatments" items={disorder.treatments} />
          )}
          {disorder.meds.length > 0 && (
            <Section title="Pharmacotherapy Overview" items={disorder.meds} />
          )}
          {disorder.vaPrograms.length > 0 && (
            <Section title="VA Resources & Programs" items={disorder.vaPrograms} />
          )}
        </div>

        {/* Linked Medications Grid */}
        {linkedMeds.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
              <span className="text-xs font-mono tracking-widest text-blue-400 uppercase">Linked Medication Profiles</span>
              <span className="text-xs text-zinc-600 font-mono ml-auto">{linkedMeds.length} records</span>
            </div>
            <div className="grid md:grid-cols-2 gap-3">
              {linkedMeds.map((med) => (
                <button
                  key={med.id}
                  onClick={() => navigate("/psychiatric-medications")}
                  className="text-left bg-[#030d1e] border border-blue-900/40 hover:border-blue-500/40 rounded p-4 transition-all group"
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <div className="font-semibold text-white text-sm group-hover:text-blue-300 transition-colors">{med.name}</div>
                      <div className="text-xs text-zinc-500 font-mono">{med.brand}</div>
                    </div>
                    <div className="flex flex-col items-end gap-1 shrink-0">
                      <span className={`text-[10px] px-2 py-0.5 rounded border font-mono ${getClassColors(med.class)}`}>
                        {med.class}
                      </span>
                      {med.vaAvailable && (
                        <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-mono">VA</span>
                      )}
                    </div>
                  </div>
                  <div className="text-xs text-zinc-500 leading-relaxed line-clamp-2">{med.moa}</div>
                  {med.schedule !== "Non-scheduled" && (
                    <div className="mt-2">
                      <span className="text-[10px] px-2 py-0.5 rounded bg-red-500/10 text-red-400 border border-red-500/20 font-mono">
                        {med.schedule}
                      </span>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
