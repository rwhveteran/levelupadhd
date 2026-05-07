import MasterHero from "../../public/components/MasterHero";

const domains = [
  {
    name: "Task Initiation",
    code: "INIT",
    score: 28,
    severity: "Severe",
    color: "red",
    findings: [
      "Average delay of 47 minutes before starting high-priority tasks",
      "Task avoidance spikes dramatically when tasks exceed 3 steps",
      "Initiation is highest between 10pm–2am (hyperfocus window)",
      "External accountability reduces delay by ~60%",
    ],
  },
  {
    name: "Sustained Attention",
    code: "DIST",
    score: 35,
    severity: "High",
    color: "orange",
    findings: [
      "Average uninterrupted focus window: 11 minutes without intervention",
      "Digital distraction accounts for 73% of attention breaks",
      "Hyperfocus episodes last 3–6 hours but are unpredictable",
      "Background noise at 60–70dB increases focus duration by 22%",
    ],
  },
  {
    name: "Task Completion",
    code: "EXEC",
    score: 31,
    severity: "Severe",
    color: "red",
    findings: [
      "42% of started projects are abandoned before completion",
      "Completion rate drops to 11% when external deadline is absent",
      "Dopamine crash at ~80% completion is a documented pattern",
      "Breaking tasks into micro-deliverables raises completion to 67%",
    ],
  },
  {
    name: "Working Memory",
    code: "MEM",
    score: 44,
    severity: "Moderate",
    color: "yellow",
    findings: [
      "Loses task context within 4 minutes of interruption",
      "Verbal-to-action transfer rate: 61% without notes system",
      "Memory improves significantly when linked to emotional context",
      "Structured capture system raised retention by 38%",
    ],
  },
  {
    name: "Time Perception",
    code: "TIME",
    score: 22,
    severity: "Severe",
    color: "red",
    findings: [
      "Consistent underestimation of task duration by 2–4x",
      "Time blindness events occur daily without external cues",
      "Calendar and alarms reduce time-related failures by 49%",
      "Subject reports feeling 'surprised' by time passing in 81% of sessions",
    ],
  },
  {
    name: "Emotional Regulation",
    code: "EMO",
    score: 39,
    severity: "High",
    color: "orange",
    findings: [
      "RSD (Rejection Sensitive Dysphoria) triggered in 34% of feedback events",
      "Emotional recovery time averages 2.4 hours post-trigger",
      "Anger-to-regret cycle documented in 28% of conflict logs",
      "Mindfulness intervention reduces spike duration by 31%",
    ],
  },
  {
    name: "Organization & Planning",
    code: "ORG",
    score: 33,
    severity: "High",
    color: "orange",
    findings: [
      "Workspace disorganization directly correlates with behavioral score drops",
      "Plans are created but rarely followed — 78% deviation rate",
      "External structure (apps, systems) compensates effectively",
      "Subject performs best with visual, spatial organization tools",
    ],
  },
  {
    name: "Hyperactivity & Impulsivity",
    code: "HYPER",
    score: 51,
    severity: "Moderate",
    color: "yellow",
    findings: [
      "Verbal impulsivity documented in 41% of high-stimulation interactions",
      "Impulse purchases and decisions average 3–5/week",
      "Physical restlessness peaks in afternoon (2pm–5pm window)",
      "Exercise reduces impulsivity markers by 27% on same-day logs",
    ],
  },
  {
    name: "Sleep & Energy",
    code: "ENERGY",
    score: 36,
    severity: "High",
    color: "orange",
    findings: [
      "Average sleep onset: 1.5–2 hours after intended bedtime",
      "Sleep inconsistency directly predicts next-day behavioral score",
      "Energy crashes at 3pm are present in 89% of logged days",
      "Subject's peak cognitive window is 7pm–midnight",
    ],
  },
];

const colorMap: Record<string, string> = {
  red: "text-red-400",
  orange: "text-orange-400",
  yellow: "text-yellow-400",
  green: "text-green-400",
};

const barColorMap: Record<string, string> = {
  red: "bg-red-500",
  orange: "bg-orange-500",
  yellow: "bg-yellow-500",
  green: "bg-green-500",
};

export default function BehavioralProfile() {
  return (
    <div className="p-8 max-w-5xl mx-auto">
      <MasterHero
        titleLines={["Behavioral Profile:", "Measure Cognitive Strength,", "Identify Breakdown Zones"]}
        subtitle="Complete ADHD behavioral mapping across 9 functional domains, built from 500+ tracked sessions. Each domain score reflects real observed performance — not self-report."
      />

      <div className="grid grid-cols-3 gap-4 mb-10">
        <div className="bg-[#0f1f35] border border-[#1a3a5c] rounded-xl p-5 text-center">
          <div className="text-3xl font-bold text-red-400 mb-1">35</div>
          <div className="text-sm text-gray-400">Overall Behavioral Score</div>
        </div>
        <div className="bg-[#0f1f35] border border-[#1a3a5c] rounded-xl p-5 text-center">
          <div className="text-3xl font-bold text-orange-400 mb-1">High</div>
          <div className="text-sm text-gray-400">Risk Classification</div>
        </div>
        <div className="bg-[#0f1f35] border border-[#1a3a5c] rounded-xl p-5 text-center">
          <div className="text-3xl font-bold text-blue-400 mb-1">9/9</div>
          <div className="text-sm text-gray-400">Domains Impacted</div>
        </div>
      </div>

      <div className="space-y-6">
        {domains.map((domain) => (
          <div key={domain.code} className="bg-[#0a1628] border border-[#1a3a5c] rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-xs text-gray-500 font-mono mr-2">{domain.code}</span>
                <span className="font-semibold text-lg">{domain.name}</span>
              </div>
              <span className={`text-sm font-semibold ${colorMap[domain.color]}`}>{domain.severity}</span>
            </div>
            <div className="flex items-center gap-4 mb-4">
              <div className="flex-1 h-2 bg-[#1a3a5c] rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${barColorMap[domain.color]}`}
                  style={{ width: `${domain.score}%` }}
                />
              </div>
              <span className={`text-sm font-bold w-8 text-right ${colorMap[domain.color]}`}>{domain.score}</span>
            </div>
            <ul className="space-y-1">
              {domain.findings.map((f, i) => (
                <li key={i} className="text-sm text-gray-400 flex items-start gap-2">
                  <span className="text-blue-500 mt-0.5">—</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
