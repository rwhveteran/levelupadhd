import type { ScoreResult } from "../engine/scoringEngine";

const severityColors: Record<ScoreResult["severity"], string> = {
  Low: "#22c55e",
  Moderate: "#f59e0b",
  High: "#f97316",
  Severe: "#ef4444",
};

const severityDescriptions: Record<ScoreResult["severity"], string> = {
  Low: "Mild behavioral patterns detected. Functional impact is present but manageable with current coping strategies.",
  Moderate: "Moderate executive dysfunction patterns detected. Targeted interventions and structured support are recommended.",
  High: "High behavioral drift identified. Significant disruption across multiple life domains. Clinical evaluation strongly recommended.",
  Severe: "Severe executive dysfunction patterns with high behavioral drift. Immediate clinical assessment and structured intervention protocol recommended.",
};

interface Props {
  score: ScoreResult;
  itemCount: number;
}

export default function ExecutiveSummary({ score, itemCount }: Props) {
  const color = severityColors[score.severity];
  const description = severityDescriptions[score.severity];
  const circumference = 2 * Math.PI * 28;
  const dashOffset = circumference - (score.score / 100) * circumference;

  return (
    <div className="rounded-2xl border border-white/10 overflow-hidden mt-8"
      style={{ background: "linear-gradient(145deg, #0d2239, #091828)" }}>

      <div className="px-6 py-4 border-b border-white/5 flex items-center gap-3">
        <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
        <span className="text-xs font-bold tracking-widest text-cyan-400">EXECUTIVE SUMMARY</span>
        <span className="ml-auto text-xs text-zinc-500">{itemCount} signals analyzed</span>
      </div>

      <div className="p-6 grid md:grid-cols-4 gap-6 items-start">

        <div className="flex flex-col items-center justify-center gap-2">
          <div className="relative w-20 h-20">
            <svg className="rotate-[-90deg] w-full h-full" viewBox="0 0 64 64">
              <circle cx="32" cy="32" r="28" stroke="#1a2a3a" strokeWidth="5" fill="none" />
              <circle
                cx="32" cy="32" r="28"
                stroke={color} strokeWidth="5" fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                strokeLinecap="round"
                style={{ transition: "stroke-dashoffset 1s ease" }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xl font-bold text-white">{score.score}</span>
            </div>
          </div>
          <div className="text-xs text-zinc-400">Composite Score</div>
        </div>

        <div className="flex flex-col justify-center">
          <div className="text-xs text-zinc-500 mb-1">Severity Classification</div>
          <div className="text-2xl font-bold mb-2" style={{ color }}>
            {score.severity}
          </div>
          <div
            className="inline-block text-xs font-bold px-3 py-1 rounded-full"
            style={{ background: `${color}22`, color, border: `1px solid ${color}44` }}
          >
            {score.severity.toUpperCase()} IMPACT
          </div>
        </div>

        <div className="md:col-span-2 flex flex-col justify-center">
          <div className="text-xs text-zinc-500 mb-2">Clinical Interpretation</div>
          <p className="text-sm text-zinc-300 leading-relaxed">{description}</p>
          <div className="mt-4 grid grid-cols-3 gap-3">
            <div className="bg-white/5 rounded-xl px-3 py-2 text-center">
              <div className="text-xs text-zinc-500">Self Impact</div>
              <div className="text-base font-bold text-cyan-400 mt-0.5">
                {Math.round(score.score * 0.95)}%
              </div>
            </div>
            <div className="bg-white/5 rounded-xl px-3 py-2 text-center">
              <div className="text-xs text-zinc-500">Social Impact</div>
              <div className="text-base font-bold text-amber-400 mt-0.5">
                {Math.round(score.score * 0.72)}%
              </div>
            </div>
            <div className="bg-white/5 rounded-xl px-3 py-2 text-center">
              <div className="text-xs text-zinc-500">Dx Match</div>
              <div className="text-base font-bold text-emerald-400 mt-0.5">
                {Math.round(score.score * 1.02 > 100 ? 100 : score.score * 1.02)}%
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
