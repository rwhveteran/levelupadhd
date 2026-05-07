import { useState } from "react";
import {
  BookOpen, Layers, Navigation, Compass, Brain, Target, Zap, Database,
  BarChart2, Clock, CheckCircle, AlertCircle, ChevronDown, ChevronUp,
  ArrowRight, Activity, FileText, TrendingUp, Users, Shield
} from "lucide-react";

const accent = "#38bdf8";
const accentDim = "rgba(56,189,248,0.12)";
const accentBorder = "rgba(56,189,248,0.22)";
const surface = "rgba(255,255,255,0.04)";
const surfaceBorder = "rgba(255,255,255,0.07)";
const bg = "#071c2f";
const textPrimary = "#f0f9ff";
const textSecondary = "#94a3b8";
const textDim = "#64748b";

function SectionLabel({ children }: { children: string }) {
  return (
    <div className="flex items-center gap-3 mb-8">
      <div className="h-px flex-1" style={{ background: surfaceBorder }} />
      <span className="text-xs font-bold tracking-[0.2em] uppercase px-3 py-1 rounded-full"
        style={{ background: accentDim, color: accent, border: `1px solid ${accentBorder}` }}>
        {children}
      </span>
      <div className="h-px flex-1" style={{ background: surfaceBorder }} />
    </div>
  );
}

