import { useState } from "react";
import { useNavigate } from "react-router-dom";

const DISORDERS = [
  {
    id: "ptsd",
    name: "Post-Traumatic Stress Disorder",
    category: "Trauma & Stressor-Related",
    impact: 82,
    manageable: 68,
    vaFlag: true,
    symptoms: ["Flashbacks & intrusive memories", "Hypervigilance", "Avoidance behaviors", "Emotional numbing", "Nightmares"],
    treatments: ["Prolonged Exposure (PE)", "Cognitive Processing Therapy", "EMDR", "Group Therapy"],
    meds: ["Sertraline (Zoloft)", "Paroxetine (Paxil)", "Prazosin (nightmares)", "Venlafaxine"],
    va: ["VA National Center for PTSD", "Vet Centers — Readjustment Counseling", "PCL-5 screening tool", "VA PTSD Coach App"]
  },
  {
    id: "depression",
    name: "Major Depressive Disorder",
    category: "Mood Disorders",
    impact: 74,
    manageable: 72,
    vaFlag: true,
    symptoms: ["Persistent low mood", "Anhedonia (loss of pleasure)", "Fatigue & low energy", "Cognitive fog", "Suicidal ideation"],
    treatments: ["CBT", "Behavioral Activation", "Interpersonal Therapy", "TMS / ECT (severe)"],
    meds: ["Sertraline", "Escitalopram", "Bupropion (Wellbutrin)", "Venlafaxine", "Mirtazapine"],
    va: ["VA Whole Health Program", "VA CALM Program", "Make the Connection Network", "Veterans Crisis Line 988"]
  },
  {
    id: "adhd",
    name: "ADHD — Attention Deficit Hyperactivity",
    category: "Neurodevelopmental",
    impact: 67,
    manageable: 74,
    vaFlag: false,
    symptoms: ["Sustained attention failure", "Impulsivity & poor inhibition", "Hyperactivity", "Executive dysfunction", "Time blindness"],
    treatments: ["CBT for ADHD", "Executive Function Coaching", "Behavioral Therapy", "Psychoeducation"],
    meds: ["Methylphenidate (Ritalin)", "Amphetamine salts (Adderall)", "Atomoxetine (Strattera)", "Guanfacine (Intuniv)"],
    va: ["VA Mental Health ADHD Program", "My HealtheVet Portal", "VA Caregiver Support", "VA Vocational Rehab"]
  },
  {
    id: "anxiety",
    name: "Generalized Anxiety Disorder",
    category: "Anxiety Disorders",
    impact: 61,
    manageable: 78,
    vaFlag: true,
    symptoms: ["Excessive uncontrollable worry", "Muscle tension", "Sleep disturbance", "Restlessness", "Concentration difficulty"],
    treatments: ["CBT", "Acceptance & Commitment Therapy", "Relaxation Training", "Exposure Therapy"],
    meds: ["Escitalopram", "Sertraline", "Buspirone", "Venlafaxine", "Hydroxyzine (short-term)"],
    va: ["VA CALM Program", "VA Anxiety Clinic", "Veterans Crisis Line 988", "VA Mental Health Residential"]
  },
  {
    id: "bipolar",
    name: "Bipolar Disorder",
    category: "Mood Disorders",
    impact: 79,
    manageable: 58,
    vaFlag: true,
    symptoms: ["Manic episodes with euphoria/irritability", "Depressive episodes", "Decreased sleep in mania", "Racing thoughts", "Grandiosity"],
    treatments: ["Psychoeducation", "IPSRT Therapy", "CBT for Bipolar", "Family-Focused Therapy"],
    meds: ["Lithium (gold standard)", "Valproate", "Lamotrigine", "Quetiapine (Seroquel)", "Aripiprazole"],
    va: ["VA Bipolar Treatment Program", "VA Residential Rehab", "Veterans Crisis Line 988", "VA Mood Tracking Tools"]
  },
  {
    id: "tbi",
    name: "Traumatic Brain Injury",
    category: "Neurocognitive",
    impact: 88,
    manageable: 54,
    vaFlag: true,
    symptoms: ["Memory & attention deficits", "Processing speed decline", "Chronic headaches", "Emotional dysregulation", "Sensory sensitivity"],
    treatments: ["Cognitive Rehabilitation", "Occupational Therapy", "Speech-Language Therapy", "Vestibular Rehab"],
    meds: ["Amantadine", "Methylphenidate", "Modafinil (fatigue)", "Antidepressants (comorbid)", "Anticonvulsants"],
    va: ["VA TBI Program", "VA Polytrauma Rehabilitation Centers", "Defense & Veterans Brain Injury Center (DVBIC)", "VA Caregiver Support"]
  },
  {
    id: "ocd",
    name: "Obsessive-Compulsive Disorder",
    category: "OC & Related Disorders",
    impact: 65,
    manageable: 62,
    vaFlag: false,
    symptoms: ["Obsessive intrusive thoughts", "Compulsive rituals", "Contamination fears", "Checking behaviors", "Time-consuming rituals (1h+/day)"],
    treatments: ["Exposure & Response Prevention (ERP)", "CBT with ERP", "Intensive Outpatient (IOP)", "ACT"],
    meds: ["Fluvoxamine (Luvox)", "Fluoxetine (Prozac)", "Sertraline", "Clomipramine (Anafranil)", "Antipsychotic augmentation"],
    va: ["VA OCD Specialty Program", "VA CALM Anxiety Program", "VA Mental Health Intensive Case Mgmt", "VA Outpatient Clinics"]
  },
  {
    id: "substance-use",
    name: "Substance Use Disorder",
    category: "Substance-Related",
    impact: 91,
    manageable: 44,
    vaFlag: true,
    symptoms: ["Loss of control over use", "Tolerance development", "Withdrawal symptoms", "Social/occupational impairment", "Failed quit attempts"],
    treatments: ["Motivational Enhancement Therapy", "CBT for SUD", "12-Step Facilitation", "Contingency Management"],
    meds: ["Naltrexone (alcohol/opioids)", "Buprenorphine/Suboxone", "Methadone (opioids)", "Disulfiram/Acamprosate (alcohol)", "Varenicline (nicotine)"],
    va: ["VA SUD Treatment Program", "VA Residential Rehab (MHRR)", "VA Opioid Safety Initiative", "VHA Directive 1115", "VA Homeless Veterans Programs"]
  },
  {
    id: "autism",
    name: "Autism Spectrum Disorder",
    category: "Neurodevelopmental",
    impact: 72,
    manageable: 60,
    vaFlag: false,
    symptoms: ["Social communication deficits", "Restricted/repetitive behaviors", "Sensory sensitivities", "Inflexibility/rigidity", "Theory of mind challenges"],
    treatments: ["Applied Behavior Analysis (ABA)", "Social Skills Training", "Occupational Therapy", "Speech Therapy"],
    meds: ["Risperidone (irritability)", "Aripiprazole (irritability)", "SSRIs (comorbid anxiety)", "Stimulants (comorbid ADHD)", "Melatonin (sleep)"],
    va: ["VA Autism Services", "VA Caregiver Support", "VA Vocational Rehabilitation", "VA Special Populations Mental Health"]
  },
  {
    id: "cognitive-impairment",
    name: "Cognitive Impairment / Dementia",
    category: "Neurocognitive",
    impact: 85,
    manageable: 41,
    vaFlag: true,
    symptoms: ["Progressive memory loss", "Executive function decline", "Language difficulties", "Disorientation", "Personality/behavioral changes"],
    treatments: ["Cognitive Stimulation Therapy", "Cognitive Rehabilitation", "Occupational Therapy", "Caregiver Training"],
    meds: ["Donepezil (Aricept)", "Rivastigmine (Exelon)", "Galantamine (Razadyne)", "Memantine (Namenda)", "Combo Donepezil + Memantine"],
    va: ["VA Geriatric Mental Health Program", "VA Memory Care & Caregiver Support", "PCAFC Caregiver Program", "VA Community Living Centers (CLCs)"]
  },
  {
    id: "bpd",
    name: "Borderline Personality Disorder",
    category: "Personality Disorders",
    impact: 76,
    manageable: 38,
    vaFlag: false,
    symptoms: ["Intense fear of abandonment", "Unstable identity", "Emotional dysregulation", "Self-harm behaviors", "Impulsive actions"],
    treatments: ["Dialectical Behavior Therapy (DBT)", "Schema Therapy", "Mentalization-Based Therapy (MBT)", "TFP"],
    meds: ["Mood stabilizers", "SSRIs", "Low-dose antipsychotics", "Lamotrigine"],
    va: ["VA DBT Programs", "VA Mental Health Residential", "Veterans Crisis Line 988", "VA Peer Support Specialists"]
  },
  {
    id: "dissociative",
    name: "Dissociative Identity Disorder",
    category: "Dissociative Disorders",
    impact: 71,
    manageable: 46,
    vaFlag: false,
    symptoms: ["Amnesia gaps between identities", "Depersonalization/derealization", "Distinct identity states", "Flashbacks to trauma", "Auditory hallucinations (internal)"],
    treatments: ["Phase-Oriented Trauma Treatment", "EMDR (with adaptations)", "CBT", "Stabilization-first approach"],
    meds: ["SSRIs (comorbid symptoms)", "Prazosin (nightmares)", "Low-dose antipsychotics (when needed)"],
    va: ["VA Trauma-Specialized Programs", "VA Residential PTSD Treatment", "Veterans Crisis Line 988", "VA Mental Health Integration"]
  }
];

