import { useState, useEffect } from "react";

/* =========================
   TYPEWRITER COMPONENT
========================= */
function Typewriter({ text, active }: { text: string; active: boolean }) {
  const [display, setDisplay] = useState("");

  useEffect(() => {
    if (!active) {
      setDisplay("");
      return;
    }

    let i = 0;
    const speed = 18;

    const interval = setInterval(() => {
      setDisplay(text.slice(0, i));
      i++;
      if (i > text.length) clearInterval(interval);
    }, speed);

    return () => clearInterval(interval);
  }, [active, text]);

  return <span>{display}</span>;
}

/* =========================
   DATA
========================= */
const features = [
  {
    id: 1,
    tag: "MASTER CASE RESEARCH",
    title: "29-Month Master Case Research",
    desc: "A first-of-its-kind 29-month research project capturing ADHD behavior in real-world conditions.",
    insightTitle: "FOUNDATION LAYER",
    insight:
      "This system is built on real longitudinal behavioral tracking, not assumptions—establishing the first true execution-based ADHD model.",
  },
  {
    id: 2,
    tag: "CORE ENGINE MARKS",
    title: "Master List: 1,000 Engine Marks",
    desc: "A structured library of behavioral markers defining executive function patterns.",
    insightTitle: "SIGNAL INTELLIGENCE",
    insight:
      "Transforms vague symptoms into precise behavioral signals that can be measured, tracked, and optimized.",
  },
  {
    id: 3,
    tag: "30-DAY ASSESSMENT",
    title: "30-Day ADHD Assessment + Transformation",
    desc: "A guided 30-day program combining assessment, intervention, and measurable improvement.",
    insightTitle: "TRANSFORMATION LAYER",
    insight:
      "Moves beyond diagnosis into structured behavior change with real-time feedback loops.",
  },
  {
    id: 4,
    tag: "OUTCOME VALIDATION",
    title: "Outcome Validation",
    desc: "Track measurable progress through completion rates and execution stability.",
    insightTitle: "PROOF SYSTEM",
    insight:
      "Ensures results are validated with real performance metrics—not subjective reporting.",
  },
  {
    id: 5,
    tag: "INTAKE PROTOCOLS",
    title: "Innovative Intake + Assessment",
    desc: "Replace subjective evaluation with structured behavioral data.",
    insightTitle: "DATA ENTRY LAYER",
    insight:
      "Captures structured behavioral input from the beginning, eliminating guesswork.",
  },
  {
    id: 6,
    tag: "REAL-TIME ENGINE",
    title: "Behavioral Intelligence Engine",
    desc: "Capture and analyze behavior continuously in real time.",
    insightTitle: "LIVE TRACKING",
    insight:
      "Tracks behavior as it happens, not after—this is the core intelligence engine.",
  },
  {
    id: 7,
    tag: "TREATMENT EVOLUTION",
    title: "Dynamic Treatment Model",
    desc: "Targeted interventions based on real behavioral breakdown points.",
    insightTitle: "ADAPTIVE MODEL",
    insight:
      "Treatment evolves dynamically based on actual performance—not static plans.",
  },
  {
    id: 8,
    tag: "SYSTEM EFFECT",
    title: "The System Effect",
    desc: "A self-improving model that strengthens execution and long-term outcomes.",
    insightTitle: "COMPOUND EFFECT",
    insight:
      "The system compounds improvement over time—creating long-term behavioral stability.",
  },
];

/* =========================
   MAIN COMPONENT
========================= */
export function MasterFeatureGrid() {
  const [activeId, setActiveId] = useState<number | null>(null);

  return (
    <div className="py-16 px-6 bg-[#eef7f6]">
      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">

        {features.map((item) => {
          const isActive = activeId === item.id;

          return (
            <div
              key={item.id}
              className="relative h-[340px] rounded-2xl overflow-hidden cursor-pointer"
              onMouseEnter={() => setActiveId(item.id)}
              onMouseLeave={() => setActiveId(null)}
            >

              {/* 🟡 BACK PANEL */}
              <div className="absolute inset-0 bg-[#0d4a47] text-white p-6 flex flex-col justify-between">

                <div>
                  <h4 className="font-bold text-lg mb-3 min-h-[1.75rem]">
                    <Typewriter text={item.insightTitle} active={isActive} />
                  </h4>

                  <p
                    style={{
                      opacity: isActive ? 1 : 0,
                      transform: isActive ? "translateY(0)" : "translateY(16px)",
                      transition: "opacity 0.5s ease 0.3s, transform 0.5s ease 0.3s",
                    }}
                    className="text-sm leading-relaxed"
                  >
                    {item.insight}
                  </p>
                </div>

                {/* FOOTER */}
                <div className="mt-6 bg-white/10 border border-white/20 text-white text-sm px-4 py-3 rounded-lg whitespace-nowrap font-semibold">
                  Learn More →
                </div>
              </div>

              {/* 💥 BURST EFFECT */}
              <div
                className="absolute inset-0 rounded-2xl pointer-events-none"
                style={{
                  background: "transparent",
                  opacity: isActive ? 1 : 0,
                  transform: isActive ? "scale(1.2)" : "scale(0.9)",
                  transition: "all 0.35s ease",
                }}
              />

              {/* 🔵 FRONT CARD */}
              <div
                className="absolute inset-0"
                style={{
                  transform: isActive ? "translateY(-115%) scale(1.02)" : "translateY(0%)",
                  transition: isActive
                    ? "transform 0.7s ease 0.45s"
                    : "transform 0.4s ease",
                }}
              >
                <div className="h-full flex flex-col justify-between bg-[#3d8f89] border border-[#2e6f6a] rounded-2xl p-6">

                  <div>
                    <div className="text-white font-bold text-2xl mb-2">
                      Innovation #{item.id}
                    </div>

                    <div className="text-xs text-teal-100 mb-3">
                      {item.tag}
                    </div>

                    <h3 className="text-lg font-semibold text-white mb-4">
                      {item.title}
                    </h3>

                    <div className="h-px bg-white/20 mb-4" />

                    <p className="text-sm text-teal-50 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-6 bg-white/10 border border-white/20 text-white text-sm px-4 py-3 rounded-lg whitespace-nowrap">
                    Explore the Possibilities →
                  </div>

                </div>
              </div>

            </div>
          );
        })}

      </div>
    </div>
  );
}
