import { useState } from "react";
import {
  Brain,
  Clock,
  Zap,
  Heart,
  Shield,
  Cpu,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  Lightbulb,
  Target,
  Activity,
} from "lucide-react";
import { calculateScore } from "../engine/scoringEngine";
import ExecutiveSummary from "../components/ExecutiveSummary";

const domainBlocks = [
  {
    id: 1,
    title: "Daily Challenges & Self-Perception",
    description: "100 behavioral patterns driving executive dysfunction and internal narrative.",
    icon: Brain,
    color: "#0e7490",
    glow: "rgba(14,116,144,0.4)",
    count: 100,
    active: true,
  },
  {
    id: 2,
    title: "Executive Function Breakdown",
    description: "Measures task initiation, follow-through, planning, and mental load.",
    icon: Cpu,
    color: "#0f766e",
    glow: "rgba(15,118,110,0.4)",
    count: 85,
    active: false,
  },
  {
    id: 3,
    title: "Time Perception & Drift Analysis",
    description: "Tracks time blindness, urgency spikes, and temporal distortion.",
    icon: Clock,
    color: "#1d4ed8",
    glow: "rgba(29,78,216,0.4)",
    count: 72,
    active: false,
  },
  {
    id: 4,
    title: "Emotional Regulation Profile",
    description: "Captures stress reactivity, frustration cycles, and mood volatility.",
    icon: Heart,
    color: "#9f1239",
    glow: "rgba(159,18,57,0.4)",
    count: 68,
    active: false,
  },
  {
    id: 5,
    title: "Impulse & Inhibition Control",
    description: "Measures behavioral filtering, speech control, and action timing.",
    icon: Zap,
    color: "#92400e",
    glow: "rgba(146,64,14,0.4)",
    count: 60,
    active: false,
  },
  {
    id: 6,
    title: "Sensory & Cognitive Overload",
    description: "Evaluates environmental sensitivity and mental saturation.",
    icon: Shield,
    color: "#4c1d95",
    glow: "rgba(76,29,149,0.4)",
    count: 55,
    active: false,
  },
];

