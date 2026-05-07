import MasterHero from "../../public/components/MasterHero";

const phases = [
  {
    phase: "01",
    name: "Spark",
    status: "danger",
    label: "High Risk Zone",
    description:
      "A new idea generates intense dopamine. The subject feels certain this is the most important thing they've ever thought of. Action begins immediately — usually without planning. No assessment of time, resources, or priority is performed.",
    behaviors: [
      "Immediate research dive lasting 2–5 hours",
      "Other active projects are mentally paused",
      "Verbal broadcasting of the idea to others",
      "Rapid tool/app acquisition for the new project",
    ],
    fix: "Enforce 48-hour idea quarantine before any action.",
  },
  {
    phase: "02",
    name: "Build",
    status: "warning",
    label: "Moderate Risk Zone",
    description:
      "Active execution phase. Progress is made but momentum is fragile. Task difficulty spikes cause dopamine-seeking redirects. External validation becomes a primary motivator. Plans exist but are rarely followed.",
    behaviors: [
      "Progress in bursts — 4–6 hour sessions then multi-day gaps",
      "Scope expansion mid-build (feature creep)",
      "Heavy context-switching between sub-tasks",
      "Documentation and polish prioritized over core function",
    ],
    fix: "Define a Minimum Viable Outcome before any session starts.",
  },
  {
    phase: "03",
    name: "80% Wall",
    status: "danger",
    label: "Critical Failure Point",
    description:
      "The most documented failure point in this case study. At approximately 75–85% completion, the dopamine reward for completion becomes elusive while the remaining work is mostly 'unsexy' — cleanup, testing, finalization. The project stalls.",
    behaviors: [
      "Active avoidance of the project",
      "New project ideas begin to compete",
      "Rationalization that the project is 'basically done'",
      "Mental declaration of completion without actual delivery",
    ],
    fix: "Pre-define a 'Done List' of exactly 5 tasks that constitute completion.",
  },
  {
    phase: "04",
    name: "Abandon or Complete",
    status: "neutral",
    label: "Decision Point",
    description:
      "Without intervention, 42% of projects are abandoned here. With the structured completion protocol, delivery rate climbs to 67%. The difference is entirely environmental/systemic — not motivation-based.",
    behaviors: [
      "Projects enter a 'ghost' state — not deleted, not finished",
      "Return rate to abandoned projects: 12% without system",
      "Return rate with structured review: 44%",
      "Completed projects generate disproportionate confidence boost",
    ],
    fix: "Weekly project audit — each project gets a live/archive decision.",
  },
];

const statusColors: Record<string, string> = {
  danger: "border-red-700 bg-red-900/10",
  warning: "border-orange-700 bg-orange-900/10",
  neutral: "border-blue-700 bg-blue-900/10",
};

const labelColors: Record<string, string> = {
  danger: "text-red-400",
  warning: "text-orange-400",
  neutral: "text-blue-400",
};

export default function ProjectSystemModel() {
  return (
    <div className="p-8 max-w-5xl mx-auto">
      <MasterHero
        titleLines={["Execution System:", "Track Progress, Detect Drift,", "Fix Completion Failure"]}
        subtitle="How the subject initiates, executes, and terminates projects — mapped from 2+ years of observed behavior. The model identifies the exact failure points and the systems that resolve them."
      />

      <div className="grid grid-cols-3 gap-4 mb-10">
        <div className="bg-[#0f1f35] border border-[#1a3a5c] rounded-xl p-5 text-center">
          <div className="text-3xl font-bold text-red-400 mb-1">42%</div>
          <div className="text-sm text-gray-400">Projects Abandoned (pre-system)</div>
        </div>
        <div className="bg-[#0f1f35] border border-[#1a3a5c] rounded-xl p-5 text-center">
          <div className="text-3xl font-bold text-green-400 mb-1">67%</div>
          <div className="text-sm text-gray-400">Projects Completed (post-system)</div>
        </div>
        <div className="bg-[#0f1f35] border border-[#1a3a5c] rounded-xl p-5 text-center">
          <div className="text-3xl font-bold text-orange-400 mb-1">80%</div>
          <div className="text-sm text-gray-400">Critical Failure Wall</div>
        </div>
      </div>

      <div className="space-y-6">
        {phases.map((p) => (
          <div key={p.phase} className={`border rounded-xl p-6 ${statusColors[p.status]}`}>
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-4">
                <span className="text-4xl font-black text-[#1a3a5c]">{p.phase}</span>
                <div>
                  <h3 className="text-xl font-bold">{p.name}</h3>
                  <span className={`text-xs font-semibold ${labelColors[p.status]}`}>{p.label}</span>
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">{p.description}</p>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide mb-2">Observed Behaviors</p>
                <ul className="space-y-1">
                  {p.behaviors.map((b, i) => (
                    <li key={i} className="text-sm text-gray-400 flex gap-2">
                      <span className="text-blue-500">—</span>{b}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-[#0c1e33] border border-[#1a3a5c] rounded-lg p-4">
                <p className="text-xs text-gray-500 uppercase tracking-wide mb-2">System Intervention</p>
                <p className="text-sm text-green-400 font-medium">{p.fix}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
