import MasterHero from "../../public/components/MasterHero";

const patterns = [
  {
    name: "Ideation Flood",
    frequency: "Daily",
    impact: "High",
    description:
      "Subject generates 15–30 new ideas per day across unrelated domains. Ideas feel urgent in the moment but rarely survive 48 hours without a capture system. This pattern directly competes with task execution and is a primary driver of project abandonment.",
    markers: ["INIT-003", "EXEC-007", "MEM-004"],
    triggers: ["Low stimulation", "Waking up", "Shower / transit"],
  },
  {
    name: "Rumination Loop",
    frequency: "3–5x/week",
    impact: "High",
    description:
      "Repetitive cognitive cycling over past events, perceived failures, or social interactions. Episodes last 40–90 minutes and are strongly correlated with next-day behavioral score drops. RSD events are the most common trigger.",
    markers: ["EMO-002", "EMO-009", "TIME-008"],
    triggers: ["Negative feedback", "Social conflict", "Perceived rejection"],
  },
  {
    name: "Hyper-Analysis Paralysis",
    frequency: "Weekly",
    impact: "Severe",
    description:
      "Before starting tasks of perceived importance, the subject enters extended research and planning phases that substitute for execution. This pattern can last days and often terminates without the original task being started.",
    markers: ["INIT-011", "ORG-005", "EXEC-002"],
    triggers: ["High-stakes tasks", "Ambiguity", "Lack of clear first step"],
  },
  {
    name: "Context Collapse",
    frequency: "Daily",
    impact: "Moderate",
    description:
      "Working memory fails to retain task context after interruption. Subject loses the mental thread of a task within 4 minutes of being pulled away. Re-entry cost averages 18 minutes per interrupted session.",
    markers: ["MEM-001", "MEM-007", "DIST-003"],
    triggers: ["Notifications", "Conversations", "Environmental changes"],
  },
  {
    name: "Catastrophic Projection",
    frequency: "2–3x/week",
    impact: "Moderate",
    description:
      "Subject projects worst-case scenarios onto ambiguous future events. This pattern creates anticipatory anxiety that often prevents action. Behavioral scores drop 12–18 points during active catastrophic projection cycles.",
    markers: ["EMO-004", "EMO-012", "INIT-008"],
    triggers: ["Uncertainty", "Financial stress", "Relationship friction"],
  },
  {
    name: "Dopamine-Seeking Redirect",
    frequency: "Daily",
    impact: "High",
    description:
      "Mid-task, the brain redirects toward higher-stimulation activities (social media, new projects, entertainment) as a dopamine substitute when the current task crosses a difficulty threshold. Most common at the 12–20 minute mark of work sessions.",
    markers: ["DIST-001", "HYPER-003", "EXEC-005"],
    triggers: ["Task difficulty spike", "Boredom onset", "Fatigue"],
  },
];

const impactColor: Record<string, string> = {
  High: "text-orange-400 bg-orange-900/20 border-orange-800",
  Severe: "text-red-400 bg-red-900/20 border-red-800",
  Moderate: "text-yellow-400 bg-yellow-900/20 border-yellow-800",
};

export default function ThoughtPatternAnalysis() {
  return (
    <div className="p-8 max-w-5xl mx-auto">
      <MasterHero
        titleLines={["Thought Patterns:", "Track Cognitive Load,", "Expose Hidden Disruption"]}
        subtitle="Recurring cognitive structures identified across 500+ sessions. These are not isolated incidents — they are repeatable, predictable loops that drive behavioral outcomes."
      />

      <div className="grid grid-cols-3 gap-4 mb-10">
        <div className="bg-[#0f1f35] border border-[#1a3a5c] rounded-xl p-5 text-center">
          <div className="text-3xl font-bold text-blue-400 mb-1">6</div>
          <div className="text-sm text-gray-400">Core Thought Patterns</div>
        </div>
        <div className="bg-[#0f1f35] border border-[#1a3a5c] rounded-xl p-5 text-center">
          <div className="text-3xl font-bold text-orange-400 mb-1">Daily</div>
          <div className="text-sm text-gray-400">Average Pattern Frequency</div>
        </div>
        <div className="bg-[#0f1f35] border border-[#1a3a5c] rounded-xl p-5 text-center">
          <div className="text-3xl font-bold text-red-400 mb-1">-22pts</div>
          <div className="text-sm text-gray-400">Avg. Score Impact Per Pattern</div>
        </div>
      </div>

      <div className="space-y-6">
        {patterns.map((p) => (
          <div key={p.name} className="bg-[#0a1628] border border-[#1a3a5c] rounded-xl p-6">
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <div className="flex items-center gap-2 ml-4 flex-shrink-0">
                <span className="text-xs text-gray-500 bg-[#1a3a5c] px-2 py-1 rounded">{p.frequency}</span>
                <span className={`text-xs font-semibold px-2 py-1 rounded border ${impactColor[p.impact]}`}>
                  {p.impact} Impact
                </span>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">{p.description}</p>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide mb-2">Linked Markers</p>
                <div className="flex flex-wrap gap-2">
                  {p.markers.map((m) => (
                    <span key={m} className="text-xs font-mono bg-blue-900/30 text-blue-400 border border-blue-800 px-2 py-0.5 rounded">
                      {m}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide mb-2">Primary Triggers</p>
                <div className="flex flex-wrap gap-2">
                  {p.triggers.map((t) => (
                    <span key={t} className="text-xs bg-[#1a3a5c] text-gray-300 px-2 py-0.5 rounded">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