const CATEGORIES = ["All", "Trauma & Stressor-Related", "Mood Disorders", "Neurodevelopmental", "Anxiety Disorders", "Neurocognitive", "OC & Related Disorders", "Substance-Related", "Personality Disorders", "Dissociative Disorders"];
const ITEMS_PER_PAGE = 6;

function ImpactBar({ value, color }: { value: number; color: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
        <div className={`h-full rounded-full transition-all duration-700 ${color}`} style={{ width: `${value}%` }} />
      </div>
      <span className="text-xs font-mono w-8 text-right">{value}%</span>
    </div>
  );
}

function DataPanel({ title, items, accentColor }: { title: string; items: string[]; accentColor: string }) {
  const textColor = accentColor.includes("blue") ? "text-blue-400" :
    accentColor.includes("emerald") ? "text-emerald-400" :
    accentColor.includes("amber") ? "text-amber-400" : "text-cyan-400";
  const dotColor = accentColor.includes("blue") ? "text-blue-500" :
    accentColor.includes("emerald") ? "text-emerald-500" :
    accentColor.includes("amber") ? "text-amber-500" : "text-cyan-500";

  return (
    <div className={`bg-[#020b1a] border ${accentColor} rounded p-3 h-full`}>
      <div className={`text-xs font-mono tracking-widest mb-3 uppercase ${textColor}`}>&gt; {title}</div>
      <div className="space-y-1.5">
        {items.map((item, i) => (
          <div key={i} className="flex items-start gap-2 text-xs text-zinc-300">
            <span className={`mt-0.5 shrink-0 ${dotColor}`}>▸</span>
            <span className="leading-relaxed">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function DisorderEngine() {
  const navigate = useNavigate();
  const [active, setActive] = useState<string | null>(null);
  const [category, setCategory] = useState("All");
  const [page, setPage] = useState(1);

  const filtered = category === "All" ? DISORDERS : DISORDERS.filter((d) => d.category === category);
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const handleCategoryChange = (cat: string) => {
    setCategory(cat);
    setPage(1);
    setActive(null);
  };

  return (
    <div className="min-h-screen bg-[#020b18] text-white">
      <div className="border-b border-blue-900/40 bg-[#020b18]/90 sticky top-0 z-20 px-6 py-4">
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
              <span className="text-xs font-mono tracking-widest text-blue-400 uppercase">Clinical Intelligence Engine</span>
              <span className="text-xs text-zinc-600 font-mono">v2.0</span>
            </div>
            <h1 className="text-2xl font-bold mt-1 tracking-tight">Disorder Command Interface</h1>
          </div>
          <button
            onClick={() => navigate("/core-dashboard")}
            className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors border border-white/10 px-3 py-1.5 rounded font-mono"
          >
            ← CORE DASHBOARD
          </button>
        </div>
        <div className="flex gap-2 flex-wrap">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`text-xs px-3 py-1 rounded font-mono transition-all ${
                category === cat
                  ? "bg-blue-600 text-white border border-blue-500"
                  : "bg-white/5 text-zinc-400 border border-white/10 hover:border-blue-500/40 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="px-6 py-3 bg-[#030d1e] border-b border-blue-900/30">
        <div className="flex items-center gap-6 text-xs font-mono text-zinc-500">
          <span>ACTIVE_RECORDS: <span className="text-blue-400">{filtered.length}</span></span>
          <span>PAGE: <span className="text-blue-400">{page}/{totalPages}</span></span>
          <span>FILTER: <span className="text-blue-400">{category.toUpperCase()}</span></span>
          <span className="ml-auto text-zinc-700">SMI_RATE: <span className="text-red-500/70">5.6%</span></span>
        </div>
      </div>

      <div className="px-6 py-6 space-y-2">
        {paginated.map((d) => {
          const isActive = active === d.id;
          const impactColor = d.impact >= 80 ? "text-red-400" : d.impact >= 65 ? "text-amber-400" : "text-emerald-400";
          const managColor = d.manageable >= 70 ? "text-emerald-400" : d.manageable >= 55 ? "text-yellow-400" : "text-red-400";
          const impactBarColor = d.impact >= 80 ? "bg-red-500" : d.impact >= 65 ? "bg-amber-500" : "bg-emerald-500";
          const managBarColor = d.manageable >= 70 ? "bg-emerald-500" : d.manageable >= 55 ? "bg-yellow-500" : "bg-red-500";

          return (
            <div
              key={d.id}
              className={`border rounded overflow-hidden transition-all duration-300 ${
                isActive ? "border-blue-500/50 shadow-[0_0_20px_rgba(59,130,246,0.08)]" : "border-blue-900/40 hover:border-blue-700/50"
              } bg-[#030d1e]`}
            >
              <button
                onClick={() => setActive(isActive ? null : d.id)}
                className={`w-full flex items-center justify-between px-5 py-4 text-left transition-colors ${
                  isActive ? "bg-[#061528]" : "hover:bg-[#061020]"
                }`}
              >
                <div className="flex items-center gap-5 flex-1 min-w-0">
                  <div className={`font-mono text-xs shrink-0 w-6 h-6 rounded flex items-center justify-center border ${
                    isActive ? "border-blue-500/60 text-blue-400 bg-blue-500/10" : "border-blue-900/60 text-blue-600"
                  }`}>
                    {isActive ? "−" : "+"}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-3">
                      <span className={`font-semibold tracking-wide text-sm ${isActive ? "text-white" : "text-zinc-200"}`}>{d.name}</span>
                      {d.vaFlag && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-mono shrink-0">
                          VA PRIORITY
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-zinc-600 font-mono mt-0.5">{d.category.toUpperCase()}</div>
                  </div>
                </div>
                <div className="flex items-center gap-8 shrink-0 ml-4">
                  <div className="hidden md:block w-28">
                    <div className="text-[10px] text-zinc-600 font-mono mb-1">IMPACT</div>
                    <ImpactBar value={d.impact} color={impactBarColor} />
                  </div>
                  <div className="hidden md:block w-28">
                    <div className="text-[10px] text-zinc-600 font-mono mb-1">MANAGEABLE</div>
                    <ImpactBar value={d.manageable} color={managBarColor} />
                  </div>
                  <div className="flex gap-4 text-xs font-mono">
                    <span className={impactColor}>{d.impact}%</span>
                    <span className={managColor}>{d.manageable}%</span>
                  </div>
                </div>
              </button>

              {isActive && (
                <div className="border-t border-blue-900/40 bg-[#020b18]">
                  <div className="h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
                  <div className="p-5">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
                      <div className="bg-[#030d1e] border border-red-500/20 rounded p-3">
                        <div className="text-[10px] font-mono text-zinc-600 mb-1 tracking-widest">SYSTEM IMPACT</div>
                        <div className={`text-2xl font-bold font-mono ${impactColor}`}>{d.impact}<span className="text-sm">%</span></div>
                        <div className="text-[10px] text-zinc-600 mt-1">population burden</div>
                      </div>
                      <div className="bg-[#030d1e] border border-emerald-500/20 rounded p-3">
                        <div className="text-[10px] font-mono text-zinc-600 mb-1 tracking-widest">MANAGEABILITY</div>
                        <div className={`text-2xl font-bold font-mono ${managColor}`}>{d.manageable}<span className="text-sm">%</span></div>
                        <div className="text-[10px] text-zinc-600 mt-1">treatment response</div>
                      </div>
                      <div className="bg-[#030d1e] border border-blue-500/20 rounded p-3">
                        <div className="text-[10px] font-mono text-zinc-600 mb-1 tracking-widest">CATEGORY</div>
                        <div className="text-xs font-mono text-blue-400 leading-relaxed mt-1">{d.category}</div>
                      </div>
                      <div className="bg-[#030d1e] border border-amber-500/20 rounded p-3">
                        <div className="text-[10px] font-mono text-zinc-600 mb-1 tracking-widest">VA STATUS</div>
                        <div className={`text-xs font-mono mt-1 ${d.vaFlag ? "text-amber-400" : "text-zinc-500"}`}>
                          {d.vaFlag ? "PRIORITY CLASSIFICATION" : "STANDARD"}
                        </div>
                        <div className="text-[10px] text-zinc-600 mt-1">{d.vaFlag ? "VHA protocol active" : "general pathway"}</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3 mb-4">
                      <DataPanel title="Symptom Profile" items={d.symptoms} accentColor="border-blue-900/60" />
                      <DataPanel title="Treatment Protocols" items={d.treatments} accentColor="border-emerald-900/60" />
                      <DataPanel title="Pharmacology" items={d.meds} accentColor="border-amber-900/60" />
                      <DataPanel title="VA Resources" items={d.va} accentColor="border-cyan-900/60" />
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-blue-900/30">
                      <div className="text-[10px] font-mono text-zinc-700 tracking-widest">
                        ID: {d.id.toUpperCase()} — ENGINE: ACTIVE
                      </div>
                      <button
                        onClick={() => navigate(`/disorder/${d.id}`)}
                        className="flex items-center gap-2 px-4 py-2 border border-blue-500/40 text-blue-400 hover:bg-blue-500/10 hover:border-blue-400 text-xs font-mono transition-all rounded"
                      >
                        OPEN FULL PROFILE →
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {totalPages > 1 && (
        <div className="px-6 pb-8">
          <div className="flex items-center justify-between bg-[#030d1e] border border-blue-900/40 rounded px-5 py-4">
            <button
              onClick={() => { setPage((p) => Math.max(1, p - 1)); setActive(null); }}
              disabled={page === 1}
              className="px-4 py-2 border border-blue-900/60 text-blue-500 hover:border-blue-500 hover:text-blue-300 disabled:opacity-20 disabled:cursor-not-allowed text-xs font-mono transition-all rounded"
            >
              &laquo; PREV
            </button>
            <div className="flex items-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => { setPage(p); setActive(null); }}
                  className={`w-8 h-8 rounded text-xs font-mono transition-all ${
                    p === page
                      ? "bg-blue-600 text-white border border-blue-500"
                      : "border border-blue-900/60 text-zinc-500 hover:border-blue-500/60 hover:text-white"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
            <button
              onClick={() => { setPage((p) => Math.min(totalPages, p + 1)); setActive(null); }}
              disabled={page === totalPages}
              className="px-4 py-2 border border-blue-900/60 text-blue-500 hover:border-blue-500 hover:text-blue-300 disabled:opacity-20 disabled:cursor-not-allowed text-xs font-mono transition-all rounded"
            >
              NEXT &raquo;
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
