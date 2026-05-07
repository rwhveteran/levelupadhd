import MasterHero from "../../public/components/MasterHero";

const weekData = [
  { day: "Mon", score: 44, sessions: 3 },
  { day: "Tue", score: 61, sessions: 5 },
  { day: "Wed", score: 38, sessions: 2 },
  { day: "Thu", score: 72, sessions: 6 },
  { day: "Fri", score: 55, sessions: 4 },
  { day: "Sat", score: 29, sessions: 1 },
  { day: "Sun", score: 66, sessions: 5 },
];

const categoryMetrics = [
  { name: "Task Initiation", avg: 28, trend: "up", change: "+4" },
  { name: "Sustained Attention", avg: 35, trend: "up", change: "+7" },
  { name: "Task Completion", avg: 31, trend: "stable", change: "+1" },
  { name: "Working Memory", avg: 44, trend: "up", change: "+6" },
  { name: "Time Perception", avg: 22, trend: "down", change: "-2" },
  { name: "Emotional Regulation", avg: 39, trend: "up", change: "+9" },
  { name: "Organization", avg: 33, trend: "stable", change: "0" },
  { name: "Hyperactivity", avg: 51, trend: "up", change: "+3" },
  { name: "Sleep & Energy", avg: 36, trend: "down", change: "-3" },
];

const milestones = [
  { date: "Week 1", event: "Baseline established: overall score 28", type: "baseline" },
  { date: "Week 4", event: "Capture system deployed — idea flood reduced by 40%", type: "win" },
  { date: "Week 8", event: "First 70+ day recorded — sustained attention session", type: "win" },
  { date: "Week 12", event: "RSD event frequency dropped from 34% to 22%", type: "win" },
  { date: "Week 16", event: "Time blindness interventions showing consistent results", type: "win" },
  { date: "Week 20", event: "Project completion rate reached 67% — up from 58%", type: "win" },
  { date: "Week 24", event: "Score averaged 52 over 30-day period — first time above 50", type: "milestone" },
];

function ScoreBar({ score }: { score: number }) {
  const color = score >= 70 ? "bg-green-500" : score >= 50 ? "bg-yellow-500" : score >= 35 ? "bg-orange-500" : "bg-red-500";
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-4 bg-[#1a3a5c] rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${score}%` }} />
      </div>
      <span className="text-sm font-bold w-8 text-right text-gray-300">{score}</span>
    </div>
  );
}

export default function EngineMetricsDashboard() {
  const maxScore = Math.max(...weekData.map((d) => d.score));

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <MasterHero
        titleLines={["Engine Dashboard:", "Visualize Performance,", "Monitor System Stability"]}
        subtitle="Aggregated behavioral scoring data from 500+ sessions over 2+ years. Each score reflects real observed performance across all 9 behavioral domains."
      />

      <div className="grid grid-cols-4 gap-4 mb-10">
        {[
          { label: "Current Score", value: "52", sub: "30-day avg", color: "text-yellow-400" },
          { label: "Peak Score", value: "79", sub: "single-day best", color: "text-green-400" },
          { label: "Lowest Score", value: "18", sub: "crisis day", color: "text-red-400" },
          { label: "Improvement", value: "+24pts", sub: "vs baseline", color: "text-blue-400" },
        ].map((s) => (
          <div key={s.label} className="bg-[#0f1f35] border border-[#1a3a5c] rounded-xl p-5 text-center">
            <div className={`text-3xl font-bold mb-1 ${s.color}`}>{s.value}</div>
            <div className="text-sm font-medium text-gray-300">{s.label}</div>
            <div className="text-xs text-gray-500 mt-0.5">{s.sub}</div>
          </div>
        ))}
      </div>

      <div className="bg-[#0a1628] border border-[#1a3a5c] rounded-xl p-6 mb-8">
        <h2 className="text-base font-semibold mb-4">7-Day Score Trend</h2>
        <div className="flex items-end gap-3 h-32">
          {weekData.map((d) => (
            <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
              <span className="text-xs text-gray-500">{d.score}</span>
              <div
                className="w-full rounded-t-sm"
                style={{
                  height: `${(d.score / maxScore) * 96}px`,
                  background: d.score >= 60 ? "#22c55e" : d.score >= 45 ? "#eab308" : "#f97316",
                }}
              />
              <span className="text-xs text-gray-500">{d.day}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-[#0a1628] border border-[#1a3a5c] rounded-xl p-6 mb-8">
        <h2 className="text-base font-semibold mb-5">Domain Averages (500+ Sessions)</h2>
        <div className="space-y-3">
          {categoryMetrics.map((m) => (
            <div key={m.name}>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-300">{m.name}</span>
                <span className={m.trend === "up" ? "text-green-400" : m.trend === "down" ? "text-red-400" : "text-gray-500"}>
                  {m.change}
                </span>
              </div>
              <ScoreBar score={m.avg} />
            </div>
          ))}
        </div>
      </div>

      <div className="bg-[#0a1628] border border-[#1a3a5c] rounded-xl p-6">
        <h2 className="text-base font-semibold mb-5">Key Milestones</h2>
        <div className="relative border-l border-[#1a3a5c] pl-6 space-y-5">
          {milestones.map((m, i) => (
            <div key={i} className="relative">
              <div className={`absolute -left-[29px] w-3 h-3 rounded-full border-2 ${
                m.type === "milestone" ? "bg-blue-500 border-blue-400" : m.type === "win" ? "bg-green-500 border-green-400" : "bg-gray-500 border-gray-400"
              }`} />
              <div className="text-xs text-gray-500 mb-0.5">{m.date}</div>
              <div className="text-sm text-gray-300">{m.event}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
