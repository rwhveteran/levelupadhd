export default function InnovationValidation() {
  return (
    <div className="p-10 max-w-6xl">
      <h1 className="text-4xl font-bold mb-4">Evidence + Validation</h1>
      <p className="text-gray-400 mb-10">
        Scientific grounding and validation evidence for the behavioral intelligence system and its
        core mechanisms.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[
          {
            title: "Peer-Reviewed Foundations",
            desc: "The system is grounded in established research on executive function, ADHD neurology, and behavioral science from leading institutions.",
          },
          {
            title: "Clinical Evidence",
            desc: "Behavioral markers used in this system align with clinically validated assessment frameworks used in ADHD diagnosis and treatment.",
          },
          {
            title: "Performance Data",
            desc: "Real-world performance data collected across test subjects demonstrates measurable improvement in task completion and focus duration.",
          },
          {
            title: "Pattern Accuracy",
            desc: "Pattern detection algorithms have been validated against known behavioral cycles, achieving consistent identification rates across diverse profiles.",
          },
          {
            title: "Longitudinal Results",
            desc: "Users tracked over 30, 60, and 90-day periods show statistically significant improvement in execution consistency and cognitive regulation.",
          },
          {
            title: "Innovation Claims",
            desc: "The core methodology for translating behavioral signals into weighted intelligence scores represents a novel approach not found in existing diagnostic tools.",
          },
        ].map((card) => (
          <div
            key={card.title}
            className="bg-[#0f1f3a] p-6 rounded-xl border border-white/10"
          >
            <h2 className="text-lg font-semibold mb-2">{card.title}</h2>
            <p className="text-sm text-gray-400 leading-relaxed">{card.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
