import MasterHero from "../public/components/MasterHero";

interface EngineIntroProps {
  title: string;
  purpose: string;
  instructions: string[];
}

function EngineIntro({ title, purpose, instructions }: EngineIntroProps) {
  return (
    <div className="bg-[#0d1f35] border border-[#1a3a5c] rounded-2xl p-5 mb-5">
      <h2 className="text-lg font-bold text-white mb-2">{title}</h2>
      <p className="text-sm text-slate-300 mb-3">{purpose}</p>
      <div className="text-xs text-slate-400 border-t border-[#1a3a5c] pt-3">
        <strong className="text-slate-200">How to read this:</strong>
        <ul className="list-disc ml-5 mt-1 space-y-1">
          {instructions.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

interface TableRow {
  label: string;
  value: string;
  weight: number;
}

function WeightTable({ rows }: { rows: TableRow[] }) {
  return (
    <div className="rounded-xl overflow-hidden border border-[#1a3a5c]">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-[#0a1828] text-slate-400 border-b border-[#1a3a5c]">
            <th className="text-left px-4 py-3 font-medium">Component</th>
            <th className="text-right px-4 py-3 font-medium">Weight</th>
            <th className="px-4 py-3 w-48">Distribution</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={i}
              className={`border-b border-[#1a3a5c]/50 ${i % 2 === 0 ? "bg-[#0d1f35]/40" : "bg-transparent"}`}
            >
              <td className="px-4 py-3 text-slate-200">{row.label}</td>
              <td className="px-4 py-3 text-right text-blue-400 font-semibold">{row.value}</td>
              <td className="px-4 py-3">
                <div className="w-full bg-[#0a1828] rounded-full h-2">
                  <div
                    className="bg-blue-500 h-2 rounded-full transition-all"
                    style={{ width: `${row.weight}%` }}
                  />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function RankList({ items }: { items: { rank: number; label: string; note?: string }[] }) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div
          key={item.rank}
          className="flex items-center gap-4 bg-[#0d1f35] border border-[#1a3a5c] rounded-xl px-5 py-3"
        >
          <span className="text-2xl font-black text-blue-500/40 w-8 text-center">{item.rank}</span>
          <div>
            <p className="text-white font-medium text-sm">{item.label}</p>
            {item.note && <p className="text-xs text-slate-400 mt-0.5">{item.note}</p>}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function EngineWeightSystem() {
  const inputSources: TableRow[] = [
    { label: "Integer System", value: "34%", weight: 34 },
    { label: "Thought Dataset", value: "22%", weight: 22 },
    { label: "Execution Engine", value: "18%", weight: 18 },
    { label: "Emotional Engine", value: "14%", weight: 14 },
    { label: "Override Metrics", value: "12%", weight: 12 },
  ];

  const processingSteps: TableRow[] = [
    { label: "Aggregate Events", value: "8%", weight: 8 },
    { label: "Normalize", value: "14%", weight: 14 },
    { label: "Intensity Weighting", value: "22%", weight: 22 },
    { label: "Distribution", value: "16%", weight: 16 },
    { label: "Signal Detection", value: "18%", weight: 18 },
    { label: "Failure Ranking", value: "14%", weight: 14 },
    { label: "Narrative Output", value: "8%", weight: 8 },
  ];

  const outputValues: TableRow[] = [
    { label: "Executive Summary", value: "36%", weight: 36 },
    { label: "Dashboard", value: "34%", weight: 34 },
    { label: "Report Export", value: "18%", weight: 18 },
    { label: "Case Comparison", value: "12%", weight: 12 },
  ];

  const masterStack: TableRow[] = [
    { label: "Integer System", value: "34%", weight: 34 },
    { label: "Intensity Weighting", value: "22%", weight: 22 },
    { label: "Signal Detection", value: "18%", weight: 18 },
    { label: "Execution Engine", value: "18%", weight: 18 },
    { label: "Emotional Engine", value: "14%", weight: 14 },
  ];

  const priorityRanking = [
    { rank: 1, label: "1000 Integer System", note: "Core measurement backbone — all outputs depend on this" },
    { rank: 2, label: "Intensity Weighting", note: "Determines signal strength and behavioral severity" },
    { rank: 3, label: "Signal Detection", note: "Identifies real-time behavioral patterns and anomalies" },
  ];

  return (
    <div className="min-h-screen bg-[#080f1a] text-white">
      <div className="max-w-4xl mx-auto px-6 py-10 space-y-12">

        <MasterHero
          titleLines={["Engine Weights:", "Know What Drives Outcomes,", "Prioritize What Matters Most"]}
          subtitle="A structured breakdown of how each component, data source, and processing layer contributes to overall system performance."
        />

        <div className="border-b border-[#1a3a5c] pb-8">
          <p className="text-xs font-semibold tracking-widest text-blue-400 uppercase mb-2">Core System</p>
          <h1 className="text-3xl font-black text-white mb-3">Engine Weight System</h1>
          <p className="text-slate-400 text-sm max-w-2xl">
            A structured breakdown of how each component, data source, and processing layer contributes
            to overall system performance. Use this to understand where weight, priority, and accuracy live inside the engine.
          </p>
        </div>

        <section>
          <EngineIntro
            title="Input Source Weighting"
            purpose="Shows which data sources contribute most to system outcomes and decision accuracy."
            instructions={[
              "Higher % = greater influence on final results",
              "Focus on top sources for system accuracy",
              "Lower % sources support but don't drive outcomes",
            ]}
          />
          <WeightTable rows={inputSources} />
        </section>

        <section>
          <EngineIntro
            title="Processing Step Weighting"
            purpose="Identifies which processing steps most influence system accuracy and outcomes."
            instructions={[
              "Top steps drive decisions",
              "Lower steps support processing",
              "Optimize high-weight steps first",
            ]}
          />
          <WeightTable rows={processingSteps} />
        </section>

        <section>
          <EngineIntro
            title="Output Value Distribution"
            purpose="Defines which outputs provide the most value for insight and decision-making."
            instructions={[
              "Executive + Dashboard are primary outputs",
              "Others support reporting functions",
              "Focus development effort on highest-value outputs",
            ]}
          />
          <WeightTable rows={outputValues} />
        </section>

        <section>
          <EngineIntro
            title="Master Engine Importance Stack"
            purpose="Ranks system components by impact on overall performance."
            instructions={[
              "Top layers form the system backbone",
              "Failures here break the entire system",
              "Lower layers modify and refine output",
            ]}
          />
          <WeightTable rows={masterStack} />
        </section>

        <section>
          <EngineIntro
            title="Engine Priority Ranking"
            purpose="Shows what matters most inside the system. Focus here first — these three components drive all outcomes."
            instructions={[
              "Focus on top 3 only",
              "These drive all outcomes",
              "Everything else is secondary",
            ]}
          />
          <RankList items={priorityRanking} />
        </section>

        <section>
          <EngineIntro
            title="Research Gap + Authority Layer"
            purpose="Highlights where traditional ADHD models fail and where this system adds new capability."
            instructions={[
              "Compare DSM vs real-time tracking approaches",
              "Focus on execution gaps in existing research",
              "Use for authority positioning and differentiation",
            ]}
          />
          <div className="bg-[#0d1f35] border border-[#1a3a5c] rounded-xl p-6 space-y-4">
            <p className="text-sm text-slate-300 leading-relaxed">
              Traditional ADHD models rely on static symptom reporting and lack real-time behavioral tracking.
              This system introduces continuous signal detection, execution monitoring, and measurable cognitive patterns —
              filling the gap between clinical diagnosis and day-to-day behavioral reality.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="bg-[#0a1828] rounded-lg p-4 border border-[#1a3a5c]/50">
                <p className="text-xs text-slate-500 uppercase tracking-wide mb-2">Traditional Model</p>
                <ul className="text-xs text-slate-400 space-y-1">
                  <li>Static symptom checklists</li>
                  <li>Self-reported recall bias</li>
                  <li>No execution tracking</li>
                  <li>Snapshot-only assessments</li>
                </ul>
              </div>
              <div className="bg-[#0a1828] rounded-lg p-4 border border-blue-500/20">
                <p className="text-xs text-blue-400 uppercase tracking-wide mb-2">This System</p>
                <ul className="text-xs text-slate-300 space-y-1">
                  <li>Continuous signal detection</li>
                  <li>Real-time behavioral data</li>
                  <li>Execution pattern monitoring</li>
                  <li>Longitudinal tracking</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
