import React from "react";

const snapshotMetrics = [
  { label: "Total Thoughts Captured", value: "312" },
  { label: "High-Value Ideas", value: "64 (20.5%)" },
  { label: "Distraction Thoughts", value: "148 (47.4%)" },
  { label: "Action Conversion Rate", value: "22%" },
  { label: "Task Completion Rate", value: "14%" },
  { label: "Total Derailment Time", value: "11.6 hrs" },
  { label: "Focus Stability Score", value: "5.2 / 10" },
];

const keyFindings = [
  "High-value thinking occurs during low-structure periods.",
  "Most distractions occur during task initiation and admin work.",
  "63% of thoughts are misaligned with the current task.",
  "Only 18% of high-value ideas are acted on.",
  "Repeated thought loops detected in unfinished tasks.",
];

const cognitiveRows = [
  { func: "Memory", score: "+2.8", interpretation: "Strong idea retention when captured" },
  { func: "Focus", score: "-2.1", interpretation: "Frequent disruption" },
  { func: "Concentration", score: "-1.9", interpretation: "Moderate instability" },
  { func: "Task Initiation", score: "-3.4", interpretation: "Major weakness" },
  { func: "Task Completion", score: "-3.8", interpretation: "Severe drop-off" },
  { func: "Mental Clarity", score: "+1.2", interpretation: "Clear thinking during idea spikes" },
  { func: "Executive Function", score: "-3.1", interpretation: "System-level breakdown" },
];

const thoughtTypeDistribution = [
  { label: "Creative Ideas", value: "28%" },
  { label: "Task-Related", value: "19%" },
  { label: "Distraction / Drift", value: "34%" },
  { label: "Worry / Overthinking", value: "11%" },
  { label: "Planning / Strategy", value: "8%" },
];

const thoughtValueDistribution = [
  { label: "High Value", value: "20%" },
  { label: "Medium Value", value: "38%" },
  { label: "Low Value", value: "42%" },
];

const timePatterns = [
  { label: "Peak Idea Generation", value: "9 PM – 12 AM" },
  { label: "Peak Distraction Window", value: "1 PM – 3 PM" },
  { label: "Best Focus Window", value: "8 AM – 11 AM" },
];

const activityPatterns = [
  { activity: "Admin Tasks", impact: "High distraction trigger" },
  { activity: "Meetings", impact: "High idea generation" },
  { activity: "Phone Use", impact: "Major derailment" },
  { activity: "Focus Sessions", impact: "Improved execution" },
];

const executionMetrics = [
  { label: "Thoughts → Actions", value: "22%" },
  { label: "Actions → Completed", value: "14%" },
  { label: "High-Value Ideas → Completed", value: "9%" },
  { label: "Average Time Lost per Distraction", value: "7.2 min" },
  { label: "Total Lost Time (Weekly)", value: "11.6 hrs" },
];

const recurringLoops = [
  "unfinished projects",
  "delayed decisions",
  "unresolved tasks",
];

const adhdIndicators = [
  { label: "Task avoidance patterns", value: "HIGH" },
  { label: "Time blindness", value: "MODERATE" },
  { label: "Hyperfocus shifts", value: "HIGH" },
  { label: "Idea overflow", value: "HIGH" },
  { label: "Execution breakdown", value: "CRITICAL" },
];

const interventionTargets = [
  "Task Initiation",
  "Task Completion",
  "Distraction Control",
  "Thought-to-Action Conversion",
  "Cognitive Load Reduction",
];

const notTheProblem = [
  "Not intelligence",
  "Not motivation",
  "Not idea generation",
];

const coreInterventions = [
  {
    title: "Thought-to-Action System",
    text: "Convert ideas immediately into next steps.",
  },
  {
    title: "Task Initiation Protocol",
    text: "Use 1-step entry points and start-before-ready triggers.",
  },
  {
    title: "Distraction Interruption System",
    text: "Capture and return-to-task loop.",
  },
  {
    title: "Cognitive Load Offloading",
    text: "Reduce mental holding of tasks.",
  },
  {
    title: "Execution Tracking System",
    text: "Use daily completion metrics and trend review.",
  },
];