const assessmentItems = [
  {
    id: 1,
    name: "Attention Drift & Focus Collapse",
    intensity: 92,
    disruptionSelf: 90,
    disruptionOthers: 45,
    diagnosisMatch: 95,
    related: [
      { name: "ADHD-Inattentive", pct: 98 },
      { name: "Anxiety", pct: 62 },
      { name: "Depression", pct: 48 },
    ],
    examples: [
      "I start reading and suddenly realize I've read the same sentence six times.",
      "My mind wanders mid-conversation and I lose the thread entirely.",
      "I zone out during meetings even when I'm trying to stay engaged.",
    ],
    symptoms: [
      "Hyperfocus on low-priority tasks",
      "Difficulty returning to interrupted work",
      "Constant mental noise",
      "Inability to filter distractions",
    ],
    conclusion:
      "The brain's default mode network fails to disengage, flooding working memory with unrelated content and starving the prefrontal cortex of executive bandwidth.",
    treatments: ["Stimulant Medication", "ADHD Coaching", "Attention Training", "Environmental Restructuring"],
    strategies: [
      "Use a 25-minute focus timer with hard stops",
      "Noise-canceling headphones + white noise",
      "Single-tab browser rule",
      "Written task card on desk before starting",
      "Body doubling with a focus partner",
    ],
  },
  {
    id: 2,
    name: "Rejection Sensitive Dysphoria (RSD)",
    intensity: 97,
    disruptionSelf: 98,
    disruptionOthers: 75,
    diagnosisMatch: 94,
    related: [
      { name: "ADHD-Combined", pct: 94 },
      { name: "Borderline PD", pct: 55 },
      { name: "Social Anxiety", pct: 88 },
    ],
    examples: [
      "A slight tone change in someone's voice convinces me they hate me.",
      "I replay conversations for hours searching for what I did wrong.",
      "I avoid asking for help because a no would devastate me.",
    ],
    symptoms: [
      "Emotional flooding from perceived slights",
      "Avoidance of high-stakes social situations",
      "Intense shame spirals",
      "Rapid mood crashes after criticism",
    ],
    conclusion:
      "RSD is a neurological hypersensitivity to perceived rejection, unique to ADHD. The emotional response bypasses rational processing entirely — the pain is instant and total.",
    treatments: ["Guanfacine / Clonidine", "DBT Therapy", "ADHD Coaching", "Emotional Regulation Training"],
    strategies: [
      "Name the RSD episode when it starts: 'This is RSD, not reality'",
      "24-hour rule before responding to perceived slights",
      "Pre-agree on tone with close partners",
      "Written evidence log of positive feedback",
      "Grounding technique: 5-4-3-2-1 sensory reset",
    ],
  },
  {
    id: 3,
    name: "Task Paralysis & The Wall of Awful",
    intensity: 95,
    disruptionSelf: 95,
    disruptionOthers: 60,
    diagnosisMatch: 90,
    related: [
      { name: "Depression", pct: 80 },
      { name: "GAD", pct: 70 },
      { name: "Burnout", pct: 85 },
    ],
    examples: [
      "If I open that envelope, my whole life will fall apart.",
      "I can't start because I don't have the perfect first step.",
      "There is too much noise in my head to even begin.",
    ],
    symptoms: [
      "Doom-scrolling for hours before starting",
      "Physical heaviness and fatigue around tasks",
      "Productive procrastination (cleaning instead of working)",
      "Task avoidance disguised as planning",
    ],
    conclusion:
      "A neurological short-circuit where the emotional brain overrides the execution engine. The accumulated emotional weight of past failures blocks task initiation before it begins.",
    treatments: ["ADHD Coaching", "Executive Function Training", "Medication Optimization", "CBT"],
    strategies: [
      "5-minute rule: commit to 5 minutes only",
      "Body doubling to force ignition",
      "Micro-steps: shrink the task to absurdly small",
      "Emotion-first: name the dread before starting",
      "Transition ritual: same song before deep work",
    ],
  },
  {
    id: 4,
    name: "Hyperfocus Tunneling",
    intensity: 88,
    disruptionSelf: 70,
    disruptionOthers: 85,
    diagnosisMatch: 92,
    related: [
      { name: "ADHD-Combined", pct: 92 },
      { name: "ASD", pct: 65 },
      { name: "OCD", pct: 40 },
    ],
    examples: [
      "I looked up and four hours had gone by without eating.",
      "I missed three calls because I was locked into a project.",
      "I can't stop even though I know I should — it doesn't feel like a choice.",
    ],
    symptoms: [
      "Total loss of time awareness during tasks",
      "Ignoring physical needs — hunger, fatigue",
      "Inability to interrupt self mid-flow",
      "Crash and burnout after hyperfocus ends",
    ],
    conclusion:
      "Hyperfocus is not a superpower — it is dysregulated attention. The same mechanism that causes distraction also causes lock-in. The brain loses its brake system in both directions.",
    treatments: ["Stimulant Medication", "Time-blocking systems", "External interrupts", "ADHD Coaching"],
    strategies: [
      "Set hard alarms with physical alarms, not phone",
      "Use a visible analog clock in your workspace",
      "Schedule transition buffers between tasks",
      "Partner check-ins during long work blocks",
      "Pre-commit to stop time before starting",
    ],
  },
  {
    id: 5,
    name: "Working Memory Overwrite",
    intensity: 91,
    disruptionSelf: 92,
    disruptionOthers: 55,
    diagnosisMatch: 96,
    related: [
      { name: "ADHD-Inattentive", pct: 96 },
      { name: "TBI", pct: 30 },
      { name: "Anxiety", pct: 55 },
    ],
    examples: [
      "I walked into the room and have no idea why I'm here.",
      "I forgot what I was going to say mid-sentence.",
      "I wrote the task down but forgot to look at what I wrote.",
    ],
    symptoms: [
      "Losing items constantly",
      "Forgetting multi-step instructions immediately",
      "Starting tasks mid-thought then losing the thread",
      "Re-reading the same content repeatedly",
    ],
    conclusion:
      "Working memory in ADHD has a reduced buffer capacity. New information overwrites existing content before it can be acted on — not laziness, not carelessness, a smaller RAM.",
    treatments: ["Stimulant Medication", "External memory systems", "Cognitive training", "Environmental anchors"],
    strategies: [
      "Capture everything immediately — voice memo or note",
      "One task visible at all times on paper",
      "Repeat instructions back out loud",
      "Reduce decision load with pre-set routines",
      "Use physical objects as memory cues",
    ],
  },
  {
    id: 6,
    name: "Emotional Dysregulation Storms",
    intensity: 93,
    disruptionSelf: 89,
    disruptionOthers: 91,
    diagnosisMatch: 93,
    related: [
      { name: "ADHD-Combined", pct: 93 },
      { name: "Bipolar II", pct: 45 },
      { name: "Borderline PD", pct: 50 },
    ],
    examples: [
      "I exploded over something tiny and couldn't understand why.",
      "The frustration came so fast I had no warning it was building.",
      "I cried in the car over something that shouldn't have mattered.",
    ],
    symptoms: [
      "Sudden intense anger with rapid escalation",
      "Emotional flooding — overwhelm with no ramp-up",
      "Disproportionate response to minor triggers",
      "Guilt and confusion after the storm passes",
    ],
    conclusion:
      "ADHD impairs the prefrontal brake on the emotional accelerator. The amygdala fires full intensity before the cortex can modulate it. Dysregulation is not a character flaw — it is neurological.",
    treatments: ["DBT Therapy", "Guanfacine", "ADHD Coaching", "Emotion Regulation Training"],
    strategies: [
      "STOP technique: Stop, Take breath, Observe, Proceed",
      "Pre-identify 3 personal emotional triggers",
      "Exit the situation before escalation, not during",
      "Name the emotion out loud to activate prefrontal control",
      "Post-storm debrief: what happened, why, what next",
    ],
  },
  {
    id: 7,
    name: "The Future is a Myth (Temporal Disintegration)",
    intensity: 90,
    disruptionSelf: 90,
    disruptionOthers: 70,
    diagnosisMatch: 95,
    related: [
      { name: "Bipolar (Hypomania)", pct: 50 },
      { name: "Depression", pct: 40 },
      { name: "GAD", pct: 30 },
    ],
    examples: [
      "Friday doesn't exist — I only have to care about right now.",
      "I'll have more energy tomorrow.",
      "That bill isn't due yet so the money is free.",
    ],
    symptoms: [
      "All-nighters before deadlines",
      "Late fees and missed payments",
      "Time shock — 'how is it already X?'",
      "Chronic delay cycles",
    ],
    conclusion:
      "Temporal processing failure — inability to connect present actions to future outcomes. The future feels abstract and fake while the present feels overwhelming and immediate.",
    treatments: ["ADHD Coaching", "Visual timeline systems", "External deadlines and accountability"],
    strategies: [
      "Build visible time horizon maps — week/month on paper",
      "Break future obligations into today-sized pieces",
      "Automate bills and recurring payments",
      "Use countdown timers for upcoming deadlines",
      "Pair financial decisions with a 'future self' exercise",
    ],
  },
  {
    id: 8,
    name: "Information Hoarding Loop",
    intensity: 65,
    disruptionSelf: 65,
    disruptionOthers: 30,
    diagnosisMatch: 80,
    related: [
      { name: "OCD", pct: 50 },
      { name: "Hoarding Disorder", pct: 60 },
      { name: "GAD", pct: 30 },
    ],
    examples: [
      "If I close this tab I'll lose the idea forever.",
      "I need to screenshot this — just in case.",
      "I might need this article in five years.",
    ],
    symptoms: [
      "100+ browser tabs open at once",
      "Massive digital clutter with no retrieval system",
      "Decision fatigue from too many saved items",
      "Saving things compulsively instead of acting on them",
    ],
    conclusion:
      "Fear of forgetting drives compulsive digital hoarding. The ADHD brain can't trust its own memory, so it externalizes everything — which paradoxically makes finding anything impossible.",
    treatments: ["CBT", "Digital minimalism coaching", "Organization systems coaching"],
    strategies: [
      "Hard tab limit: max 10 tabs open",
      "Weekly digital reset — archive or delete saved items",
      "Trust search engines to re-find what you need",
      "One capture tool only: single notes app",
      "Done = closed: finish before moving on",
    ],
  },
  {
    id: 9,
    name: "Task Switching Vertigo",
    intensity: 85,
    disruptionSelf: 85,
    disruptionOthers: 80,
    diagnosisMatch: 95,
    related: [
      { name: "ASD", pct: 90 },
      { name: "ODD", pct: 40 },
      { name: "GAD", pct: 30 },
    ],
    examples: [
      "If I stop now I'll never get back into it.",
      "Just five more minutes — two hours later.",
      "Switching tasks feels physically painful.",
    ],
    symptoms: [
      "Anger or distress when interrupted mid-task",
      "Getting stuck between tasks — mental freeze",
      "Deliberate delay in switching even when needed",
      "Forgetting the previous task immediately after switching",
    ],
    conclusion:
      "Set-shifting failure — the ADHD brain gets locked in one gear and resists switching. The transition itself requires cognitive energy that isn't readily available.",
    treatments: ["ADHD Coaching", "Structured timers", "Transition rituals"],
    strategies: [
      "5-minute countdown warning before every transition",
      "Build 10-minute buffer between tasks",
      "Bridge activity: short walk between tasks",
      "Write a 'return note' before switching — where you left off",
      "Batch similar tasks to reduce switching frequency",
    ],
  },
  {
    id: 10,
    name: "Revenge Bedtime Procrastination",
    intensity: 95,
    disruptionSelf: 95,
    disruptionOthers: 50,
    diagnosisMatch: 90,
    related: [
      { name: "Insomnia", pct: 85 },
      { name: "Delayed Sleep Phase", pct: 95 },
      { name: "Depression", pct: 70 },
    ],
    examples: [
      "If I sleep, tomorrow starts — and I'm not ready.",
      "This is the only time of day that belongs to me.",
      "One more video, then I'll stop.",
    ],
    symptoms: [
      "Consistently sleeping 1–3 hours later than intended",
      "Morning fatigue and difficulty waking",
      "Second wind that activates after 10pm",
      "Phone use as the primary sleep delay mechanism",
    ],
    conclusion:
      "Autonomy reclaiming behavior — the ADHD brain pushes back against a day it felt it had no control over. Sleep becomes the last zone of perceived freedom.",
    treatments: ["Sleep-focused CBT", "Melatonin timing", "Behavioral scheduling", "Stimulant timing adjustment"],
    strategies: [
      "Inverse alarm: alarm for when to start bedtime, not wake",
      "Phone charged outside the bedroom",
      "30-minute wind-down ritual with no screens",
      "Schedule a genuine 'me time' block earlier in the day",
      "Treat bedtime as the start of tomorrow, not the end of today",
    ],
  },
  {
    id: 11,
    name: "One Mistake Shutdown",
    intensity: 80,
    disruptionSelf: 80,
    disruptionOthers: 40,
    diagnosisMatch: 85,
    related: [
      { name: "Depression", pct: 85 },
      { name: "OCPD", pct: 70 },
      { name: "GAD", pct: 60 },
    ],
    examples: [
      "The whole day is ruined now.",
      "I missed the window — might as well not try.",
      "One thing went wrong so everything is broken.",
    ],
    symptoms: [
      "All-or-nothing thinking patterns",
      "Abandoning entire projects after a single failure",
      "Intense shame spiral after small mistakes",
      "Inability to recover and continue",
    ],
    conclusion:
      "Resilience gap — the ADHD brain has no recovery buffer built between failure and re-engagement. A single mistake carries disproportionate emotional weight, short-circuiting continuation.",
    treatments: ["CBT", "DBT", "ADHD Coaching", "Self-compassion training"],
    strategies: [
      "5-5-5 rule: will this matter in 5 days, 5 months, 5 years?",
      "Pre-planned reset ritual after mistakes",
      "Good-enough standard: name it explicitly before starting",
      "Reframe: mistake = data, not verdict",
      "One sentence forward: just write the next sentence, not the whole chapter",
    ],
  },
  {
    id: 12,
    name: "Intellectual Imposter Syndrome",
    intensity: 75,
    disruptionSelf: 75,
    disruptionOthers: 20,
    diagnosisMatch: 90,
    related: [
      { name: "GAD", pct: 80 },
      { name: "Depression", pct: 60 },
      { name: "Social Anxiety", pct: 70 },
    ],
    examples: [
      "I'm secretly faking being a functional adult.",
      "My success has all been luck — I'll be exposed soon.",
      "Everyone around me actually knows what they're doing.",
    ],
    symptoms: [
      "Overworking to compensate for perceived inadequacy",
      "Avoiding promotion or visibility opportunities",
      "Dismissing achievements as luck or accident",
      "Persistent self-doubt despite external evidence of success",
    ],
    conclusion:
      "Masking burden — decades of compensating for ADHD symptoms creates a false internal narrative that success isn't earned. The masking effort itself is invisible, which makes the success feel undeserved.",
    treatments: ["CBT", "Group therapy", "ADHD Coaching", "Diagnosis and psychoeducation"],
    strategies: [
      "Track achievements in writing — evidence log",
      "Reframe: your effort to succeed despite ADHD is the achievement",
      "Reduce masking gradually with trusted people",
      "Name the imposter voice as separate from your actual performance",
      "Therapy focus: connect ADHD history to current self-narrative",
    ],
  },
];

