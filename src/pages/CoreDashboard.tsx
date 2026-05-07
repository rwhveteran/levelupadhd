import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronDown } from "lucide-react";

const disorderCategories = [
  {
    name: "Neurodevelopmental",
    count: 3,
    items: [
      { name: "ADHD", id: "adhd" },
      { name: "Autism Spectrum Disorder", id: "autism" },
      { name: "Intellectual Disability", id: "intellectual-disability" }
    ]
  },
  {
    name: "Mood Disorders",
    count: 3,
    items: [
      { name: "Depression", id: "depression" },
      { name: "Bipolar Disorder", id: "bipolar" },
      { name: "Persistent Depressive Disorder", id: "dysthymia" }
    ]
  },
  {
    name: "Anxiety Disorders",
    count: 2,
    items: [
      { name: "Generalized Anxiety Disorder", id: "anxiety" },
      { name: "Social Anxiety Disorder", id: "social-anxiety" }
    ]
  },
  {
    name: "Trauma & Stressor-Related",
    count: 2,
    items: [
      { name: "PTSD", id: "ptsd" },
      { name: "Acute Stress Disorder", id: "acute-stress" }
    ]
  },
  {
    name: "Obsessive-Compulsive",
    count: 1,
    items: [
      { name: "OCD", id: "ocd" }
    ]
  },
  {
    name: "Substance-Related",
    count: 1,
    items: [
      { name: "Substance Use Disorders", id: "substance-use" }
    ]
  },
  {
    name: "Neurocognitive",
    count: 2,
    items: [
      { name: "Traumatic Brain Injury", id: "tbi" },
      { name: "Cognitive Impairment / Dementia", id: "cognitive-impairment" }
    ]
  }
];

