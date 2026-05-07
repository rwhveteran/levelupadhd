export interface NeuroMetric {
  label: string;
  value: number;
  dbKey: string;
}

export interface NeuroSystem {
  title: string;
  count: number;
  systemKey: string;
  alertThreshold: number;
  metrics: NeuroMetric[];
}

export const neuroSystems: NeuroSystem[] = [
  {
    title: "Attention & Focus Systems",
    count: 6,
    systemKey: "attention",
    alertThreshold: 65,
    metrics: [
      { label: "Sustained Attention", value: 61, dbKey: "sustained_attention" },
      { label: "Attention Drift", value: 54, dbKey: "attention_drift" },
      { label: "Re-engagement Speed", value: 47, dbKey: "reengagement_speed" },
      { label: "Task Switching", value: 68, dbKey: "task_switching" },
      { label: "Selective Attention", value: 52, dbKey: "selective_attention" },
      { label: "Vigilance Decay", value: 59, dbKey: "vigilance_decay" },
    ],
  },
  {
    title: "Emotional Regulation",
    count: 5,
    systemKey: "emotional",
    alertThreshold: 60,
    metrics: [
      { label: "Stress Load", value: 64, dbKey: "stress_load" },
      { label: "Mood Stability", value: 52, dbKey: "mood_stability" },
      { label: "Impulse Reactivity", value: 58, dbKey: "impulse_reactivity" },
      { label: "Recovery Time", value: 46, dbKey: "recovery_time" },
      { label: "Emotional Spike Freq", value: 71, dbKey: "emotional_spike_freq" },
    ],
  },
  {
    title: "Executive Function",
    count: 4,
    systemKey: "executive",
    alertThreshold: 55,
    metrics: [
      { label: "Task Initiation", value: 49, dbKey: "task_initiation" },
      { label: "Follow Through", value: 42, dbKey: "follow_through" },
      { label: "Planning Ability", value: 55, dbKey: "planning_ability" },
      { label: "Decision Speed", value: 60, dbKey: "decision_speed" },
    ],
  },
  {
    title: "Cognitive Load & Memory",
    count: 5,
    systemKey: "cognitive",
    alertThreshold: 65,
    metrics: [
      { label: "Working Memory Load", value: 73, dbKey: "working_memory_load" },
      { label: "Cognitive Fatigue", value: 66, dbKey: "cognitive_fatigue" },
      { label: "Processing Speed", value: 44, dbKey: "processing_speed" },
      { label: "Memory Retrieval", value: 51, dbKey: "memory_retrieval" },
      { label: "Cognitive Flexibility", value: 48, dbKey: "cognitive_flexibility" },
    ],
  },
  {
    title: "Behavioral Drift Patterns",
    count: 4,
    systemKey: "drift",
    alertThreshold: 55,
    metrics: [
      { label: "Avoidance Loop Freq", value: 62, dbKey: "avoidance_loop_freq" },
      { label: "Task Abandonment Rate", value: 57, dbKey: "task_abandonment_rate" },
      { label: "Loop Repetition Index", value: 39, dbKey: "loop_repetition_index" },
      { label: "Habit Loop Strength", value: 44, dbKey: "habit_loop_strength" },
    ],
  },
  {
    title: "Reward & Motivation Systems",
    count: 4,
    systemKey: "reward",
    alertThreshold: 60,
    metrics: [
      { label: "Dopamine Sensitivity", value: 55, dbKey: "dopamine_sensitivity" },
      { label: "Reward Prediction Error", value: 67, dbKey: "reward_prediction_error" },
      { label: "Motivation Baseline", value: 41, dbKey: "motivation_baseline" },
      { label: "Completion Drive", value: 38, dbKey: "completion_drive" },
    ],
  },
  {
    title: "Stress & Trauma Overlay",
    count: 4,
    systemKey: "stress",
    alertThreshold: 60,
    metrics: [
      { label: "Cortisol Baseline", value: 69, dbKey: "cortisol_baseline" },
      { label: "Hypervigilance Index", value: 74, dbKey: "hypervigilance_index" },
      { label: "Trauma Trigger Load", value: 63, dbKey: "trauma_trigger_load" },
      { label: "Freeze Response Rate", value: 45, dbKey: "freeze_response_rate" },
    ],
  },
  {
    title: "Sleep & Recovery Systems",
    count: 3,
    systemKey: "sleep",
    alertThreshold: 55,
    metrics: [
      { label: "Sleep Quality Score", value: 43, dbKey: "sleep_quality_score" },
      { label: "Recovery Efficiency", value: 37, dbKey: "recovery_efficiency" },
      { label: "Circadian Disruption", value: 58, dbKey: "circadian_disruption" },
    ],
  },
];
