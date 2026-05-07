export default function BehavioralSystemGrid() {
  const boxes = [
    {
      number: "01",
      title: "29-MONTH MASTER CASE RESEARCH",
      subtitle: "29-Month Master Case Research (Robert Hendrix)",
      description:
        "A first-of-its-kind 29 month Master Case research project documenting ADHD in real life—built to capture what traditional evaluations miss.",
    },
    {
      number: "02",
      title: "CORE ENGINE MARKS",
      subtitle: "Master List: 1,000 Core Engine Marks (Integers)",
      description:
        "A structured library of 1,000 behavioral 'engine marks' (integers) that map executive-function patterns with precision—creating a consistent measurement language.",
    },
    {
      number: "03",
      title: "30-DAY ASSESSMENT + TRANSFORMATION",
      subtitle:
        "30-Day Multi-Disciplinary ADHD Assessment + Transformation",
      description:
        "A guided 30 day program that combines assessment and early improvement—supported by workbooks, handbooks, and class-ready materials.",
    },
    {
      number: "04",
      title: "OUTCOME VALIDATION",
      subtitle: "Outcome Validation (Progress You Can Measure)",
      description:
        "Move from assumed progress to measurable results. Track completion rates, quantify time lost vs. time recovered, and measure improvement over time—upgrading how ADHD progress is proven.",
    },
    {
      number: "05",
      title: "INTAKE & ASSESSMENT PROTOCOLS",
      subtitle:
        "Innovative Intake + Assessment Protocols (Objective Measurement)",
      description:
        "A next-generation intake and assessment system that shifts from subjective reporting to objective behavioral measurement—detecting patterns the human eye can't reliably see.",
    },
    {
      number: "06",
      title: "REAL-TIME INTELLIGENCE",
      subtitle:
        "Real-Time Behavioral Intelligence (Capture → Measure)",
      description:
        "Capture thoughts as they occur, measure distraction/focus/execution, and connect performance to time and context—upgrading how ADHD is understood.",
    },
    {
      number: "07",
      title: "TREATMENT EVOLUTION",
      subtitle:
        "Treatment Evolution (Targeted, Dynamic Intervention)",
      description:
        "Replace general strategies with targeted intervention. Identify breakdown points, track what actually changes behavior, and adjust supports dynamically—upgrading how ADHD is treated.",
    },
    {
      number: "08",
      title: "THE SYSTEM EFFECT",
      subtitle: "The System Effect (Self-Improving ADHD Care)",
      description:
        "As the intelligence system matures, it creates a continuous feedback loop—measure behavior, identify patterns, refine interventions, validate outcomes—resulting in a self-improving model for ADHD support and clinical alignment.",
    },
  ];

  return (
    <section className="w-full px-6 py-16 bg-[#0b1f4a]">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            THE BEHAVIORAL INTELLIGENCE SYSTEM
          </h2>
          <p className="text-blue-200 mt-3 text-lg">
            From theory to measurement. From guesswork to systems.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {boxes.map((box, index) => (
            <div
              key={index}
              className="relative bg-gradient-to-br from-blue-700/60 to-blue-900/60 backdrop-blur-lg border border-blue-500/20 rounded-2xl p-6 shadow-lg hover:scale-[1.02] transition duration-300"
            >
              {/* Number Background */}
              <span className="absolute top-4 right-4 text-5xl font-bold text-white/10">
                {box.number}
              </span>

              {/* Title */}
              <h3 className="text-sm text-blue-300 uppercase tracking-wide mb-2">
                {box.title}
              </h3>

              {/* Subtitle */}
              <h4 className="text-white font-semibold text-lg mb-3">
                {box.subtitle}
              </h4>

              {/* Description */}
              <p className="text-blue-100 text-sm leading-relaxed">
                {box.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Statement */}
        <div className="mt-16 text-center">
          <p className="text-blue-200 text-lg">
            This is not a feature set. This is a new operating model for understanding and improving ADHD.
          </p>
        </div>

      </div>
    </section>
  );
}
