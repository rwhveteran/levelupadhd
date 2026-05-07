export default function Hypothesis() {
  return (
    <div className="p-10 max-w-6xl">
      <h1 className="text-4xl font-bold mb-4">Hypothetical Perspectives</h1>
      <p className="text-gray-400 mb-10">
        Theoretical frameworks and working hypotheses that inform the behavioral intelligence model
        and guide ongoing research directions.
      </p>

      <div className="space-y-6">
        {[
          {
            label: "H-01",
            title: "Behavioral Signal Clustering",
            body: "Hypothesis: Recurring behavioral signals, when clustered and weighted, can predict executive function breakdown events with greater accuracy than self-reported assessments alone.",
          },
          {
            label: "H-02",
            title: "Cognitive Load Threshold",
            body: "Hypothesis: Each individual has a measurable cognitive load threshold beyond which task initiation failure becomes near-certain. This threshold can be identified and managed proactively.",
          },
          {
            label: "H-03",
            title: "Pattern-Based Intervention Timing",
            body: "Hypothesis: Interventions delivered at pattern-predicted low-resistance moments will outperform randomly timed interventions by a statistically significant margin.",
          },
          {
            label: "H-04",
            title: "Environmental Signal Encoding",
            body: "Hypothesis: Environmental context (location, time, social presence) encodes into behavioral patterns and can be decoded to reduce situational ADHD symptom severity.",
          },
          {
            label: "H-05",
            title: "Execution Gap Quantification",
            body: "Hypothesis: The gap between intention and execution can be quantified through behavioral delay markers, and reducing this gap is more predictive of long-term outcome than symptom reduction.",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="bg-[#0f1f3a] p-6 rounded-xl border border-white/10 flex gap-6"
          >
            <div className="text-blue-400 font-mono text-sm font-bold mt-1 w-12 shrink-0">
              {item.label}
            </div>
            <div>
              <h2 className="text-lg font-semibold mb-2">{item.title}</h2>
              <p className="text-sm text-gray-400 leading-relaxed">{item.body}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
