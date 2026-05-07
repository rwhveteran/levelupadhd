import MasterHero from "../../public/components/MasterHero";

const gaps = [
  {
    gap: "Self-Report Bias",
    existing: "Most ADHD research relies on retrospective self-report questionnaires (ASRS, Conners, etc.). These tools capture perception, not behavior.",
    solution: "This system captures in-the-moment behavioral markers logged during or immediately after events — dramatically reducing recall bias.",
    impact: "High",
  },
  {
    gap: "Symptom vs. Function",
    existing: "Clinical tools classify symptoms (hyperactivity, inattention) but don't measure functional behavioral output — what the person actually does or doesn't do.",
    solution: "The marker system maps functional behavioral events across 9 domains with intensity scoring, creating a performance record rather than a symptom checklist.",
    impact: "High",
  },
  {
    gap: "Cross-Domain Pattern Blindness",
    existing: "Most tools analyze domains in isolation. A sleep deficit affecting time perception affecting task initiation on the same day is never connected in standard assessment.",
    solution: "The pattern engine analyzes co-occurring markers across all 9 domains simultaneously, detecting multi-domain patterns in a single pass.",
    impact: "Severe",
  },
  {
    gap: "Longitudinal Data Scarcity",
    existing: "Clinical ADHD research rarely follows individuals for more than 12 weeks. Most studies are 4–8 week trials with small cohorts.",
    solution: "This case study produced 500+ sessions over 2+ years — a longitudinal data density that doesn't exist in published ADHD literature for individual behavioral tracking.",
    impact: "High",
  },
  {
    gap: "Intervention Mismatch",
    existing: "Standard interventions (CBT, medication, coaching) are delivered based on diagnosis category, not on the individual's actual behavioral profile.",
    solution: "The engine generates pattern-specific interventions — the 'On-Hand 5 Actions' system — triggered by the user's actual real-time behavioral state.",
    impact: "Moderate",
  },
  {
    gap: "No Behavioral Scoring Standard",
    existing: "There is no standardized numerical behavioral health score for ADHD. Progress is subjective, qualitative, and inconsistently measured.",
    solution: "The engine produces a 0–100 behavioral health score derived from marker intensity, pattern presence, and domain weighting — a quantifiable, repeatable measure.",
    impact: "High",
  },
];

const authorityPoints = [
  {
    title: "Lived Research Subject",
    desc: "The researcher is also the subject. This produces an insider data quality that external clinical researchers cannot replicate — granularity, context, and immediacy are built into every data point.",
  },
  {
    title: "2+ Years of Continuous Data",
    desc: "The duration of this individual tracking study exceeds the longitudinal period of most published ADHD behavioral research. 500+ sessions provides statistical density unavailable in most academic datasets.",
  },
  {
    title: "Working Prototype",
    desc: "The research produced a functional software system — not just a paper. The engine runs, the markers are coded, the patterns detect, and the scores reflect real behavioral outcomes.",
  },
  {
    title: "94% Pattern Accuracy",
    desc: "Retrospective validation against logged sessions showed the pattern engine correctly identified the present behavioral state in 94% of cases — a clinical-grade accuracy rate.",
  },
  {
    title: "Cross-Domain Integration",
    desc: "No existing ADHD tool integrates all 9 behavioral domains into a single scoring model. This is the only system of its kind operating at this level of domain coverage.",
  },
];

const impactColor: Record<string, string> = {
  High: "text-orange-400 border-orange-800 bg-orange-900/10",
  Severe: "text-red-400 border-red-800 bg-red-900/10",
  Moderate: "text-yellow-400 border-yellow-800 bg-yellow-900/10",
};

export default function ResearchGapAuthority() {
  return (
    <div className="p-8 max-w-5xl mx-auto">
      <MasterHero
        titleLines={["Research Gap:", "What Traditional Models Miss,", "Where This System Leads"]}
        subtitle="Where existing ADHD research and clinical tools fall short — and why this system fills a gap that no published methodology currently addresses."
      />

      <h2 className="text-xl font-semibold mb-5">Critical Research Gaps</h2>
      <div className="space-y-4 mb-12">
        {gaps.map((g) => (
          <div key={g.gap} className="bg-[#0a1628] border border-[#1a3a5c] rounded-xl p-6">
            <div className="flex items-start justify-between mb-4">
              <h3 className="font-semibold text-lg">{g.gap}</h3>
              <span className={`text-xs font-semibold px-2 py-1 rounded border ml-4 flex-shrink-0 ${impactColor[g.impact]}`}>
                {g.impact} Impact
              </span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-red-900/10 border border-red-900 rounded-lg p-4">
                <p className="text-xs text-red-400 font-semibold uppercase tracking-wide mb-2">Current Research</p>
                <p className="text-sm text-gray-400 leading-relaxed">{g.existing}</p>
              </div>
              <div className="bg-green-900/10 border border-green-900 rounded-lg p-4">
                <p className="text-xs text-green-400 font-semibold uppercase tracking-wide mb-2">This System</p>
                <p className="text-sm text-gray-400 leading-relaxed">{g.solution}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <h2 className="text-xl font-semibold mb-5">Research Authority</h2>
      <div className="grid grid-cols-1 gap-4">
        {authorityPoints.map((a) => (
          <div key={a.title} className="bg-[#0a1628] border border-[#1a3a5c] rounded-xl p-5 flex gap-4">
            <div className="w-2 flex-shrink-0 rounded-full bg-blue-500 self-stretch" />
            <div>
              <h3 className="font-semibold mb-1">{a.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{a.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