function IntensityBar({ value, color }: { value: number; color: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-[#d6c7a5] rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${value}%`, backgroundColor: color }}
        />
      </div>
      <span className="text-xs font-bold text-white w-8 text-right">{value}%</span>
    </div>
  );
}

function AssessmentItemCard({ item }: { item: (typeof assessmentItems)[number] }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className="rounded-2xl overflow-hidden border transition-all duration-300 hover:scale-[1.005]"
      style={{
        background: expanded
          ? "linear-gradient(145deg, #1c4f63, #153f52)"
          : "linear-gradient(145deg, #1c4f63, #153f52)",
        borderColor: expanded ? "#2b6a80" : "#2b6a80",
        boxShadow: expanded ? "0 8px 24px rgba(0,0,0,0.3)" : "0 2px 8px rgba(0,0,0,0.2)",
      }}
    >
      <div
        className="flex items-center gap-4 px-6 py-5 cursor-pointer select-none group"
        onClick={() => setExpanded(!expanded)}
      >
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 font-bold text-lg text-white"
          style={{ background: "#2bb3a3" }}
        >
          {item.id}
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="text-white font-medium text-base">{item.name}</h3>
          <div className="mt-1.5 w-48">
            <IntensityBar value={item.intensity} color="#2bb3a3" />
          </div>
        </div>

        <div className="flex items-center gap-4 flex-shrink-0">
          <div className="hidden md:flex items-center gap-6 text-xs">
            <div className="text-center">
              <div className="font-bold text-sm" style={{ color: "#2bb3a3" }}>{item.disruptionSelf}%</div>
              <div className="mt-0.5" style={{ color: "#7fa1ad" }}>Self Impact</div>
            </div>
            <div className="text-center">
              <div className="font-bold text-sm" style={{ color: "#f4b942" }}>{item.disruptionOthers}%</div>
              <div className="mt-0.5" style={{ color: "#7fa1ad" }}>Social Impact</div>
            </div>
            <div className="text-center">
              <div className="font-bold text-sm" style={{ color: "#3ad17a" }}>{item.diagnosisMatch}%</div>
              <div className="mt-0.5" style={{ color: "#7fa1ad" }}>Diagnosis Match</div>
            </div>
          </div>
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center transition-all"
            style={{ background: expanded ? "rgba(43,179,163,0.2)" : "rgba(255,255,255,0.06)" }}
          >
            {expanded ? (
              <ChevronUp size={16} style={{ color: "#2bb3a3" }} />
            ) : (
              <ChevronDown size={16} className="text-zinc-400 group-hover:text-white transition-colors" />
            )}
          </div>
        </div>
      </div>

      {expanded && (
        <div className="border-t px-6 pb-6 pt-5 space-y-6" style={{ borderColor: "#1e5a6e" }}>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="rounded-xl p-4 border" style={{ background: "rgba(8,32,53,0.5)", borderColor: "rgba(43,179,163,0.2)" }}>
              <div className="flex items-center gap-2 mb-3">
                <Activity size={13} style={{ color: "#2bb3a3" }} />
                <span className="text-xs font-bold tracking-widest" style={{ color: "#2bb3a3" }}>WHAT THIS MEANS</span>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: "#c8dde4" }}>{item.conclusion}</p>
            </div>

            <div className="rounded-xl p-4 border" style={{ background: "rgba(8,32,53,0.5)", borderColor: "rgba(244,185,66,0.2)" }}>
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle size={13} style={{ color: "#f4b942" }} />
                <span className="text-xs font-bold tracking-widest" style={{ color: "#f4b942" }}>WARNING SIGNS</span>
              </div>
              <ul className="space-y-1.5">
                {item.symptoms.map((s, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs" style={{ color: "#c8dde4" }}>
                    <div className="w-1 h-1 rounded-full mt-1.5 flex-shrink-0" style={{ background: "#f4b942" }} />
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl p-4 border" style={{ background: "rgba(8,32,53,0.5)", borderColor: "rgba(58,209,122,0.2)" }}>
              <div className="flex items-center gap-2 mb-3">
                <Target size={13} style={{ color: "#3ad17a" }} />
                <span className="text-xs font-bold tracking-widest" style={{ color: "#3ad17a" }}>TREATMENT OPTIONS</span>
              </div>
              <ul className="space-y-1.5">
                {item.treatments.map((t, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs" style={{ color: "#c8dde4" }}>
                    <div className="w-1 h-1 rounded-full mt-1.5 flex-shrink-0" style={{ background: "#3ad17a" }} />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="rounded-xl p-4 border" style={{ background: "rgba(8,32,53,0.5)", borderColor: "rgba(255,255,255,0.06)" }}>
              <div className="flex items-center gap-2 mb-3">
                <Brain size={13} className="text-blue-400" />
                <span className="text-xs font-bold tracking-widest text-blue-400">REAL-WORLD EXAMPLES</span>
              </div>
              <ul className="space-y-2">
                {item.examples.map((e, i) => (
                  <li key={i} className="text-xs rounded-lg px-3 py-2 leading-relaxed" style={{ color: "#c8dde4", background: "rgba(29,78,216,0.12)", border: "1px solid rgba(29,78,216,0.15)" }}>
                    "{e}"
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <div className="rounded-xl p-4 border" style={{ background: "rgba(8,32,53,0.5)", borderColor: "rgba(255,255,255,0.06)" }}>
                <div className="flex items-center gap-2 mb-3">
                  <Lightbulb size={13} className="text-yellow-400" />
                  <span className="text-xs font-bold tracking-widest text-yellow-400">5 WAYS TO MANAGE</span>
                </div>
                <ul className="space-y-1.5">
                  {item.strategies.map((s, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs" style={{ color: "#c8dde4" }}>
                      <span className="font-bold flex-shrink-0 text-yellow-500">{i + 1}.</span>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl p-4 border" style={{ background: "rgba(8,32,53,0.5)", borderColor: "rgba(255,255,255,0.06)" }}>
                <div className="flex items-center gap-2 mb-3">
                  <Zap size={13} className="text-pink-400" />
                  <span className="text-xs font-bold tracking-widest text-pink-400">RELATED DISORDERS</span>
                </div>
                <div className="space-y-2">
                  {item.related.map((r, i) => (
                    <div key={i}>
                      <div className="flex justify-between text-xs mb-1">
                        <span style={{ color: "#c8dde4" }}>{r.name}</span>
                        <span className="text-pink-400 font-bold">{r.pct}%</span>
                      </div>
                      <div className="h-1 rounded-full overflow-hidden" style={{ background: "#1a3a4a" }}>
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${r.pct}%`, background: "linear-gradient(90deg, #ec4899, #f43f5e)" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      )}
    </div>
  );
}

export default function Assessment() {
  const [activeDomain, setActiveDomain] = useState(1);
  const totalItems = 100;
  const completedItems = assessmentItems.length;
  const progress = Math.round((completedItems / totalItems) * 100);

  const scoreInput = assessmentItems.map((item) => ({
    id: item.id,
    name: item.name,
    selfImpact: item.disruptionSelf,
    socialImpact: item.disruptionOthers,
    diagnosisWeight: item.diagnosisMatch,
  }));

  const engineResult = calculateScore(scoreInput);

  return (
    <div className="min-h-screen text-white" style={{ background: "#EAE0C8" }}>

      <div className="px-8 pt-8 pb-6 border-b border-[#d4ccb0]">
        <div>
          <div className="flex items-start justify-between gap-6 flex-wrap">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg, #0e7490, #0f766e)" }}
                >
                  <Brain size={20} className="text-white" />
                </div>
                <div>
                  <p className="text-xs tracking-widest font-bold" style={{ color: "#1f8f84" }}>BEHAVIORAL INTELLIGENCE INTAKE</p>
                  <h1 className="text-2xl font-bold leading-tight" style={{ color: "#1a2e35" }}>ADHD Diagnostic Assessment Engine</h1>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 flex-shrink-0">
              <div className="text-right">
                <div className="text-3xl font-bold" style={{ color: "#1f8f84" }}>{progress}%</div>
                <div className="text-xs mt-0.5" style={{ color: "#6b7f86" }}>Completed</div>
              </div>
              <div className="relative w-16 h-16">
                <svg className="rotate-[-90deg] w-full h-full" viewBox="0 0 64 64">
                  <circle cx="32" cy="32" r="28" stroke="#d4ccb0" strokeWidth="6" fill="none" />
                  <circle
                    cx="32" cy="32" r="28"
                    stroke="#2bb3a3" strokeWidth="6" fill="none"
                    strokeDasharray={175.9}
                    strokeDashoffset={175.9 - (progress / 100) * 175.9}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xs font-bold" style={{ color: "#1a2e35" }}>{completedItems}/{totalItems}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5">
            <div className="flex justify-between text-xs mb-1.5" style={{ color: "#6b7f86" }}>
              <span>Progress across all modules</span>
              <span>{progress}% complete</span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "#d4ccb0" }}>
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{ width: `${progress}%`, background: "linear-gradient(90deg, #2bb3a3, #1f8f84)" }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="px-8 py-8">

        <div className="mb-3">
          <p className="text-xs tracking-widest uppercase" style={{ color: "#6b7f86" }}>Assessment Modules</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3 mb-10">
          {domainBlocks.map((block) => {
            const Icon = block.icon;
            const isActive = activeDomain === block.id;
            return (
              <div
                key={block.id}
                onClick={() => setActiveDomain(block.id)}
                className="relative rounded-2xl p-4 cursor-pointer transition-all duration-300 group hover:scale-[1.02] hover:shadow-xl"
                style={
                  isActive
                    ? {
                        background: "linear-gradient(145deg, #e6d8b8, #d6c7a5)",
                        border: "1px solid #c8b78f",
                        boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
                        transform: "translateY(-2px)",
                      }
                    : {
                        background: "linear-gradient(145deg, #1e5a6e, #174556)",
                        border: "1px solid #2f6f86",
                        boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                      }
                }
              >
                {block.active && (
                  <div
                    className="absolute top-2 right-2 text-[9px] font-bold px-1.5 py-0.5 rounded-full"
                    style={isActive ? { background: "#12384c", color: "#fff" } : { background: block.color, color: "#fff" }}
                  >
                    LIVE
                  </div>
                )}
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center mb-3 transition-all"
                  style={isActive ? { background: "#12384c" } : { background: "rgba(0,0,0,0.2)" }}
                >
                  <Icon size={16} style={{ color: isActive ? "#2bb3a3" : "#7dd3e0" }} />
                </div>
                <div
                  className="font-semibold text-xs leading-snug mb-1.5"
                  style={{ color: isActive ? "#12384c" : "#e2f6f9" }}
                >
                  {block.title}
                </div>
                <div
                  className="text-[10px] leading-snug"
                  style={{ color: isActive ? "#4a5c63" : "rgba(200,240,248,0.65)" }}
                >
                  {block.description}
                </div>
                <div
                  className="mt-2 text-[10px] font-bold"
                  style={{ color: isActive ? "#12384c" : "#5fc8d8" }}
                >
                  {block.count} items
                </div>
              </div>
            );
          })}
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h2 className="text-xl font-semibold" style={{ color: "#1a2e35" }}>
                Daily Challenges & Self-Perception Assessment
              </h2>
              <p className="text-sm mt-1 max-w-2xl leading-relaxed" style={{ color: "#4f646d" }}>
                This assessment identifies real-world behavioral patterns driven by executive dysfunction, emotional regulation, and cognitive overload. Each signal contributes to your final behavioral intelligence profile.
              </p>
            </div>
            <div
              className="text-xs font-bold px-3 py-1.5 rounded-full border flex-shrink-0"
              style={{ borderColor: "#d4ccb0", color: "#1a2e35", background: "#e6d8b8" }}
            >
              12 of 100 items
            </div>
          </div>

          <div className="h-px mb-6" style={{ background: "#d4ccb0" }} />

          <div className="space-y-3">
            {assessmentItems.map((item) => (
              <AssessmentItemCard key={item.id} item={item} />
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-dashed p-6 text-center" style={{ borderColor: "#d4ccb0" }}>
            <p className="text-sm" style={{ color: "#6b7f86" }}>Items 13–100 will be added in the next build phase.</p>
            <p className="text-xs mt-1" style={{ color: "#8fa4ac" }}>Full 100-item scoring with behavioral clustering and disorder prediction mapping coming next.</p>
          </div>

          <ExecutiveSummary score={engineResult} itemCount={completedItems} />
        </div>

        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-2" style={{ color: "#1a2e35" }}>
            Record Analysis & Validation
          </h2>
          <p className="text-sm mb-6" style={{ color: "#4f646d" }}>
            Structured tools for medical record review, pattern detection, and statement accountability.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            <div className="rounded-2xl border p-6" style={{ background: "linear-gradient(145deg, #1e5a6e, #174556)", borderColor: "#2f6f86" }}>
              <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-4" style={{ background: "rgba(43,179,163,0.15)" }}>
                <Brain size={18} style={{ color: "#2bb3a3" }} />
              </div>
              <h3 className="font-semibold mb-2 text-white">
                Record Classification
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "rgba(200,220,230,0.8)" }}>
                Analyze and categorize all medical notes into structured data points.
              </p>
            </div>

            <div className="rounded-2xl border p-6" style={{ background: "linear-gradient(145deg, #1e5a6e, #174556)", borderColor: "#2f6f86" }}>
              <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-4" style={{ background: "rgba(244,185,66,0.15)" }}>
                <Activity size={18} style={{ color: "#f4b942" }} />
              </div>
              <h3 className="font-semibold mb-2 text-white">
                Pattern Detection
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "rgba(200,220,230,0.8)" }}>
                Identify labeling patterns, inconsistencies, and behavioral narratives.
              </p>
            </div>

            <div className="rounded-2xl border p-6" style={{ background: "linear-gradient(145deg, #1e5a6e, #174556)", borderColor: "#2f6f86" }}>
              <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-4" style={{ background: "rgba(58,209,122,0.15)" }}>
                <Shield size={18} style={{ color: "#3ad17a" }} />
              </div>
              <h3 className="font-semibold mb-2 text-white">
                Statement Validation
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "rgba(200,220,230,0.8)" }}>
                Compare provider statements with actual evidence and veteran responses.
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