function DisorderAccordion({ cat, onSelect }: {
  cat: typeof disorderCategories[0];
  onSelect: (id: string) => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-white/10 rounded overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-4 bg-[#0d1b34] hover:bg-[#12264a] transition-colors text-left"
      >
        <div className="flex items-center gap-3">
          <div className="text-blue-400 font-bold text-base w-4 text-center select-none">
            {open ? "−" : "+"}
          </div>
          <span className="font-medium text-sm">{cat.name}</span>
          <span className="text-xs text-zinc-500 bg-white/5 px-2 py-0.5 rounded-full">{cat.items.length}</span>
        </div>
        <ChevronDown size={14} className={`text-zinc-500 transition-transform duration-200 ${open ? "rotate-0" : "-rotate-90"}`} />
      </button>
      {open && (
        <div className="bg-[#081224] divide-y divide-white/5">
          {cat.items.map((item, i) => (
            <button
              key={i}
              onClick={() => onSelect(item.id)}
              className="w-full flex items-center justify-between px-5 py-3 hover:bg-[#12264a] transition-colors text-left group"
            >
              <span className="text-sm text-zinc-300 group-hover:text-white transition-colors">{item.name}</span>
              <span className="text-zinc-600 group-hover:text-zinc-300 transition-colors text-sm">→</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function CoreDashboard() {
  const navigate = useNavigate();

  const disorders = [
    "ADHD", "Depression", "Anxiety", "PTSD", "Bipolar",
    "OCD", "Substance Use", "Autism", "TBI", "Cognitive Impairment"
  ];

  const neuroscience = [
    "Mental Status Exam",
    "Cranial Nerves",
    "Motor Function",
    "Sensory Function",
    "Reflexes",
    "Coordination & Gait",
    "Numerical Cognition",
    "Integer Processing"
  ];

  const assessments = [
    "SCL-90-R", "CDI-2", "CTONI-2", "SEARS", "SCID-5",
    "GAD-7", "PHQ-9", "MMSE", "BAI", "Y-BOCS",
    "C-SSRS", "YMRS", "LSAS"
  ];

  const scoringSystems = [
    "IQ Scores (Mean 100)",
    "Module Marks (%)",
    "Functional Status (0–8)",
    "Glasgow Coma Scale",
    "Raw Scores",
    "Percentiles",
    "Integer Mapping",
    "Signal Weighting"
  ];

  const stats = [
    { label: "Categories", value: 30, route: "/core-engine" },
    { label: "Integers", value: 1024, route: "/markers" },
    { label: "Disorders", value: 120, route: "/disorders" },
    { label: "Symptoms", value: 800, route: "/symptoms" },
    { label: "Assessments", value: 150, route: "/assessment-engine" },
    { label: "VA Programs", value: 65, route: "/va-programs" },
    { label: "VHA Directives", value: 22, route: "/vha-directives" },
    { label: "VA Facilities", value: 170, route: "/va-facilities" },
    { label: "Peer Groups", value: 50, route: "/peer-groups" },
    { label: "Crisis Resources", value: 20, route: "/crisis-resources" },
    { label: "Neuroscience Domains", value: 12, route: "/neuroscience" },
    { label: "Neuro Components", value: 8, route: "/neuro-exam" }
  ];

  return (
    <div className="min-h-screen bg-[#081224] text-white p-6">

      <h1 className="text-3xl font-bold mb-2">Core Engine Dashboard</h1>
      <p className="text-zinc-400 mb-8 text-sm">Clinical Intelligence Platform — Neuroscience + Assessment Integration</p>

      {/* TOP SYSTEM METRICS */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-12">
        {stats.map((s) => (
          <button
            key={s.label}
            onClick={() => navigate(s.route)}
            className="bg-[#0d1b34] border border-white/10 p-4 rounded hover:bg-[#12264a] transition-colors text-left"
          >
            <div className="text-xs text-zinc-400 mb-1">{s.label}</div>
            <div className="text-2xl font-bold">{s.value}</div>
          </button>
        ))}
      </div>

      {/* SEVERITY + MANAGEABILITY ENGINE */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-1 h-6 bg-red-500 rounded-full" />
          <h2 className="text-xl font-semibold">Severity + Manageability Engine</h2>
          <span className="text-xs text-zinc-500 ml-2">SMI Rate: 5.6% — Global Engine Rules Active</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div className="bg-[#0d1b34] p-5 rounded border border-red-500/20">
            <div className="text-sm text-red-400 font-medium mb-1">Low Manageability</div>
            <div className="text-2xl font-bold mb-1">20–40%</div>
            <div className="text-xs text-zinc-400">Personality / Substance / Somatic</div>
            <div className="mt-3 text-xs text-red-400/70 bg-red-500/5 rounded p-2 border border-red-500/10">
              Long-term intervention protocol triggered
            </div>
          </div>
          <div className="bg-[#0d1b34] p-5 rounded border border-yellow-500/20">
            <div className="text-sm text-yellow-400 font-medium mb-1">Moderate</div>
            <div className="text-2xl font-bold mb-1">40–70%</div>
            <div className="text-xs text-zinc-400">Bipolar / Dissociative / Neuro Motor</div>
            <div className="mt-3 text-xs text-yellow-400/70 bg-yellow-500/5 rounded p-2 border border-yellow-500/10">
              Stabilization-dependent management
            </div>
          </div>
          <div className="bg-[#0d1b34] p-5 rounded border border-emerald-500/20">
            <div className="text-sm text-emerald-400 font-medium mb-1">High</div>
            <div className="text-2xl font-bold mb-1">70–90%</div>
            <div className="text-xs text-zinc-400">Relational / Behavioral</div>
            <div className="mt-3 text-xs text-emerald-400/70 bg-emerald-500/5 rounded p-2 border border-emerald-500/10">
              Short-cycle recovery model active
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="bg-[#0a1628] p-3 rounded border border-white/5 text-xs text-zinc-400">
            <span className="text-white font-medium">Rule 1:</span> IF severity &ge; Severe → escalate to multi-layer system
          </div>
          <div className="bg-[#0a1628] p-3 rounded border border-white/5 text-xs text-zinc-400">
            <span className="text-white font-medium">Rule 2:</span> IF manageability &le; 40% → long-term intervention protocol
          </div>
          <div className="bg-[#0a1628] p-3 rounded border border-white/5 text-xs text-zinc-400">
            <span className="text-white font-medium">Rule 3:</span> IF manageability &ge; 70% → short-cycle recovery model
          </div>
        </div>
      </div>

      {/* DISORDERS */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-1 h-6 bg-blue-500 rounded-full" />
            <h2 className="text-xl font-semibold">Disorders</h2>
            <span className="text-xs text-zinc-500 ml-2">Clinical Classification — Click to expand</span>
          </div>
          <button
            onClick={() => navigate("/disorders-61-100")}
            className="text-xs text-blue-400 hover:text-blue-300 transition-colors bg-blue-500/10 border border-blue-500/20 px-3 py-1.5 rounded"
          >
            View 61–100 →
          </button>
        </div>
        <div className="space-y-2">
          {disorderCategories.map((cat) => (
            <DisorderAccordion
              key={cat.name}
              cat={cat}
              onSelect={(id) => navigate(`/disorder/${id}`)}
            />
          ))}
        </div>
      </div>

      {/* NEUROSCIENCE */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-1 h-6 bg-cyan-500 rounded-full" />
          <h2 className="text-xl font-semibold">Neuroscience System</h2>
          <span className="text-xs text-zinc-500 ml-2">Brain Examination Components</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {neuroscience.map((n) => (
            <div
              key={n}
              className="bg-[#0d1b34] p-4 border border-white/10 rounded hover:border-cyan-500/40 hover:bg-[#0f2040] transition-all cursor-pointer"
            >
              <div className="text-sm font-medium">{n}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ASSESSMENTS */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-1 h-6 bg-emerald-500 rounded-full" />
          <h2 className="text-xl font-semibold">Clinical Assessments</h2>
          <span className="text-xs text-zinc-500 ml-2">Standardized Evaluation Tools</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {assessments.map((a) => (
            <button
              key={a}
              onClick={() => navigate("/national-assessments")}
              className="bg-[#0d1b34] p-4 border border-white/10 rounded hover:bg-[#12264a] hover:border-emerald-500/40 transition-all text-left"
            >
              <div className="text-sm font-medium">{a}</div>
            </button>
          ))}
        </div>
      </div>

      {/* SCORING SYSTEMS */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-1 h-6 bg-amber-500 rounded-full" />
          <h2 className="text-xl font-semibold">Scoring Systems</h2>
          <span className="text-xs text-zinc-500 ml-2">Integer-Based Logic & Signal Weighting</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {scoringSystems.map((s) => (
            <div
              key={s}
              className="bg-[#0d1b34] p-4 border border-white/10 rounded hover:border-amber-500/40 hover:bg-[#0f2040] transition-all cursor-pointer"
            >
              <div className="text-sm font-medium">{s}</div>
            </div>
          ))}
        </div>
      </div>

      {/* CORE CATEGORIES */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-1 h-6 bg-zinc-400 rounded-full" />
          <h2 className="text-xl font-semibold">Core Categories</h2>
          <span className="text-xs text-zinc-500 ml-2">Cognitive Domain Mapping</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[
            "Attention", "Execution", "Drift", "Impulse", "Emotion",
            "Memory", "Planning", "Motivation", "Task Control", "Cognitive Load"
          ].map((c) => (
            <div
              key={c}
              className="bg-[#0d1b34] border border-white/10 p-4 rounded hover:bg-[#12264a] transition-colors"
            >
              <div className="text-sm font-medium">{c}</div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