const modalities = [
  "Behavioral therapy strategies",
  "ADHD coaching",
  "Structured routines",
  "Environmental design",
  "Medication evaluation (if applicable)",
];

const treatmentPhases = [
  { phase: "Phase 1", title: "Awareness", text: "Track thoughts and patterns." },
  { phase: "Phase 2", title: "Stabilization", text: "Reduce distraction and overload." },
  { phase: "Phase 3", title: "Conversion", text: "Turn thoughts into action." },
  { phase: "Phase 4", title: "Optimization", text: "Improve execution rates." },
  { phase: "Phase 5", title: "Mastery", text: "Predict and control patterns." },
];

const progressMetrics = [
  "Distraction reduction %",
  "Action conversion increase %",
  "Task completion increase %",
  "Time recovered",
  "Cognitive stability score",
];

const exportIncludes = [
  "cognitive impact scores",
  "behavioral patterns",
  "outcome metrics",
  "intervention effectiveness",
  "longitudinal trends",
];

const useCases = [
  "therapist sessions",
  "coaching programs",
  "research studies",
  "treatment validation",
];

function SectionCard({
  title,
  eyebrow,
  children,
}: {
  title: string;
  eyebrow?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-cyan-900/40 bg-[#0a2135]/85 shadow-[0_12px_40px_rgba(0,0,0,0.28)]">
      <div className="border-b border-cyan-900/30 px-6 py-5">
        {eyebrow ? (
          <div className="mb-2 text-xs uppercase tracking-[0.22em] text-cyan-400/80">
            {eyebrow}
          </div>
        ) : null}
        <h2 className="text-2xl font-bold text-white">{title}</h2>
      </div>
      <div className="px-6 py-6">{children}</div>
    </section>
  );
}

function MetricBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-cyan-900/30 bg-[#102c45] p-4">
      <div className="text-xs uppercase tracking-wide text-cyan-300/70">{label}</div>
      <div className="mt-2 text-2xl font-bold text-white">{value}</div>
    </div>
  );
}

