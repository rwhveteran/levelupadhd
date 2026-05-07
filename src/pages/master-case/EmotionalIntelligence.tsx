import MasterHero from "../../public/components/MasterHero";

const dimensions = [
  {
    name: "Rejection Sensitive Dysphoria (RSD)",
    score: 82,
    level: "Severe",
    color: "red",
    description:
      "Extreme emotional pain triggered by perceived or real rejection, criticism, or failure to meet internal standards. RSD is present in ~99% of ADHD cases but severity varies. In this subject, RSD events produce behavioral score drops of 15–25 points.",
    observations: [
      "Triggered in 34% of all negative feedback interactions",
      "Physical reaction: chest tightness, withdrawal, shutdown",
      "Recovery window: 1.5–4 hours average",
      "Anticipatory RSD prevents action in 19% of identified situations",
    ],
  },
  {
    name: "Emotional Flooding",
    score: 71,
    level: "High",
    color: "orange",
    description:
      "Rapid intensity escalation in emotional states — both positive and negative. Emotions bypass the regulatory system and arrive at full intensity within seconds. The subject often describes feeling 'ambushed' by their own emotional reactions.",
    observations: [
      "0-to-100 anger escalation documented in 28% of conflict logs",
      "Euphoria spikes equally unregulated — new projects, ideas, connections",
      "Emotional flooding duration: 15–40 minutes per event",
      "Post-flood clarity and regret is a consistent follow-on pattern",
    ],
  },
  {
    name: "Empathy Sensitivity",
    score: 88,
    level: "Elevated",
    color: "blue",
    description:
      "Unusually high capacity to detect and absorb others' emotional states. This is a documented ADHD paradox — poor self-regulation paired with extreme other-awareness. The subject frequently over-extends emotionally in relationship contexts.",
    observations: [
      "Accurately reads micro-expressions in 91% of tested scenarios",
      "Takes on emotional 'weight' of others' problems involuntarily",
      "Burnout from social interactions occurs 2x more frequently than neurotypical baseline",
      "Deep empathy is both a strength and a regulation drain",
    ],
  },
  {
    name: "Emotional Memory Bias",
    score: 67,
    level: "High",
    color: "orange",
    description:
      "Emotional events are retained at significantly higher fidelity than neutral information. Negative experiences are weighted 3–4x more heavily than positive equivalents. This creates a distorted self-narrative over time.",
    observations: [
      "Can recall exact emotional details of events from 10+ years ago",
      "Neutral/positive daily events are underweighted in self-assessment",
      "Gratitude journaling partially corrects the negative bias over 6+ weeks",
      "Trauma-adjacent memories activate during low-stimulation states",
    ],
  },
  {
    name: "Affect Regulation",
    score: 38,
    level: "Poor",
    color: "red",
    description:
      "The capacity to consciously modulate emotional responses is significantly below baseline. While the subject has developed intellectual understanding of emotional regulation strategies, execution under live emotional conditions remains unreliable.",
    observations: [
      "Regulation strategy application rate: 31% during active flooding",
      "Post-hoc strategy application (after calming): 89%",
      "Breath-based interventions show fastest onset effect (4–7 min)",
      "CBT journaling reduces severity by 22% over 8-week windows",
    ],
  },
];

const scoreColors: Record<string, string> = {
  red: "text-red-400",
  orange: "text-orange-400",
  blue: "text-blue-400",
  green: "text-green-400",
};

const barColors: Record<string, string> = {
  red: "bg-red-500",
  orange: "bg-orange-500",
  blue: "bg-blue-500",
  green: "bg-green-500",
};

export default function EmotionalIntelligence() {
  return (
    <div className="p-8 max-w-5xl mx-auto">
      <MasterHero
        titleLines={["Emotional Intelligence:", "Map Internal States,", "Stabilize Behavioral Response"]}
        subtitle="Emotional regulation mapping across 5 dimensions. ADHD-related emotional dysregulation is one of the most underdiagnosed aspects of the condition — and one of the most impactful on daily functioning."
      />

      <div className="bg-[#0a1628] border border-blue-800 rounded-xl p-6 mb-10">
        <h2 className="text-sm font-semibold text-blue-400 uppercase tracking-wide mb-2">Clinical Context</h2>
        <p className="text-sm text-gray-400 leading-relaxed">
          Emotional dysregulation is present in approximately 70% of adults with ADHD and is rarely addressed in
          standard treatment. This subject's emotional profile reveals both significant vulnerabilities (RSD, flooding)
          and atypical strengths (empathy, emotional memory fidelity) that shape the behavioral intervention design.
        </p>
      </div>

      <div className="space-y-6">
        {dimensions.map((d) => (
          <div key={d.name} className="bg-[#0a1628] border border-[#1a3a5c] rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">{d.name}</h3>
              <span className={`text-sm font-semibold ${scoreColors[d.color]}`}>{d.level}</span>
            </div>
            <div className="flex items-center gap-4 mb-4">
              <div className="flex-1 h-2 bg-[#1a3a5c] rounded-full overflow-hidden">
                <div className={`h-full rounded-full ${barColors[d.color]}`} style={{ width: `${d.score}%` }} />
              </div>
              <span className={`text-sm font-bold w-8 text-right ${scoreColors[d.color]}`}>{d.score}</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">{d.description}</p>
            <ul className="space-y-1">
              {d.observations.map((o, i) => (
                <li key={i} className="text-sm text-gray-400 flex gap-2">
                  <span className="text-blue-500">—</span>{o}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
