import PaginatedAccordion from "../components/PaginatedAccordion";

const data = [
  {
    title: "Attention & Focus Systems",
    items: [
      { title: "Sustained Attention Duration", description: "Measures the length of time an individual can maintain focused attention on a single task without involuntary redirection.", value: 87, tags: ["attention", "core"] },
      { title: "Selective Attention Filter", description: "Capacity to isolate relevant stimuli while suppressing competing sensory or cognitive input.", value: 72, tags: ["attention", "filter"] },
      { title: "Divided Attention Capacity", description: "Ability to manage and process two or more simultaneous information streams without significant performance degradation.", value: 61, tags: ["attention", "multitask"] },
      { title: "Attentional Blink Window", description: "Time gap following a detected target during which a second stimulus is frequently missed in rapid serial visual presentation.", value: 540, tags: ["attention", "temporal"] },
      { title: "Distraction Intrusion Rate", description: "Frequency at which off-task stimuli successfully interrupt active task processing per unit of engagement time.", value: 14, tags: ["attention", "interference"] },
      { title: "Re-engagement Latency", description: "Time required to return to a primary task following an unplanned attentional interruption.", value: 23, tags: ["attention", "recovery"] },
    ],
  },
  {
    title: "Executive Function Layer",
    items: [
      { title: "Task Initiation Index", description: "Measures the ease and speed with which an individual begins a planned task relative to the scheduled or intended start time.", value: 55, tags: ["executive", "initiation"] },
      { title: "Goal Maintenance Stability", description: "Ability to hold a goal representation active in working memory while managing sub-tasks and distractions.", value: 68, tags: ["executive", "working-memory"] },
      { title: "Inhibitory Control Strength", description: "Capacity to suppress prepotent or automatic responses in favor of goal-directed behavior.", value: 73, tags: ["executive", "inhibition"] },
      { title: "Cognitive Flexibility Score", description: "Speed and accuracy of mental set-shifting between different rules, strategies, or response patterns.", value: 66, tags: ["executive", "flexibility"] },
      { title: "Planning Depth Metric", description: "Number of future steps an individual reliably considers and organizes before beginning execution of a multi-stage task.", value: 4, tags: ["executive", "planning"] },
      { title: "Error Monitoring Sensitivity", description: "Accuracy and speed of detecting performance errors relative to expected outcome during ongoing task execution.", value: 79, tags: ["executive", "monitoring"] },
      { title: "Response Inhibition Threshold", description: "Minimum signal strength required to successfully halt an already-initiated motor or cognitive response.", value: 44, tags: ["executive", "inhibition"] },
    ],
  },
  {
    title: "Working Memory Architecture",
    items: [
      { title: "Phonological Loop Capacity", description: "Maximum number of verbal or phonemic units that can be held and rehearsed simultaneously in short-term verbal storage.", value: 6, tags: ["memory", "verbal"] },
      { title: "Visuospatial Sketchpad Load", description: "Capacity of the spatial-visual buffer for retaining and manipulating image-based or positional information.", value: 5, tags: ["memory", "spatial"] },
      { title: "Central Executive Load", description: "Degree of active cognitive resource allocation required to manage and coordinate competing memory subsystems.", value: 81, tags: ["memory", "executive"] },
      { title: "Working Memory Refresh Rate", description: "Speed at which outdated or irrelevant information is cleared and replaced with current task-relevant content.", value: 390, tags: ["memory", "update"] },
      { title: "Interference Resistance Index", description: "Resilience of working memory contents against displacement or corruption by competing information during active retention.", value: 62, tags: ["memory", "resistance"] },
      { title: "Episodic Buffer Integration", description: "Ability to bind together information from different modalities and time points into a coherent episode or context.", value: 70, tags: ["memory", "binding"] },
    ],
  },
  {
    title: "Behavioral Regulation Markers",
    items: [
      { title: "Impulse Control Rating", description: "Quantified tendency to delay or override immediate reward-seeking or reactive behavior in favor of longer-term outcomes.", value: 58, tags: ["behavior", "impulse"] },
      { title: "Frustration Tolerance Threshold", description: "Point at which accumulating negative affect from setbacks or delays begins to impair decision quality or task engagement.", value: 47, tags: ["behavior", "emotional"] },
      { title: "Reward Delay Tolerance", description: "Ability to maintain motivation and effort when rewards are deferred or contingent on extended performance chains.", value: 51, tags: ["behavior", "reward"] },
      { title: "Task Persistence Score", description: "Likelihood of continuing engagement with a challenging task when progress is slow, blocked, or ambiguous.", value: 63, tags: ["behavior", "persistence"] },
      { title: "Behavioral Activation Level", description: "Baseline drive to initiate and sustain approach behavior toward goals, separate from emotional valence.", value: 72, tags: ["behavior", "activation"] },
      { title: "Novelty Seeking Index", description: "Tendency to pursue new stimuli, environments, or experiences at the cost of sustained engagement with existing obligations.", value: 84, tags: ["behavior", "novelty"] },
    ],
  },
  {
    title: "Pattern Recognition Engine",
    items: [
      { title: "Signal Detection Accuracy", description: "Percentage of meaningful patterns correctly identified relative to total patterns present across a structured stimulus set.", value: 91, tags: ["pattern", "accuracy"] },
      { title: "False Positive Rate", description: "Frequency of incorrectly classifying noise or irrelevant data as a meaningful signal during pattern scanning.", value: 9, tags: ["pattern", "error"] },
      { title: "Pattern Abstraction Level", description: "Capacity to identify structural relationships across instances at varying levels of detail and conceptual distance.", value: 77, tags: ["pattern", "abstraction"] },
      { title: "Cross-Domain Transfer Score", description: "Ability to apply a learned pattern framework to a structurally similar but superficially different domain.", value: 69, tags: ["pattern", "transfer"] },
      { title: "Temporal Pattern Sensitivity", description: "Detection accuracy for patterns that unfold over time rather than appearing simultaneously in a single frame.", value: 74, tags: ["pattern", "temporal"] },
    ],
  },
  {
    title: "Processing Speed Metrics",
    items: [
      { title: "Simple Reaction Time", description: "Baseline latency from stimulus onset to correct motor response under single-stimulus, no-choice conditions.", value: 228, tags: ["speed", "baseline"] },
      { title: "Choice Reaction Time", description: "Response latency when the correct action must be selected from two or more possible options based on stimulus identity.", value: 341, tags: ["speed", "decision"] },
      { title: "Cognitive Processing Rate", description: "Units of information processed per second during active cognitive engagement under standardized load conditions.", value: 89, tags: ["speed", "throughput"] },
      { title: "Neural Conduction Velocity", description: "Estimated speed of signal propagation along primary cortical pathways, inferred from psychophysical response patterns.", value: 62, tags: ["speed", "neural"] },
      { title: "Processing Bottleneck Index", description: "Degree to which a single-channel limitation in information flow constrains dual-task performance under time pressure.", value: 38, tags: ["speed", "bottleneck"] },
      { title: "Cognitive Load Threshold", description: "Maximum information density at which processing accuracy is maintained before performance degradation onset.", value: 7, tags: ["speed", "load"] },
    ],
  },
];

export default function CoreFramework() {
  return (
    <div className="min-h-screen bg-[#070f1e]">
      <div className="px-6 pt-8 pb-2">
        <h1 className="text-2xl font-bold text-white mb-1">Core Intelligence Framework</h1>
        <p className="text-sm text-gray-400">
          The foundational intelligence layer governing behavioral scoring and pattern recognition across the system.
        </p>
        <div className="mt-4 flex gap-4 text-xs text-gray-500 border-t border-white/5 pt-4">
          <span><span className="text-white font-mono">{data.reduce((a, c) => a + c.items.length, 0)}</span> total markers</span>
          <span><span className="text-white font-mono">{data.length}</span> categories</span>
          <span><span className="text-white font-mono">25</span> per page</span>
        </div>
      </div>
      <PaginatedAccordion data={data} />
    </div>
  );
}