function SectionHeading({ number, title }: { number: string; title: string }) {
  return (
    <div className="mb-6">
      <div className="text-xs font-bold tracking-[0.18em] uppercase mb-2" style={{ color: textDim }}>{number}</div>
      <h2 className="text-2xl md:text-3xl font-black" style={{ color: textPrimary }}>{title}</h2>
    </div>
  );
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl p-6 ${className}`} style={{ background: surface, border: `1px solid ${surfaceBorder}` }}>
      {children}
    </div>
  );
}

function LayerCard({ num, title, desc }: { num: string; title: string; desc: string }) {
  return (
    <div className="flex gap-4 p-5 rounded-2xl" style={{ background: surface, border: `1px solid ${surfaceBorder}` }}>
      <div className="flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center text-sm font-black"
        style={{ background: accentDim, color: accent, border: `1px solid ${accentBorder}` }}>
        {num}
      </div>
      <div>
        <div className="text-sm font-bold mb-1" style={{ color: textPrimary }}>{title}</div>
        <div className="text-sm leading-relaxed" style={{ color: textSecondary }}>{desc}</div>
      </div>
    </div>
  );
}

function FieldGroup({ title, fields }: { title: string; fields: string[] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-2xl overflow-hidden" style={{ border: `1px solid ${surfaceBorder}` }}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-4 text-left transition-colors"
        style={{ background: open ? accentDim : surface }}
      >
        <span className="text-sm font-bold" style={{ color: open ? accent : textPrimary }}>{title}</span>
        {open ? <ChevronUp size={16} style={{ color: accent }} /> : <ChevronDown size={16} style={{ color: textDim }} />}
      </button>
      {open && (
        <div className="px-6 py-4" style={{ background: "rgba(0,0,0,0.2)" }}>
          <div className="flex flex-wrap gap-2">
            {fields.map(f => (
              <span key={f} className="text-xs px-2 py-1 rounded-lg font-mono" style={{ background: "rgba(255,255,255,0.05)", color: textSecondary, border: `1px solid ${surfaceBorder}` }}>
                {f}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function ScoreRow({ label, values }: { label: string; values: string[] }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 py-4"
      style={{ borderBottom: `1px solid ${surfaceBorder}` }}>
      <div className="text-sm font-bold min-w-[220px]" style={{ color: textPrimary }}>{label}</div>
      <div className="flex flex-wrap gap-2">
        {values.map(v => (
          <span key={v} className="text-xs px-3 py-1 rounded-full font-semibold"
            style={{ background: accentDim, color: accent, border: `1px solid ${accentBorder}` }}>
            {v}
          </span>
        ))}
      </div>
    </div>
  );
}

function PhaseCard({ phase, title, items, active }: { phase: string; title: string; items: string[]; active?: boolean }) {
  return (
    <div className="rounded-2xl p-6" style={{
      background: active ? accentDim : surface,
      border: `1px solid ${active ? accentBorder : surfaceBorder}`
    }}>
      <div className="text-xs font-bold tracking-[0.15em] uppercase mb-2" style={{ color: active ? accent : textDim }}>{phase}</div>
      <div className="text-lg font-black mb-4" style={{ color: textPrimary }}>{title}</div>
      <ul className="space-y-2">
        {items.map(item => (
          <li key={item} className="flex items-start gap-2 text-sm" style={{ color: textSecondary }}>
            <CheckCircle size={13} className="flex-shrink-0 mt-0.5" style={{ color: active ? accent : textDim }} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function TableCard({ num, title, desc }: { num: string; title: string; desc: string }) {
  return (
    <div className="flex gap-4 p-5 rounded-2xl" style={{ background: surface, border: `1px solid ${surfaceBorder}` }}>
      <div className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black"
        style={{ background: "rgba(16,185,129,0.12)", color: "#34d399", border: "1px solid rgba(52,211,153,0.25)" }}>
        {num}
      </div>
      <div>
        <div className="text-xs font-bold mb-1 font-mono" style={{ color: "#34d399" }}>{title}</div>
        <div className="text-sm leading-relaxed" style={{ color: textSecondary }}>{desc}</div>
      </div>
    </div>
  );
}

export default function Instructions() {
  return (
    <div className="min-h-screen" style={{ background: bg }}>

      {/* HERO */}
      <section className="relative w-full min-h-[540px] overflow-hidden flex items-center">
        <div className="absolute inset-0"
          style={{ background: "linear-gradient(135deg, #071c2f 0%, #0c2d3e 55%, #0c3435 100%)" }} />
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 20% 60%, rgba(56,189,248,0.07) 0%, transparent 55%),
                            radial-gradient(circle at 80% 25%, rgba(0,229,255,0.05) 0%, transparent 50%)`
        }} />
        <div className="relative z-10 max-w-5xl mx-auto px-8 py-20 w-full">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #0ea5e9, #00e5ff)" }}>
              <BookOpen size={22} className="text-[#071c2f]" />
            </div>
            <span className="text-xs font-bold tracking-[0.2em] uppercase px-3 py-1 rounded-full"
              style={{ background: accentDim, color: accent, border: `1px solid ${accentBorder}` }}>
              Platform Guide
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl font-black mb-5 leading-[1.05]" style={{ color: textPrimary }}>
            ADHD Cognitive Engine
            <span className="block text-3xl md:text-4xl mt-2 font-bold"
              style={{ background: "linear-gradient(90deg, #38bdf8, #00e5ff)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Behavioral Intelligence Platform Guide
            </span>
          </h1>

          <p className="text-lg mb-10 max-w-2xl leading-relaxed" style={{ color: textSecondary }}>
            This platform is designed to turn real-time behavior into structured intelligence. It does not replace
            diagnosis or therapy. It creates a pre-clinical behavioral intelligence layer that captures live patterns,
            measures executive dysfunction, and supports better decision-making, treatment planning, and long-term
            outcome tracking.
          </p>

          <div className="flex flex-wrap gap-3">
            {[
              { icon: Brain, label: "Behavioral Intelligence" },
              { icon: Activity, label: "Real-Time Capture" },
              { icon: Target, label: "Action Conversion" },
              { icon: TrendingUp, label: "Pattern Analysis" },
              { icon: Database, label: "Structured Data" },
              { icon: FileText, label: "Clinical-Ready Reports" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 px-4 py-2 rounded-xl"
                style={{ background: surface, border: `1px solid ${surfaceBorder}` }}>
                <Icon size={14} style={{ color: accent }} />
                <span className="text-xs font-semibold" style={{ color: textSecondary }}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <div className="max-w-5xl mx-auto px-8 py-16 space-y-24">

        {/* SECTION 1 — What This Platform Does */}
        <section>
          <SectionLabel>Section 1</SectionLabel>
          <SectionHeading number="01" title="What This Platform Does" />
          <p className="text-base leading-relaxed mb-8 max-w-3xl" style={{ color: textSecondary }}>
            The ADHD Cognitive Engine is built to measure what standard systems often miss: the moment-to-moment breakdown
            between intention and execution. It captures thoughts, interruptions, urges, switching, delay patterns, and
            context in real time, then converts those signals into measurable insights.
          </p>
          <p className="text-sm font-semibold mb-6" style={{ color: textPrimary }}>
            This system is not just a note app, tracker, or coaching layer. Its goal is to answer five practical questions every day:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { q: "What happened?", icon: FileText },
              { q: "What caused it?", icon: AlertCircle },
              { q: "How much did it help or hurt?", icon: BarChart2 },
              { q: "What should happen next?", icon: ArrowRight },
              { q: "Is this improving over time?", icon: TrendingUp },
            ].map(({ q, icon: Icon }) => (
              <Card key={q} className="flex items-start gap-3">
                <Icon size={18} style={{ color: accent }} className="flex-shrink-0 mt-0.5" />
                <span className="text-sm font-semibold leading-snug" style={{ color: textPrimary }}>{q}</span>
              </Card>
            ))}
          </div>
          <div className="mt-6 p-5 rounded-2xl" style={{ background: accentDim, border: `1px solid ${accentBorder}` }}>
            <p className="text-sm font-bold text-center" style={{ color: accent }}>That is the behavioral intelligence engine.</p>
          </div>
        </section>

        {/* SECTION 2 — Core System Model */}
        <section>
          <SectionLabel>Section 2</SectionLabel>
          <SectionHeading number="02" title="Core System Model" />
          <p className="text-base leading-relaxed mb-8 max-w-3xl" style={{ color: textSecondary }}>
            The platform works through five connected layers:
          </p>
          <div className="space-y-3">
            <LayerCard num="1" title="Thought Capture"
              desc="Captures the thought, idea, reminder, worry, tangent, or interruption the moment it appears." />
            <LayerCard num="2" title="Context"
              desc="Records what the user was doing when the thought appeared, including task, environment, time block, mood, energy, and trigger." />
            <LayerCard num="3" title="Cognitive Impact"
              desc="Measures how that thought affected memory, focus, concentration, task initiation, task completion, emotional regulation, overload, and executive control." />
            <LayerCard num="4" title="Behavioral Outcome"
              desc="Determines whether the thought helped, distracted, interrupted, derailed, or converted into action." />
            <LayerCard num="5" title="Pattern Intelligence"
              desc="Detects repetition, high-value idea windows, drift patterns, avoidance loops, unresolved themes, and recurring disruption clusters." />
          </div>
        </section>

        {/* SECTION 3 — Product Navigation */}
        <section>
          <SectionLabel>Section 3</SectionLabel>
          <SectionHeading number="03" title="Product Navigation" />
          <p className="text-base leading-relaxed mb-8 max-w-3xl" style={{ color: textSecondary }}>
            The platform stays simple enough for daily use but powerful enough for deep pattern analysis.
          </p>
          <div className="mb-6">
            <div className="text-xs font-bold tracking-[0.15em] uppercase mb-4" style={{ color: textDim }}>Primary Navigation</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { icon: Zap, label: "Capture", desc: "The fastest entry point. Voice or text capture in one tap." },
                { icon: Clock, label: "Today", desc: "Daily command center showing current priorities, unresolved items, useful thoughts, and return-to-task prompts." },
                { icon: Target, label: "Focus", desc: "Task timer, distraction capture, interruption logging, and task recovery support." },
                { icon: BarChart2, label: "Insights", desc: "Behavioral pattern analysis, category trends, time-of-day drift, action conversion rates, and signal clustering." },
                { icon: Database, label: "Library", desc: "Searchable archive of thoughts, ideas, projects, recurring loops, and saved insights." },
              ].map(({ icon: Icon, label, desc }) => (
                <Card key={label}>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                      style={{ background: accentDim }}>
                      <Icon size={15} style={{ color: accent }} />
                    </div>
                    <span className="text-sm font-bold" style={{ color: textPrimary }}>{label}</span>
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: textSecondary }}>{desc}</p>
                </Card>
              ))}
            </div>
          </div>
          <div>
            <div className="text-xs font-bold tracking-[0.15em] uppercase mb-4" style={{ color: textDim }}>Secondary Pages</div>
            <div className="flex flex-wrap gap-2">
              {["Onboarding", "Weekly Review", "Pattern Alerts", "Reports", "Settings", "Data Export", "Goals", "Medication / Sleep / Energy Log", "Research Mode"].map(p => (
                <span key={p} className="text-xs px-3 py-1.5 rounded-xl font-medium"
                  style={{ background: surface, border: `1px solid ${surfaceBorder}`, color: textSecondary }}>
                  {p}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4 — The 4 Destinations Rule */}
        <section>
          <SectionLabel>Section 4</SectionLabel>
          <SectionHeading number="04" title="The Rule That Controls the Whole Platform" />
          <p className="text-base leading-relaxed mb-8 max-w-3xl" style={{ color: textSecondary }}>
            Every captured thought must go to one of four destinations. If it does not, the platform turns into a storage
            bin instead of an intelligence system. That one rule drives the capture flow, the action flow, and the review system.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Act", color: "#22c55e", bg: "rgba(34,197,94,0.1)", border: "rgba(34,197,94,0.25)" },
              { label: "Schedule", color: "#f59e0b", bg: "rgba(245,158,11,0.1)", border: "rgba(245,158,11,0.25)" },
              { label: "Store", color: "#38bdf8", bg: "rgba(56,189,248,0.1)", border: "rgba(56,189,248,0.25)" },
              { label: "Discard", color: "#f87171", bg: "rgba(248,113,113,0.1)", border: "rgba(248,113,113,0.25)" },
            ].map(({ label, color, bg: b, border }) => (
              <div key={label} className="text-center py-8 rounded-2xl"
                style={{ background: b, border: `2px solid ${border}` }}>
                <div className="text-2xl font-black" style={{ color }}>{label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 5 — What the Platform Captures */}
        <section>
          <SectionLabel>Section 5</SectionLabel>
          <SectionHeading number="05" title="What the Platform Captures" />
          <p className="text-base leading-relaxed mb-8 max-w-3xl" style={{ color: textSecondary }}>
            Every thought entry records more than just text. The platform captures the behavior around the thought, not merely the thought itself.
          </p>
          <div className="space-y-3">
            <FieldGroup title="Core Thought Fields" fields={[
              "timestamp", "local capture time", "raw thought text", "short title", "input type", "category",
              "subcategory", "source type", "significance rating", "usefulness rating", "urgency rating",
              "actionability rating", "emotional intensity", "cognitive load rating", "total thought score",
              "summary label", "notes", "recurring flag", "distraction flag", "task-aligned flag",
              "outcome status", "action conversion flag", "reviewed later flag"
            ]} />
            <FieldGroup title="Context Fields" fields={[
              "current activity", "current task", "location type", "social context", "device state",
              "time block", "day of week", "energy level", "stress level", "mood state", "trigger type",
              "sleep quality", "medication status", "environmental noise level"
            ]} />
            <FieldGroup title="Cognitive Impact Fields" fields={[
              "memory impact", "focus impact", "concentration impact", "task completion impact",
              "task initiation impact", "task switching impact", "mental clarity impact",
              "emotional regulation impact", "overwhelm impact", "working memory burden",
              "distraction intensity", "derailment risk", "productive value",
              "executive function support", "overall cognitive effect"
            ]} />
            <FieldGroup title="Behavioral Outcome Fields" fields={[
              "interruption level", "estimated time cost", "resumed original task", "resume delay",
              "led to completed task", "led to saved idea", "led to stress", "led to productive shift",
              "follow-up required", "review priority", "final outcome score", "user feedback", "AI assessment"
            ]} />
          </div>
        </section>

        {/* SECTION 5B — Standard Categories */}
        <section>
          <SectionLabel>Section 5B</SectionLabel>
          <SectionHeading number="05b" title="Standard Categories" />
          <p className="text-base leading-relaxed mb-8 max-w-3xl" style={{ color: textSecondary }}>
            The system uses consistent categories so behavior becomes measurable over time. A valuable idea and a
            destructive interruption can look similar in raw text, but they are not functionally the same.
          </p>
          <div className="flex flex-wrap gap-2">
            {[
              "Creative Idea", "Work Task", "Personal Task", "Reminder", "Worry / Anxiety Thought",
              "Problem Solving", "Goal Related", "Random Curiosity", "Distraction / Drift",
              "Conversation Follow-Up", "Business Opportunity", "Writing / Content Idea",
              "Emotional Reaction", "Planning Thought", "Memory Recall Trigger", "Avoidance Thought",
              "Hyperfocus Tangent", "Urgent Issue", "Long-Term Vision", "Repeating Mental Loop"
            ].map(c => (
              <span key={c} className="text-xs px-3 py-1.5 rounded-xl font-medium"
                style={{ background: surface, border: `1px solid ${surfaceBorder}`, color: textSecondary }}>
                {c}
              </span>
            ))}
          </div>
        </section>

        {/* SECTION 6 — Scoring Framework */}
        <section>
          <SectionLabel>Section 6</SectionLabel>
          <SectionHeading number="06" title="Scoring Framework" />
          <p className="text-base leading-relaxed mb-8 max-w-3xl" style={{ color: textSecondary }}>
            This platform needs more than simple high / medium / low labels. It scores each thought from several angles.
          </p>
          <Card>
            <ScoreRow label="A. Idea Significance Score" values={["Low", "Medium", "High", "Breakthrough"]} />
            <ScoreRow label="B. Functional Impact Score" values={["Helped Task", "Neutral", "Minor Distraction", "Major Distraction", "Full Derailment"]} />
            <ScoreRow label="C. Cognitive Load Score" values={["Light", "Moderate", "Heavy", "Overload"]} />
            <ScoreRow label="D. Actionability Score" values={["Act Now", "Schedule", "Store for Later", "Ignore"]} />
            <ScoreRow label="E. Total Thought Score" values={["Weighted composite score"]} />
            <ScoreRow label="F. Net Cognitive Impact Score" values={["Averaged across 7 executive dimensions"]} />
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 pt-4">
              <div className="text-sm font-bold min-w-[220px]" style={{ color: textPrimary }}>G. Behavioral Outcome Score</div>
              <div className="flex flex-wrap gap-2">
                {["Productive shift", "Task alignment", "Completion", "Derailment minutes", "Interruption severity", "Stress impact"].map(v => (
                  <span key={v} className="text-xs px-3 py-1 rounded-full font-semibold"
                    style={{ background: accentDim, color: accent, border: `1px solid ${accentBorder}` }}>
                    {v}
                  </span>
                ))}
              </div>
            </div>
          </Card>
        </section>

        {/* SECTION 7 — Database Structure */}
        <section>
          <SectionLabel>Section 7</SectionLabel>
          <SectionHeading number="07" title="Database Structure" />
          <p className="text-base leading-relaxed mb-8 max-w-3xl" style={{ color: textSecondary }}>
            This is the platform's working data model. Each table has a clear, single responsibility.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <TableCard num="1" title="thought_entries" desc="The heart of the system. Stores the captured thought and its first-level ratings." />
            <TableCard num="2" title="thought_categories" desc="Defines standard categories and keeps data structured." />
            <TableCard num="3" title="thought_context" desc="Explains what was happening when the thought appeared." />
            <TableCard num="4" title="thought_cognitive_impact" desc="Measures the effect of the thought on executive functioning." />
            <TableCard num="5" title="thought_outcomes" desc="Shows whether the thought helped, interrupted, derailed, or converted into a useful outcome." />
            <TableCard num="6" title="action_items" desc="Turns thought into task, reminder, project, note, follow-up, or calendar entry." />
            <TableCard num="7" title="pattern_signals" desc="Detects recurring system behaviors such as repeated distraction, high-value idea windows, or stress-triggered drift." />
            <TableCard num="8" title="recurring_thought_clusters" desc="Groups similar unresolved, repetitive, or productive thought patterns." />
            <TableCard num="9" title="daily_thought_stats" desc="Supports dashboards and same-day review." />
            <TableCard num="10" title="weekly_behavior_reports" desc="Supports trend analysis, coaching reports, and clinician-ready summaries." />
          </div>
          <div className="mt-6">
            <div className="text-xs font-bold tracking-[0.15em] uppercase mb-4" style={{ color: textDim }}>Additional Core Objects</div>
            <div className="flex flex-wrap gap-2">
              {["User", "DailySession", "FocusSession", "Goal", "MoodEnergyState", "ResearchConsent"].map(o => (
                <span key={o} className="text-xs px-3 py-1.5 rounded-lg font-mono font-medium"
                  style={{ background: "rgba(52,211,153,0.08)", border: "1px solid rgba(52,211,153,0.18)", color: "#34d399" }}>
                  {o}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 8 — Reporting */}
        <section>
          <SectionLabel>Section 8</SectionLabel>
          <SectionHeading number="08" title="Reporting and Intelligence Layer" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <div className="flex items-center gap-2 mb-5">
                <Clock size={16} style={{ color: accent }} />
                <div className="text-sm font-bold" style={{ color: textPrimary }}>Daily Summary</div>
              </div>
              <ul className="space-y-2">
                {[
                  "Total thoughts logged",
                  "High-value thoughts",
                  "Distraction count",
                  "Recurring thought count",
                  "Action conversion count",
                  "Completed actions",
                  "Derailment minutes",
                  "Focus impact average",
                  "Memory impact average",
                  "Concentration impact average",
                  "Task completion impact average",
                  "Day quality score",
                ].map(item => (
                  <li key={item} className="flex items-start gap-2 text-sm" style={{ color: textSecondary }}>
                    <div className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ background: accent }} />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
            <Card>
              <div className="flex items-center gap-2 mb-5">
                <TrendingUp size={16} style={{ color: "#34d399" }} />
                <div className="text-sm font-bold" style={{ color: textPrimary }}>Weekly Report</div>
              </div>
              <ul className="space-y-2">
                {[
                  "Total thoughts",
                  "Top categories",
                  "Top high-value patterns",
                  "Top distraction patterns",
                  "Strongest time windows",
                  "Weakest time windows",
                  "Action conversion rate",
                  "Completion rate",
                  "Dominant trigger",
                  "Biggest behavioral risk",
                  "Strongest cognitive window",
                  "AI recommendation",
                ].map(item => (
                  <li key={item} className="flex items-start gap-2 text-sm" style={{ color: textSecondary }}>
                    <div className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ background: "#34d399" }} />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </section>

        {/* SECTION 9 — Build Phases */}
        <section>
          <SectionLabel>Section 9</SectionLabel>
          <SectionHeading number="09" title="Build Phases" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <PhaseCard
              phase="Stage 1 — MVP"
              title="Foundation"
              active
              items={[
                "Capture",
                "Categorization",
                "Context logging",
                "Action conversion",
                "Simple stats",
                "Daily review",
              ]}
            />
            <PhaseCard
              phase="Stage 2 — Smart Engine"
              title="Intelligence Layer"
              items={[
                "Pattern rules",
                "Derailment scoring",
                "Task alignment scoring",
                "Recurring thought detection",
                "Weekly reporting",
              ]}
            />
            <PhaseCard
              phase="Stage 3 — Platform"
              title="Behavioral Intelligence"
              items={[
                "AI summaries",
                "Predictive alerts",
                "Focus recovery suggestions",
                "Therapist / coach exports",
                "Research dashboard",
                "Cohort analytics",
              ]}
            />
          </div>
        </section>

        {/* SECTION 10 — Why This Platform Is Different */}
        <section>
          <SectionLabel>Section 10</SectionLabel>
          <SectionHeading number="10" title="Why This Platform Is Different" />
          <p className="text-base leading-relaxed mb-8 max-w-3xl" style={{ color: textSecondary }}>
            Most ADHD systems rely on retrospective recall, checklists, coaching notes, or session-based reporting.
            This system captures live behavior, tags context, measures cognitive effect, and connects the moment of
            thought to real-world outcome.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {[
              "What the user thought",
              "When it helped",
              "When it hurt",
              "What it interrupted",
              "What action came from it",
              "Whether the same pattern keeps repeating",
              "Whether daily functioning is improving over time",
            ].map(item => (
              <div key={item} className="flex items-start gap-3 p-4 rounded-xl"
                style={{ background: surface, border: `1px solid ${surfaceBorder}` }}>
                <CheckCircle size={15} style={{ color: accent }} className="flex-shrink-0 mt-0.5" />
                <span className="text-sm" style={{ color: textPrimary }}>It can say — <span style={{ color: accent }}>{item}</span></span>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 11 — Platform Language */}
        <section>
          <SectionLabel>Section 11</SectionLabel>
          <SectionHeading number="11" title="Platform Language" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <div className="flex items-center gap-2 mb-5">
                <CheckCircle size={16} style={{ color: "#22c55e" }} />
                <div className="text-sm font-bold" style={{ color: "#22c55e" }}>Use These Terms</div>
              </div>
              <ul className="space-y-2">
                {[
                  "Behavioral Intelligence Engine",
                  "Real-Time Thought Capture",
                  "Action Conversion System",
                  "Pattern-Based ADHD Support",
                  "Measurable Behavior Insights",
                  "Executive Function Support System",
                  "Cognitive Offloading Platform",
                ].map(t => (
                  <li key={t} className="flex items-start gap-2 text-sm" style={{ color: textSecondary }}>
                    <div className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ background: "#22c55e" }} />
                    {t}
                  </li>
                ))}
              </ul>
            </Card>
            <Card>
              <div className="flex items-center gap-2 mb-5">
                <AlertCircle size={16} style={{ color: "#f87171" }} />
                <div className="text-sm font-bold" style={{ color: "#f87171" }}>Avoid These Terms</div>
              </div>
              <ul className="space-y-2">
                {[
                  "Cure",
                  "Clinically proven",
                  "Revolutionary",
                  "First ever",
                  "Neuroscience-backed — unless you can document exact support and evidence",
                ].map(t => (
                  <li key={t} className="flex items-start gap-2 text-sm" style={{ color: textSecondary }}>
                    <div className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ background: "#f87171" }} />
                    {t}
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </section>

        {/* BOTTOM LINE */}
        <section>
          <div className="rounded-3xl p-10 text-center" style={{ background: accentDim, border: `1px solid ${accentBorder}` }}>
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-6"
              style={{ background: "linear-gradient(135deg, #0ea5e9, #00e5ff)" }}>
              <Brain size={28} className="text-[#071c2f]" />
            </div>
            <div className="text-xs font-bold tracking-[0.2em] uppercase mb-4" style={{ color: accent }}>Bottom Line</div>
            <h3 className="text-2xl md:text-3xl font-black mb-5" style={{ color: textPrimary }}>
              This Platform Does Not Just Collect Thoughts
            </h3>
            <p className="text-base leading-relaxed max-w-2xl mx-auto mb-8" style={{ color: textSecondary }}>
              It measures behavior. It captures the moment an idea appears, records the environment around it, scores
              its value, tracks whether it supports or disrupts execution, and turns that information into reports,
              patterns, and actions that improve real-world functioning over time.
            </p>
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl"
              style={{ background: "linear-gradient(135deg, #0ea5e9, #0284c7)" }}>
              <Shield size={16} className="text-white" />
              <span className="text-sm font-bold text-white">That is the foundation of a behavioral intelligence engine.</span>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
