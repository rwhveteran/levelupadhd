import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronDown } from "lucide-react";

interface DisorderGroup {
  group: string;
  range: string;
  tools: string;
  meds: string;
  severity: string;
  manageability: string;
  tier: "low" | "moderate" | "high";
  items: { name: string; id: string }[];
}

const data: DisorderGroup[] = [
  {
    group: "Personality Disorders",
    range: "61–65",
    tools: "PID-5, SCID-5-PD",
    meds: "Antipsychotics, Mood Stabilizers",
    severity: "Moderate–Severe",
    manageability: "20–40%",
    tier: "low",
    items: [
      { name: "Borderline Personality Disorder", id: "bpd" },
      { name: "Narcissistic Personality Disorder", id: "npd" },
      { name: "Antisocial Personality Disorder", id: "aspd" },
      { name: "Avoidant Personality Disorder", id: "avpd" },
      { name: "Obsessive-Compulsive Personality Disorder", id: "ocpd" }
    ]
  },
  {
    group: "Somatic Symptom Disorders",
    range: "66–70",
    tools: "PHQ-15, Whiteley Index",
    meds: "SSRIs, TCAs",
    severity: "Moderate",
    manageability: "40–60%",
    tier: "moderate",
    items: [
      { name: "Somatic Symptom Disorder", id: "somatic-symptom" },
      { name: "Illness Anxiety Disorder", id: "illness-anxiety" },
      { name: "Conversion Disorder (FND)", id: "conversion" },
      { name: "Psychological Factors Affecting Medical Conditions", id: "psych-medical" },
      { name: "Factitious Disorder", id: "factitious" }
    ]
  },
  {
    group: "Substance Use Disorders",
    range: "71–75",
    tools: "DAST-10, AUDIT-C",
    meds: "Naltrexone, Varenicline, Bupropion",
    severity: "Severe",
    manageability: "40–50%",
    tier: "low",
    items: [
      { name: "Alcohol Use Disorder", id: "aud" },
      { name: "Opioid Use Disorder", id: "oud" },
      { name: "Stimulant Use Disorder", id: "stimulant-use" },
      { name: "Cannabis Use Disorder", id: "cannabis-use" },
      { name: "Tobacco Use Disorder", id: "tobacco-use" }
    ]
  },
  {
    group: "Neurodevelopmental Motor Disorders",
    range: "76–80",
    tools: "MABC-2, YGTSS",
    meds: "Guanfacine, Clonidine",
    severity: "Mild–Moderate",
    manageability: "50–70%",
    tier: "moderate",
    items: [
      { name: "Developmental Coordination Disorder", id: "dcd" },
      { name: "Tourette Syndrome", id: "tourette" },
      { name: "Persistent Motor Tic Disorder", id: "motor-tic" },
      { name: "Stereotypic Movement Disorder", id: "stereotypic-movement" },
      { name: "Vocal Tic Disorder", id: "vocal-tic" }
    ]
  },
  {
    group: "Bipolar-Induced & Cyclothymic",
    range: "81–85",
    tools: "MDQ",
    meds: "Lithium, Quetiapine",
    severity: "Severe",
    manageability: "50–70%",
    tier: "moderate",
    items: [
      { name: "Bipolar I Disorder", id: "bipolar-1" },
      { name: "Bipolar II Disorder", id: "bipolar-2" },
      { name: "Cyclothymic Disorder", id: "cyclothymia" },
      { name: "Substance-Induced Bipolar Disorder", id: "substance-bipolar" },
      { name: "Bipolar Due to Medical Condition", id: "medical-bipolar" }
    ]
  },
  {
    group: "Dissociative Disorders",
    range: "86–90",
    tools: "DES-II",
    meds: "SSRIs",
    severity: "Moderate–Severe",
    manageability: "40–60%",
    tier: "moderate",
    items: [
      { name: "Dissociative Identity Disorder", id: "did" },
      { name: "Dissociative Amnesia", id: "dissociative-amnesia" },
      { name: "Depersonalization-Derealization Disorder", id: "depersonalization" },
      { name: "Trance Disorder", id: "trance" },
      { name: "Possession Trance Disorder", id: "possession-trance" }
    ]
  },
  {
    group: "Gender & Sexual Health",
    range: "91–95",
    tools: "GIDQ",
    meds: "Hormone Therapy",
    severity: "Variable",
    manageability: "60–80%",
    tier: "high",
    items: [
      { name: "Gender Dysphoria", id: "gender-dysphoria" },
      { name: "Sexual Dysfunction", id: "sexual-dysfunction" },
      { name: "Fetishistic Disorder", id: "fetishistic" },
      { name: "Paraphilic Disorders", id: "paraphilic" },
      { name: "Hypoactive Sexual Desire Disorder", id: "hsdd" }
    ]
  },
  {
    group: "Relational & V-Code Conditions",
    range: "96–100",
    tools: "GAF",
    meds: "None",
    severity: "Mild–Moderate",
    manageability: "70–90%",
    tier: "high",
    items: [
      { name: "Relational Problems (V-Code)", id: "relational-problems" },
      { name: "Caregiver-Child Relationship Problem", id: "caregiver-child" },
      { name: "Parent-Child Relational Problem", id: "parent-child" },
      { name: "Intimate Partner Violence", id: "ipv" },
      { name: "Phase of Life Problem", id: "phase-life" }
    ]
  }
];

