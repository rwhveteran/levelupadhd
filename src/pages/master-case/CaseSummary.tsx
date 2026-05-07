import MasterHero from "../../public/components/MasterHero";

const findings = [
  {
    number: "01",
    title: "ADHD Behavioral Patterns Are Consistent and Predictable",
    body: "Across 500+ sessions and 2+ years, the same behavioral patterns emerged repeatedly under the same conditions. This consistency — often assumed to be absent in ADHD — is the foundation of the engine. Predictability enables intervention.",
  },
  {
    number: "02",
    title: "Willpower Is Not the Variable",
    body: "The subject's behavioral scores were not correlated with effort or intention. Failures occurred despite strong motivation. The determining variable in every case was environmental structure — the presence or absence of external systems.",
  },
  {
    number: "03",
    title: "The 80% Wall Is a Biological, Not Motivational, Phenomenon",
    body: "Task abandonment at the completion threshold is dopaminergic in nature. The reward system stops firing before the task is done. Addressing this requires pre-defining completion criteria before the dopamine cycle begins — not motivation coaching during it.",
  },
  {
    number: "04",
    title: "Sleep Is the Single Highest-Leverage Variable",
    body: "No other variable — including medication, exercise, or mindfulness — produced as large or consistent a behavioral score impact as sleep quality and timing. A 90-minute improvement in sleep onset predictably raised the next-day score by 11–18 points.",
  },
  {
    number: "05",
    title: "Emotional Events Create 48-Hour Behavioral Debt",
    body: "RSD events and emotional flooding produced measurable score depressions lasting 1–3 days after the triggering incident. Emotional regulation is therefore a leading indicator, not just a domain score — it predicts future performance.",
  },
  {
    number: "06",
    title: "External Systems Outperform Internal Will by 3:1",
    body: "Structured external interventions (capture systems, completion checklists, accountability triggers, time-boxing) produced 3x the behavioral improvement of internal regulation attempts. This is the core design principle of the platform.",
  },
];

const transformationMetrics = [
  { label: "Overall Behavioral Score", before: "28", after: "52", unit: "/100" },
  { label: "Project Completion Rate", before: "42%", after: "67%", unit: "" },
  { label: "Task Initiation Delay", before: "47 min", after: "18 min", unit: "" },
  { label: "RSD Event Frequency", before: "34%", after: "19%", unit: " of feedback" },
  { label: "Ideation Capture Rate", before: "21%", after: "78%", unit: "" },
  { label: "30-Day Streak Days", before: "0", after: "14", unit: " days" },
];

export default function CaseSummary() {
  return (
    <div className="p-8 max-w-5xl mx-auto">
      <MasterHero
        titleLines={["Case Summary:", "Key Findings,", "Documented Transformation"]}
        subtitle="What 2+ years of behavioral tracking, pattern analysis, and system-building produced. Six core findings that challenge conventional ADHD treatment assumptions."
      />

      <div className="bg-[#0a1628] border border-blue-800 rounded-xl p-6 mb-10">
        <h2 className="text-sm font-semibold text-blue-400 uppercase tracking-wide mb-3">Executive Summary</h2>
        <p className="text-sm text-gray-300 leading-relaxed">
          Robert Hendrix, diagnosed with ADHD-Combined Type, underwent 2+ years of intensive behavioral
          self-tracking and system-building. The research produced a validated behavioral scoring engine,
          a library of 135 clinical markers, and a pattern detection algorithm with 94% accuracy.
          The subject's overall behavioral score improved from 28 to 52 during the study period — a 24-point
          gain driven entirely by environmental system design, not medication changes.
        </p>
      </div>

      <h2 className="text-xl font-semibold mb-5">Key Findings</h2>
      <div className="space-y-4 mb-10">
        {findings.map((f) => (
          <div key={f.number} className="bg-[#0a1628] border border-[#1a3a5c] rounded-xl p-6">
            <div className="flex items-start gap-4">
              <span className="text-4xl font-black text-[#1a3a5c] leading-none">{f.number}</span>
              <div>
                <h3 className="font-semibold text-base mb-2">{f.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{f.body}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <h2 className="text-xl font-semibold mb-5">Transformation Metrics</h2>
      <div className="bg-[#0a1628] border border-[#1a3a5c] rounded-xl overflow-hidden">
        <div className="grid grid-cols-3 text-xs text-gray-500 uppercase tracking-wide px-6 py-3 border-b border-[#1a3a5c]">
          <span>Metric</span><span className="text-center">Before</span><span className="text-center">After</span>
        </div>
        {transformationMetrics.map((m, i) => (
          <div key={i} className="grid grid-cols-3 px-6 py-4 border-b border-[#1a3a5c] last:border-0 items-center">
            <span className="text-sm text-gray-300">{m.label}</span>
            <span className="text-sm text-red-400 text-center font-mono">{m.before}{m.unit}</span>
            <span className="text-sm text-green-400 text-center font-mono font-bold">{m.after}{m.unit}</span>
          </div>
        ))}
      </div>

      <div className="mt-10 bg-[#0a1628] border border-green-800 rounded-xl p-6">
        <h2 className="text-sm font-semibold text-green-400 uppercase tracking-wide mb-3">Conclusion</h2>
        <p className="text-sm text-gray-300 leading-relaxed">
          The data demonstrates that ADHD behavioral outcomes are not fixed. With the right tracking infrastructure,
          pattern identification, and environmental intervention design, measurable and sustained improvement is
          achievable. The case study is the proof-of-concept for a platform that replicates this process at scale —
          making behavioral intelligence accessible to anyone with ADHD.
        </p>
      </div>
    </div>
  );
}
