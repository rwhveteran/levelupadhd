import { EngineSignals, AlertCode } from "./engineStore";

export interface IntegerSignal {
  name: string;
  value: number;
}

export interface EngineMetric {
  label: string;
  value: number;
  prevValue?: number;
  explanation: string;
  integers: IntegerSignal[];
}

export interface EngineSystem {
  id: string;
  title: string;
  count: number;
  risk: number;
  metrics: EngineMetric[];
  triggeredBy: AlertCode[];
}

export function buildSystems(signals: EngineSignals): EngineSystem[] {
  return [
    {
      id: "attention",
      title: "Attention & Focus Systems",
      count: 6,
      risk: signals.drift,
      triggeredBy: ["DRIFT_SPIKE", "ATTENTION_LOW"],
      metrics: [
        {
          label: "Sustained Attention",
          value: signals.attention,
          explanation: "Ability to maintain focus on a task without losing track over time.",
          integers: [
            { name: "Task focus duration", value: Math.round(signals.attention * 1.05) },
            { name: "Interruption recovery", value: Math.round(signals.attention * 0.95) },
            { name: "On-task consistency", value: Math.round(signals.attention * 0.9) },
            { name: "Distraction resistance", value: Math.round(signals.attention * 0.85) },
          ],
        },
        {
          label: "Attention Drift",
          value: signals.drift,
          explanation: "Frequency at which attention drifts away from the current task involuntarily.",
          integers: [
            { name: "Mind wandering rate", value: Math.round(signals.drift * 1.1) },
            { name: "Cognitive pull strength", value: Math.round(signals.drift * 0.9) },
            { name: "Re-focus latency", value: Math.round(signals.drift * 0.95) },
            { name: "Default mode activation", value: Math.round(signals.drift * 0.85) },
          ],
        },
        {
          label: "Re-engagement Speed",
          value: Math.max(0, 100 - signals.drift),
          explanation: "How quickly the brain returns to a task after a distraction or interruption.",
          integers: [
            { name: "Context reload time", value: Math.max(0, 100 - signals.drift) },
            { name: "Restart latency", value: Math.max(0, 95 - signals.drift) },
            { name: "Task reinitiation", value: Math.max(0, 90 - signals.drift) },
          ],
        },
        {
          label: "Task Switching",
          value: Math.round((signals.attention + signals.execution) / 2),
          explanation: "Efficiency of shifting between multiple tasks without losing performance.",
          integers: [
            { name: "Switch cost score", value: Math.round(signals.attention * 0.9) },
            { name: "Dual-task handling", value: Math.round(signals.execution * 0.85) },
            { name: "Context clearance speed", value: Math.round((signals.attention + signals.execution) / 2) },
          ],
        },
        {
          label: "Selective Attention",
          value: Math.round(signals.attention * 0.88),
          explanation: "Ability to filter relevant stimuli from environmental noise and irrelevant inputs.",
          integers: [
            { name: "Signal-to-noise filtering", value: Math.round(signals.attention * 0.9) },
            { name: "Stimulus discrimination", value: Math.round(signals.attention * 0.85) },
            { name: "Irrelevance suppression", value: Math.round(signals.attention * 0.88) },
          ],
        },
        {
          label: "Vigilance Decay",
          value: Math.round(signals.drift * 0.9),
          explanation: "Rate at which alertness and readiness deteriorate over a sustained period.",
          integers: [
            { name: "Alertness decay rate", value: Math.round(signals.drift * 0.95) },
            { name: "Late-session performance", value: Math.round(signals.drift * 0.85) },
            { name: "Fatigue onset speed", value: Math.round(signals.drift * 0.9) },
          ],
        },
      ],
    },
    {
      id: "emotion",
      title: "Emotional Regulation",
      count: 5,
      risk: signals.stress,
      triggeredBy: ["STRESS_CRITICAL"],
      metrics: [
        {
          label: "Stress Load",
          value: signals.stress,
          explanation: "Current cumulative stress burden affecting cognitive and behavioral output.",
          integers: [
            { name: "Cortisol proxy score", value: Math.round(signals.stress * 1.05) },
            { name: "Perceived stress level", value: Math.round(signals.stress * 0.95) },
            { name: "Physiological stress markers", value: Math.round(signals.stress * 0.9) },
            { name: "Autonomic arousal", value: Math.round(signals.stress * 0.85) },
          ],
        },
        {
          label: "Mood Stability",
          value: Math.max(0, 100 - signals.stress),
          explanation: "Consistency of emotional tone across time; resistance to mood swings.",
          integers: [
            { name: "Emotional variance", value: Math.max(0, 100 - signals.stress) },
            { name: "Baseline mood score", value: Math.max(0, 95 - signals.stress) },
            { name: "Reactivity dampening", value: Math.max(0, 90 - signals.stress) },
          ],
        },
        {
          label: "Impulse Reactivity",
          value: Math.round(signals.stress * 0.85),
          explanation: "Tendency to react impulsively to emotional triggers without deliberate processing.",
          integers: [
            { name: "Trigger sensitivity", value: Math.round(signals.stress * 0.9) },
            { name: "Response inhibition failure", value: Math.round(signals.stress * 0.8) },
            { name: "Emotional override rate", value: Math.round(signals.stress * 0.85) },
          ],
        },
        {
          label: "Recovery Time",
          value: Math.max(0, 90 - signals.stress),
          explanation: "Speed at which emotional baseline is restored after a stressful event.",
          integers: [
            { name: "Post-event normalization", value: Math.max(0, 90 - signals.stress) },
            { name: "Calming response speed", value: Math.max(0, 85 - signals.stress) },
            { name: "Rumination frequency", value: Math.round(signals.stress * 0.7) },
          ],
        },
        {
          label: "Emotional Spike Freq",
          value: Math.round((signals.stress + signals.drift) / 2),
          explanation: "How often intense emotional episodes occur within a given time window.",
          integers: [
            { name: "Acute stress episodes", value: Math.round(signals.stress * 0.9) },
            { name: "Drift-triggered spikes", value: Math.round(signals.drift * 0.85) },
            { name: "Cascade frequency", value: Math.round((signals.stress + signals.drift) / 2) },
          ],
        },
      ],
    },
    {
      id: "execution",
      title: "Executive Function",
      count: 4,
      risk: 100 - signals.execution,
      triggeredBy: ["EXECUTION_FAILURE"],
      metrics: [
        {
          label: "Execution Strength",
          value: signals.execution,
          explanation: "Overall capacity to plan, initiate, and carry tasks through to completion.",
          integers: [
            { name: "Goal-directed output", value: Math.round(signals.execution * 1.0) },
            { name: "Plan adherence", value: Math.round(signals.execution * 0.92) },
            { name: "Sequential task completion", value: Math.round(signals.execution * 0.88) },
            { name: "Output consistency", value: Math.round(signals.execution * 0.85) },
          ],
        },
        {
          label: "Task Initiation",
          value: Math.round(signals.execution * 0.9),
          explanation: "Ease and speed of beginning a task, especially when motivation is low.",
          integers: [
            { name: "Start latency", value: Math.round(signals.execution * 0.9) },
            { name: "Procrastination index", value: Math.max(0, 100 - signals.execution) },
            { name: "Activation energy cost", value: Math.round(signals.execution * 0.85) },
          ],
        },
        {
          label: "Follow Through",
          value: Math.round(signals.execution * 0.8),
          explanation: "Ability to maintain effort and complete tasks once started.",
          integers: [
            { name: "Task abandonment rate", value: Math.max(0, 100 - signals.execution) },
            { name: "Completion consistency", value: Math.round(signals.execution * 0.8) },
            { name: "Mid-task dropout risk", value: Math.max(0, 95 - signals.execution) },
          ],
        },
        {
          label: "Failure Rate",
          value: Math.max(0, 100 - signals.execution),
          explanation: "Frequency of incomplete or abandoned tasks due to executive breakdown.",
          integers: [
            { name: "Abandoned tasks score", value: Math.max(0, 100 - signals.execution) },
            { name: "Derailment frequency", value: Math.max(0, 95 - signals.execution) },
            { name: "Recovery from failure", value: Math.round(signals.execution * 0.75) },
          ],
        },
      ],
    },
    {
      id: "cognitive",
      title: "Cognitive Load & Memory",
      count: 5,
      risk: signals.cognitive,
      triggeredBy: ["COGNITIVE_OVERLOAD"],
      metrics: [
        {
          label: "Working Memory Load",
          value: signals.cognitive,
          explanation: "Current burden on short-term memory buffers used to hold and manipulate information.",
          integers: [
            { name: "Active item count", value: Math.round(signals.cognitive * 1.05) },
            { name: "Buffer overflow rate", value: Math.round(signals.cognitive * 0.95) },
            { name: "Working memory decay", value: Math.round(signals.cognitive * 0.9) },
            { name: "Chunking efficiency", value: Math.max(0, 100 - signals.cognitive) },
          ],
        },
        {
          label: "Cognitive Fatigue",
          value: Math.round(signals.cognitive * 0.92),
          explanation: "Mental exhaustion from sustained cognitive effort reducing processing quality.",
          integers: [
            { name: "Mental effort cost", value: Math.round(signals.cognitive * 0.95) },
            { name: "Late-task degradation", value: Math.round(signals.cognitive * 0.9) },
            { name: "Decision fatigue index", value: Math.round(signals.cognitive * 0.88) },
          ],
        },
        {
          label: "Processing Speed",
          value: Math.max(0, 100 - signals.cognitive),
          explanation: "Speed at which the brain processes incoming information and generates responses.",
          integers: [
            { name: "Input parsing speed", value: Math.max(0, 100 - signals.cognitive) },
            { name: "Response generation time", value: Math.max(0, 95 - signals.cognitive) },
            { name: "Neural transmission rate", value: Math.max(0, 90 - signals.cognitive) },
          ],
        },
        {
          label: "Memory Retrieval",
          value: Math.round((100 - signals.cognitive) * 0.85),
          explanation: "Ease and accuracy of accessing stored information when needed.",
          integers: [
            { name: "Recall accuracy", value: Math.round((100 - signals.cognitive) * 0.9) },
            { name: "Retrieval latency", value: Math.round((100 - signals.cognitive) * 0.85) },
            { name: "False memory rate", value: Math.round(signals.cognitive * 0.4) },
          ],
        },
        {
          label: "Cognitive Flexibility",
          value: Math.round(signals.attention * 0.75),
          explanation: "Ability to adapt thinking and switch mental strategies in response to changing demands.",
          integers: [
            { name: "Mental set shifting", value: Math.round(signals.attention * 0.8) },
            { name: "Rule reversal speed", value: Math.round(signals.attention * 0.75) },
            { name: "Novel problem handling", value: Math.round(signals.attention * 0.7) },
          ],
        },
      ],
    },
    {
      id: "reward",
      title: "Reward & Motivation Systems",
      count: 4,
      risk: 100 - signals.reward,
      triggeredBy: ["REWARD_COLLAPSE"],
      metrics: [
        {
          label: "Dopamine Sensitivity",
          value: signals.reward,
          explanation: "Responsiveness of the brain's dopamine pathways to reward signals and anticipation.",
          integers: [
            { name: "Reward anticipation signal", value: Math.round(signals.reward * 1.05) },
            { name: "Pleasure response amplitude", value: Math.round(signals.reward * 0.95) },
            { name: "Dopaminergic tone", value: Math.round(signals.reward * 0.9) },
            { name: "Hedonic baseline", value: Math.round(signals.reward * 0.85) },
          ],
        },
        {
          label: "Reward Prediction Error",
          value: Math.round((signals.drift + signals.stress) / 2),
          explanation: "Gap between expected and actual reward — drives learning and motivation cycles.",
          integers: [
            { name: "Expectation mismatch", value: Math.round(signals.drift * 0.9) },
            { name: "Outcome surprise score", value: Math.round(signals.stress * 0.85) },
            { name: "Prediction accuracy", value: Math.max(0, 100 - Math.round((signals.drift + signals.stress) / 2)) },
          ],
        },
        {
          label: "Motivation Baseline",
          value: Math.round(signals.reward * 0.85),
          explanation: "Resting drive level — the floor of motivation before any external stimulus.",
          integers: [
            { name: "Intrinsic drive score", value: Math.round(signals.reward * 0.88) },
            { name: "Effort willingness", value: Math.round(signals.reward * 0.85) },
            { name: "Goal salience", value: Math.round(signals.reward * 0.82) },
          ],
        },
        {
          label: "Completion Drive",
          value: Math.round((signals.reward + signals.execution) / 2),
          explanation: "Urge and energy to see tasks through to completion, especially near the finish line.",
          integers: [
            { name: "Endgame motivation", value: Math.round(signals.reward * 0.9) },
            { name: "Closure satisfaction score", value: Math.round(signals.execution * 0.85) },
            { name: "Task persistence rate", value: Math.round((signals.reward + signals.execution) / 2) },
          ],
        },
      ],
    },
    {
      id: "stress",
      title: "Stress & Trauma Overlay",
      count: 4,
      risk: signals.stress,
      triggeredBy: ["STRESS_CRITICAL"],
      metrics: [
        {
          label: "Cortisol Baseline",
          value: Math.min(100, Math.round(signals.stress * 1.1)),
          explanation: "Estimated resting cortisol level — elevated values signal chronic stress load.",
          integers: [
            { name: "Basal cortisol proxy", value: Math.round(signals.stress * 1.1) },
            { name: "Stress hormone index", value: Math.round(signals.stress * 1.0) },
            { name: "Adrenal activation rate", value: Math.round(signals.stress * 0.95) },
          ],
        },
        {
          label: "Hypervigilance Index",
          value: Math.round((signals.stress + signals.drift) / 2),
          explanation: "Degree of over-alertness and scanning for threat — common in trauma and anxiety.",
          integers: [
            { name: "Threat scanning frequency", value: Math.round(signals.stress * 0.9) },
            { name: "Startle response amplification", value: Math.round(signals.drift * 0.85) },
            { name: "Environmental threat bias", value: Math.round((signals.stress + signals.drift) / 2) },
          ],
        },
        {
          label: "Trauma Trigger Load",
          value: Math.round(signals.stress * 0.95),
          explanation: "Volume of active triggers that can destabilize emotional regulation.",
          integers: [
            { name: "Active trigger count", value: Math.round(signals.stress * 1.0) },
            { name: "Trigger sensitivity level", value: Math.round(signals.stress * 0.95) },
            { name: "Intrusive recall frequency", value: Math.round(signals.stress * 0.9) },
          ],
        },
        {
          label: "Freeze Response Rate",
          value: Math.max(0, signals.stress - 20),
          explanation: "Tendency to freeze or shut down under high-stress or overwhelm conditions.",
          integers: [
            { name: "Immobility response freq", value: Math.max(0, signals.stress - 15) },
            { name: "Decision paralysis score", value: Math.max(0, signals.stress - 20) },
            { name: "Shutdown threshold", value: Math.max(0, signals.stress - 25) },
          ],
        },
      ],
    },
    {
      id: "sleep",
      title: "Sleep & Recovery Systems",
      count: 3,
      risk: 100 - signals.sleep,
      triggeredBy: [],
      metrics: [
        {
          label: "Sleep Quality Score",
          value: signals.sleep,
          explanation: "Overall restorative quality of sleep, impacting focus, mood, and decision-making.",
          integers: [
            { name: "Sleep duration consistency", value: Math.round(signals.sleep * 1.0) },
            { name: "Night interruptions", value: Math.max(0, signals.sleep - 10) },
            { name: "Sleep onset time", value: Math.round(signals.sleep * 0.92) },
            { name: "Wake stability", value: Math.round(signals.sleep * 0.95) },
            { name: "Fatigue carryover", value: Math.round(signals.sleep * 0.88) },
            { name: "REM cycle estimation", value: Math.round(signals.sleep * 0.9) },
            { name: "Screen exposure before sleep", value: Math.max(0, signals.sleep - 15) },
            { name: "Recovery response", value: Math.round(signals.sleep * 0.85) },
          ],
        },
        {
          label: "Recovery Efficiency",
          value: Math.round(signals.sleep * 0.9),
          explanation: "How effectively sleep translates into next-day cognitive and emotional restoration.",
          integers: [
            { name: "Morning alertness score", value: Math.round(signals.sleep * 0.92) },
            { name: "Post-sleep mood recovery", value: Math.round(signals.sleep * 0.88) },
            { name: "Cognitive restoration rate", value: Math.round(signals.sleep * 0.9) },
          ],
        },
        {
          label: "Circadian Disruption",
          value: Math.max(0, 100 - signals.sleep),
          explanation: "Degree of misalignment between biological clock and actual sleep/wake patterns.",
          integers: [
            { name: "Sleep schedule variance", value: Math.max(0, 100 - signals.sleep) },
            { name: "Phase shift index", value: Math.max(0, 95 - signals.sleep) },
            { name: "Circadian misalignment score", value: Math.max(0, 90 - signals.sleep) },
          ],
        },
      ],
    },
  ];
}