const ITEMS_PER_PAGE = 3;

const tierConfig = {
  low: {
    border: "border-red-500/20",
    badge: "bg-red-500/10 text-red-400 border border-red-500/20",
    dot: "bg-red-500",
    label: "Low Manageability"
  },
  moderate: {
    border: "border-yellow-500/20",
    badge: "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20",
    dot: "bg-yellow-500",
    label: "Moderate"
  },
  high: {
    border: "border-emerald-500/20",
    badge: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
    dot: "bg-emerald-500",
    label: "High"
  }
};

function GroupAccordion({ group, onSelectItem }: {
  group: DisorderGroup;
  onSelectItem: (id: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const config = tierConfig[group.tier];

  return (
    <div className={`border rounded overflow-hidden ${config.border}`}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-4 bg-[#0d1b34] hover:bg-[#112040] transition-colors text-left"
      >
        <div className="flex items-center gap-3">
          <div className="text-blue-400 font-bold text-lg w-5 text-center select-none">
            {open ? "−" : "+"}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-sm">{group.group}</span>
              <span className="text-xs text-zinc-500 font-mono">({group.range})</span>
            </div>
            <div className="text-xs text-zinc-500 mt-0.5">{group.items.length} disorders</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className={`hidden md:inline-block text-xs px-2 py-0.5 rounded ${config.badge}`}>
            {group.manageability}
          </span>
          <ChevronDown
            size={15}
            className={`text-zinc-500 transition-transform duration-200 ${open ? "rotate-0" : "-rotate-90"}`}
          />
        </div>
      </button>

      {open && (
        <div className="bg-[#081224]">
          {/* Clinical info row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 p-3 border-b border-white/5">
            <div className="bg-[#0d1b34] rounded p-2">
              <div className="text-xs text-zinc-500">Tools</div>
              <div className="text-xs text-zinc-300 mt-0.5">{group.tools}</div>
            </div>
            <div className="bg-[#0d1b34] rounded p-2">
              <div className="text-xs text-zinc-500">Medications</div>
              <div className="text-xs text-zinc-300 mt-0.5">{group.meds}</div>
            </div>
            <div className="bg-[#0d1b34] rounded p-2">
              <div className="text-xs text-zinc-500">Severity</div>
              <div className="text-xs text-zinc-300 mt-0.5">{group.severity}</div>
            </div>
            <div className="bg-[#0d1b34] rounded p-2">
              <div className="text-xs text-zinc-500">Manageability</div>
              <div className={`text-xs font-semibold mt-0.5 ${
                group.tier === "low" ? "text-red-400" : group.tier === "moderate" ? "text-yellow-400" : "text-emerald-400"
              }`}>{group.manageability}</div>
            </div>
          </div>

          {/* Disorder items */}
          <div className="divide-y divide-white/5">
            {group.items.map((item, i) => (
              <button
                key={i}
                onClick={() => onSelectItem(item.id)}
                className="w-full flex items-center justify-between px-5 py-3 hover:bg-[#12264a] transition-colors text-left group"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-1.5 h-1.5 rounded-full ${config.dot} opacity-60`} />
                  <span className="text-sm text-zinc-200 group-hover:text-white transition-colors">{item.name}</span>
                </div>
                <span className="text-zinc-600 group-hover:text-zinc-300 transition-colors text-sm">→</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function Disorders61to100() {
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const [openAll, setOpenAll] = useState(false);

  const totalPages = Math.ceil(data.length / ITEMS_PER_PAGE);
  const paginated = data.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);
  const startIndex = (page - 1) * ITEMS_PER_PAGE + 1;
  const endIndex = Math.min(page * ITEMS_PER_PAGE, data.length);

  return (
    <div className="min-h-screen bg-[#081224] text-white p-6">

      <button
        onClick={() => navigate("/core-dashboard")}
        className="text-xs text-zinc-500 hover:text-zinc-300 mb-6 inline-flex items-center gap-1 transition-colors"
      >
        &larr; Back to Dashboard
      </button>

      <div className="flex flex-wrap items-start justify-between gap-4 mb-2">
        <h1 className="text-3xl font-bold">Disorders 61–100</h1>
        <button
          onClick={() => setOpenAll(!openAll)}
          className="text-xs px-3 py-1.5 rounded bg-[#0d1b34] border border-white/10 hover:bg-[#12264a] transition-colors"
        >
          {openAll ? "Collapse All" : "Expand All"}
        </button>
      </div>
      <p className="text-zinc-400 text-sm mb-6">
        DSM-style classification — Click any group to expand. Click a disorder to view full clinical detail.
      </p>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 mb-6">
        {(["low", "moderate", "high"] as const).map((tier) => (
          <div key={tier} className="flex items-center gap-2 text-xs text-zinc-400">
            <div className={`w-2.5 h-2.5 rounded-full ${tierConfig[tier].dot}/70`} />
            {tierConfig[tier].label}
          </div>
        ))}
      </div>

      {/* Pagination header */}
      <div className="flex items-center justify-between bg-[#0a1628] border border-white/5 rounded px-4 py-3 mb-4">
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
          className="px-3 py-1.5 rounded bg-[#0d2040] text-sm text-blue-300 hover:bg-[#122a55] disabled:opacity-30 disabled:cursor-not-allowed transition-all font-mono"
        >
          &laquo;&laquo;
        </button>

        <div className="flex flex-col items-center">
          <span className="text-sm font-bold font-mono">Page {page} of {totalPages}</span>
          <span className="text-xs text-zinc-500">Groups {startIndex}–{endIndex} of {data.length}</span>
        </div>

        <button
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          disabled={page === totalPages}
          className="px-3 py-1.5 rounded bg-[#0d2040] text-sm text-blue-300 hover:bg-[#122a55] disabled:opacity-30 disabled:cursor-not-allowed transition-all font-mono"
        >
          &raquo;&raquo;
        </button>
      </div>

      {/* Page number buttons */}
      <div className="flex items-center gap-2 mb-5 flex-wrap">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
          <button
            key={p}
            onClick={() => setPage(p)}
            className={`w-8 h-8 rounded text-xs font-mono transition-all ${
              p === page
                ? "bg-blue-600 text-white"
                : "bg-[#0d2040] text-zinc-400 hover:bg-[#122a55] hover:text-white"
            }`}
          >
            {p}
          </button>
        ))}
      </div>

      {/* Accordion groups */}
      <div className="space-y-3">
        {paginated.map((group, i) => (
          <GroupAccordion
            key={group.range}
            group={group}
            onSelectItem={(id) => navigate(`/disorder/${id}`)}
          />
        ))}
      </div>

      {/* Engine Rules Footer */}
      <div className="mt-10 bg-[#0d1b34] border border-white/5 rounded p-5">
        <div className="text-sm font-semibold text-zinc-300 mb-3">Global Engine Rules</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-zinc-400">
          <div className="bg-[#081224] p-3 rounded">
            <span className="text-white font-medium">Rule 1:</span> IF severity &ge; Severe → escalate to multi-layer system
          </div>
          <div className="bg-[#081224] p-3 rounded">
            <span className="text-white font-medium">Rule 2:</span> IF manageability &le; 40% → long-term intervention protocol
          </div>
          <div className="bg-[#081224] p-3 rounded">
            <span className="text-white font-medium">Rule 3:</span> IF manageability &ge; 70% → short-cycle recovery model
          </div>
        </div>
        <div className="mt-3 text-xs text-zinc-500">SMI Rate: 5.6% — Active across all categories</div>
      </div>
    </div>
  );
}