export default function PatientFindingsReport() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#071523] via-[#091b2d] to-[#06111d] text-white">
      <div className="mx-auto max-w-[1500px] px-8 py-8">
        <div className="mb-8 rounded-2xl border border-cyan-900/40 bg-[radial-gradient(circle_at_top_left,rgba(45,212,191,0.12),transparent_35%),linear-gradient(135deg,#0b2740,#081a2d)] px-8 py-8 shadow-[0_16px_50px_rgba(0,0,0,0.35)]">
          <div className="mb-3 text-xs uppercase tracking-[0.24em] text-cyan-400">
            Patient Findings Report
          </div>
          <h1 className="text-4xl font-bold tracking-tight">
            Behavioral Intelligence Summary &amp; Results
          </h1>
          <p className="mt-4 max-w-4xl text-lg leading-8 text-slate-300">
            Command-level output showing what is happening in this person's cognition and behavior,
            where executive breakdown is occurring, what strengths are present, and what to do next.
          </p>
        </div>

        <div className="space-y-8">
          <SectionCard title="Executive Summary" eyebrow="Behavioral Intelligence Snapshot">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
              {snapshotMetrics.map((item) => (
                <MetricBox key={item.label} label={item.label} value={item.value} />
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-3">
              <div className="rounded-xl border border-cyan-900/30 bg-[#102c45] p-5 xl:col-span-2">
                <div className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-300">
                  Key Findings
                </div>
                <ul className="space-y-3 text-slate-200">
                  {keyFindings.map((finding) => (
                    <li key={finding} className="flex gap-3">
                      <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-cyan-400" />
                      <span>{finding}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-6">
                <div className="rounded-xl border border-red-500/30 bg-[#3a1820]/70 p-5">
                  <div className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-red-300">
                    Primary Risk Indicator
                  </div>
                  <p className="text-slate-100">
                    User demonstrates high cognitive output but low execution conversion, indicating
                    executive function breakdown rather than lack of ability.
                  </p>
                </div>

                <div className="rounded-xl border border-emerald-500/30 bg-[#103027]/70 p-5">
                  <div className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-emerald-300">
                    Primary Strength Indicator
                  </div>
                  <p className="text-slate-100">
                    User shows above-average idea generation and creative problem-solving capacity.
                  </p>
                </div>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Cognitive Function Analysis" eyebrow="Cognitive Impact Breakdown">
            <div className="overflow-hidden rounded-xl border border-cyan-900/30">
              <table className="w-full border-collapse">
                <thead className="bg-[#12314d] text-left">
                  <tr>
                    <th className="px-4 py-3 text-sm font-semibold text-cyan-300">Function</th>
                    <th className="px-4 py-3 text-sm font-semibold text-cyan-300">Score</th>
                    <th className="px-4 py-3 text-sm font-semibold text-cyan-300">Interpretation</th>
                  </tr>
                </thead>
                <tbody>
                  {cognitiveRows.map((row, i) => (
                    <tr key={row.func} className={i % 2 === 0 ? "bg-[#0d253b]" : "bg-[#0a2135]"}>
                      <td className="px-4 py-3 text-slate-100">{row.func}</td>
                      <td className="px-4 py-3 font-bold text-cyan-300">{row.score}</td>
                      <td className="px-4 py-3 text-slate-300">{row.interpretation}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 rounded-xl border border-cyan-900/30 bg-[#102c45] p-5">
              <div className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-300">
                Cognitive Profile Summary
              </div>
              <p className="text-slate-200">
                User demonstrates strong cognitive generation, insight, and idea development, but
                significant impairment in executive execution systems, especially task initiation and
                completion.
              </p>
            </div>
          </SectionCard>

          <SectionCard title="Thought Analysis Engine Output" eyebrow="Thought Type + Value Distribution">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-xl border border-cyan-900/30 bg-[#102c45] p-5">
                <div className="mb-4 text-lg font-semibold text-white">Thought Type Distribution</div>
                <div className="space-y-3">
                  {thoughtTypeDistribution.map((item) => (
                    <div key={item.label} className="flex items-center justify-between rounded-lg bg-[#0b2740] px-4 py-3">
                      <span className="text-slate-200">{item.label}</span>
                      <span className="font-bold text-cyan-300">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-cyan-900/30 bg-[#102c45] p-5">
                <div className="mb-4 text-lg font-semibold text-white">Thought Value Analysis</div>
                <div className="space-y-3">
                  {thoughtValueDistribution.map((item) => (
                    <div key={item.label} className="flex items-center justify-between rounded-lg bg-[#0b2740] px-4 py-3">
                      <span className="text-slate-200">{item.label}</span>
                      <span className="font-bold text-cyan-300">{item.value}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-lg border border-cyan-900/30 bg-[#0b2740] p-4">
                  <div className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-300">
                    Insight
                  </div>
                  <p className="text-slate-200">
                    High-value thoughts are being generated at a healthy rate but are being diluted
                    by high distraction frequency.
                  </p>
                </div>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Contextual Pattern Analysis" eyebrow="Time + Activity Patterning">
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
              <div className="rounded-xl border border-cyan-900/30 bg-[#102c45] p-5">
                <div className="mb-4 text-lg font-semibold text-white">Time-Based Patterns</div>
                <div className="space-y-3">
                  {timePatterns.map((item) => (
                    <div key={item.label} className="flex items-center justify-between rounded-lg bg-[#0b2740] px-4 py-3">
                      <span className="text-slate-200">{item.label}</span>
                      <span className="font-bold text-cyan-300">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-cyan-900/30 bg-[#102c45] p-5">
                <div className="mb-4 text-lg font-semibold text-white">Activity-Based Patterns</div>
                <div className="overflow-hidden rounded-lg border border-cyan-900/30">
                  <table className="w-full border-collapse">
                    <thead className="bg-[#12314d] text-left">
                      <tr>
                        <th className="px-4 py-3 text-sm font-semibold text-cyan-300">Activity</th>
                        <th className="px-4 py-3 text-sm font-semibold text-cyan-300">Impact</th>
                      </tr>
                    </thead>
                    <tbody>
                      {activityPatterns.map((row, i) => (
                        <tr key={row.activity} className={i % 2 === 0 ? "bg-[#0d253b]" : "bg-[#0a2135]"}>
                          <td className="px-4 py-3 text-slate-100">{row.activity}</td>
                          <td className="px-4 py-3 text-slate-300">{row.impact}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-amber-500/30 bg-[#3a2b14]/60 p-5">
              <div className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-amber-300">
                Pattern Alert
              </div>
              <p className="text-slate-100">
                Distraction spikes occur during low-interest tasks, indicating task avoidance
                behavior rather than random distraction.
              </p>
            </div>
          </SectionCard>

          <SectionCard title="Behavioral Outcome Analysis" eyebrow="Execution + Time Loss">
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
              <div className="rounded-xl border border-cyan-900/30 bg-[#102c45] p-5 xl:col-span-2">
                <div className="mb-4 text-lg font-semibold text-white">Execution Metrics</div>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {executionMetrics.map((item) => (
                    <MetricBox key={item.label} label={item.label} value={item.value} />
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-cyan-900/30 bg-[#102c45] p-5">
                <div className="mb-4 text-lg font-semibold text-white">Recurring Thought Loops</div>
                <ul className="space-y-3 text-slate-200">
                  {recurringLoops.map((loop) => (
                    <li key={loop} className="flex gap-3">
                      <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-cyan-400" />
                      <span>{loop}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 rounded-lg border border-red-500/30 bg-[#3a1820]/60 p-4">
                  <div className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-red-300">
                    Critical Insight
                  </div>
                  <p className="text-slate-100">
                    Recurring thoughts indicate cognitive backlog and incomplete task loops, a key
                    driver of mental overload.
                  </p>
                </div>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="ADHD Pattern Detection" eyebrow="Behavioral Indicators Detected">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-5">
              {adhdIndicators.map((item) => (
                <div key={item.label} className="rounded-xl border border-cyan-900/30 bg-[#102c45] p-4">
                  <div className="text-sm text-slate-300">{item.label}</div>
                  <div className="mt-3 text-2xl font-bold text-cyan-300">{item.value}</div>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-xl border border-cyan-900/30 bg-[#102c45] p-5">
              <div className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-300">
                Interpretation
              </div>
              <p className="text-slate-200">
                User profile strongly aligns with executive function impairment patterns commonly
                observed in ADHD-related behavior models.
              </p>
            </div>
          </SectionCard>

          <SectionCard title="Treatment Target Identification" eyebrow="Primary Intervention Targets">
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
              <div className="rounded-xl border border-cyan-900/30 bg-[#102c45] p-5">
                <div className="mb-4 text-lg font-semibold text-white">Primary Targets</div>
                <ol className="space-y-3 text-slate-200">
                  {interventionTargets.map((target, index) => (
                    <li key={target} className="flex gap-4 rounded-lg bg-[#0b2740] px-4 py-3">
                      <span className="font-bold text-cyan-300">{index + 1}.</span>
                      <span>{target}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-xl border border-amber-500/30 bg-[#3a2b14]/60 p-5">
                <div className="mb-4 text-lg font-semibold text-white">What Not To Focus On</div>
                <ul className="space-y-3 text-slate-100">
                  {notTheProblem.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-amber-300" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-slate-200">
                  Those are not the problem. The problem is conversion, execution, and overload.
                </p>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Recommended Treatment Plan" eyebrow="Data-Driven Intervention Design">
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
              <div className="space-y-4">
                {coreInterventions.map((item) => (
                  <div key={item.title} className="rounded-xl border border-cyan-900/30 bg-[#102c45] p-5">
                    <div className="text-lg font-semibold text-white">{item.title}</div>
                    <p className="mt-2 text-slate-300">{item.text}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-cyan-900/30 bg-[#102c45] p-5">
                <div className="mb-4 text-lg font-semibold text-white">Suggested Modalities</div>
                <ul className="space-y-3 text-slate-200">
                  {modalities.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-cyan-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Behavioral Intelligence Treatment Model" eyebrow="New Program Design">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-5">
              {treatmentPhases.map((item) => (
                <div key={item.phase} className="rounded-xl border border-cyan-900/30 bg-[#102c45] p-5">
                  <div className="text-sm uppercase tracking-[0.18em] text-cyan-300">{item.phase}</div>
                  <div className="mt-2 text-xl font-bold text-white">{item.title}</div>
                  <p className="mt-3 text-slate-300">{item.text}</p>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Progress Tracking" eyebrow="Improvement Metrics">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-5">
              {progressMetrics.map((metric) => (
                <div key={metric} className="rounded-xl border border-cyan-900/30 bg-[#102c45] p-4 text-slate-200">
                  {metric}
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-xl border border-emerald-500/30 bg-[#103027]/60 p-5">
              <div className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-emerald-300">
                Example Progress Statement
              </div>
              <p className="text-slate-100">
                Over 30 days, distraction-related derailment decreased by 32%, and task completion
                increased by 18%, indicating improved executive function performance.
              </p>
            </div>
          </SectionCard>

          <SectionCard title="Clinical / Research Export Mode" eyebrow="Serious Use Cases">
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
              <div className="rounded-xl border border-cyan-900/30 bg-[#102c45] p-5">
                <div className="mb-4 text-lg font-semibold text-white">Export Includes</div>
                <ul className="space-y-3 text-slate-200">
                  {exportIncludes.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-cyan-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-cyan-900/30 bg-[#102c45] p-5">
                <div className="mb-4 text-lg font-semibold text-white">Use Cases</div>
                <ul className="space-y-3 text-slate-200">
                  {useCases.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-cyan-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Final Summary" eyebrow="Behavioral Intelligence Conclusion">
            <div className="space-y-6">
              <div className="rounded-xl border border-cyan-900/30 bg-[#102c45] p-5">
                <p className="text-lg leading-8 text-slate-100">
                  User demonstrates high cognitive output with significant executive execution
                  impairment. The primary opportunity lies in converting thought generation into
                  structured action while reducing task-avoidance-driven distraction patterns.
                  Intervention should focus on execution systems rather than cognitive capacity.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
                <div className="rounded-xl border border-cyan-900/30 bg-[#102c45] p-5">
                  <div className="mb-4 text-lg font-semibold text-white">Why This Is a Game Changer</div>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="rounded-lg bg-[#0b2740] p-4">
                      <div className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-slate-300">
                        Traditional Support Systems
                      </div>
                      <ul className="space-y-2 text-slate-200">
                        <li>rely on coaching</li>
                        <li>rely on observation</li>
                        <li>rely on subjective reporting</li>
                      </ul>
                    </div>
                    <div className="rounded-lg bg-[#0b2740] p-4">
                      <div className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-300">
                        Behavioral Intelligence Engine
                      </div>
                      <ul className="space-y-2 text-slate-200">
                        <li>measures behavior in real time</li>
                        <li>quantifies cognitive impact</li>
                        <li>tracks outcomes</li>
                        <li>identifies patterns automatically</li>
                        <li>adjusts intervention dynamically</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-amber-500/30 bg-[#3a2b14]/60 p-5">
                  <div className="mb-4 text-lg font-semibold text-white">The One Thing That Makes This Work</div>
                  <p className="text-slate-100">
                    The system must clearly show:
                  </p>
                  <div className="mt-4 rounded-lg bg-[#251d0f] p-4 text-lg font-semibold text-amber-300">
                    what happened &rarr; why it happened &rarr; what to do next &rarr; and whether it worked
                  </div>
                </div>
              </div>
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
