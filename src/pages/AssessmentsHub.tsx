import { useNavigate } from "react-router-dom";
import { assessmentCategories } from "../data/assessmentCategories";

const categoryMeta: Record<string, { color: string; border: string; badge: string; eyebrow: string }> = {
  "Mental Health": {
    color: "text-cyan-300",
    border: "border-cyan-500/30",
    badge: "bg-cyan-900/40 text-cyan-300",
    eyebrow: "Core Clinical",
  },
  "ADHD & Executive Function": {
    color: "text-teal-300",
    border: "border-teal-500/30",
    badge: "bg-teal-900/40 text-teal-300",
    eyebrow: "Cognitive Systems",
  },
  "PTSD & Trauma": {
    color: "text-amber-300",
    border: "border-amber-500/30",
    badge: "bg-amber-900/40 text-amber-300",
    eyebrow: "Trauma & Stress",
  },
  "Substance Use": {
    color: "text-orange-300",
    border: "border-orange-500/30",
    badge: "bg-orange-900/40 text-orange-300",
    eyebrow: "Addiction & Recovery",
  },
  "Cognitive & Neurological": {
    color: "text-sky-300",
    border: "border-sky-500/30",
    badge: "bg-sky-900/40 text-sky-300",
    eyebrow: "Neuro Evaluation",
  },
  "Wellness & Life Balance": {
    color: "text-emerald-300",
    border: "border-emerald-500/30",
    badge: "bg-emerald-900/40 text-emerald-300",
    eyebrow: "Holistic Wellbeing",
  },
  "Functional Living": {
    color: "text-blue-300",
    border: "border-blue-500/30",
    badge: "bg-blue-900/40 text-blue-300",
    eyebrow: "Daily Functioning",
  },
  "Veteran Support & SDOH": {
    color: "text-red-300",
    border: "border-red-500/30",
    badge: "bg-red-900/40 text-red-300",
    eyebrow: "Social Determinants",
  },
};

const totalAssessments = assessmentCategories.reduce((sum, c) => sum + c.items.length, 0);

export default function AssessmentsHub() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#071523] via-[#091b2d] to-[#06111d] text-white">
      <div className="mx-auto max-w-[1400px] px-8 py-8">
        <div className="mb-8 rounded-2xl border border-cyan-900/40 bg-[radial-gradient(circle_at_top_left,rgba(45,212,191,0.10),transparent_40%),linear-gradient(135deg,#0b2740,#081a2d)] px-8 py-8 shadow-[0_16px_50px_rgba(0,0,0,0.35)]">
          <div className="mb-3 text-xs uppercase tracking-[0.24em] text-cyan-400">
            Behavioral Assessment System
          </div>
          <h1 className="text-4xl font-bold tracking-tight">
            Universal Assessment Hub
          </h1>
          <p className="mt-3 max-w-3xl text-lg leading-8 text-slate-300">
            {totalAssessments}+ clinical and behavioral assessment tools organized across{" "}
            {assessmentCategories.length} domains — structured evaluation, pattern detection, and
            outcome scoring.
          </p>

          <div className="mt-6 flex flex-wrap gap-4">
            <div className="rounded-xl border border-cyan-900/30 bg-[#0d2237] px-5 py-3">
              <div className="text-xs uppercase tracking-wide text-cyan-400/70">Total Tools</div>
              <div className="mt-1 text-2xl font-bold text-white">{totalAssessments}+</div>
            </div>
            <div className="rounded-xl border border-cyan-900/30 bg-[#0d2237] px-5 py-3">
              <div className="text-xs uppercase tracking-wide text-cyan-400/70">Domains</div>
              <div className="mt-1 text-2xl font-bold text-white">{assessmentCategories.length}</div>
            </div>
            <div className="rounded-xl border border-cyan-900/30 bg-[#0d2237] px-5 py-3">
              <div className="text-xs uppercase tracking-wide text-cyan-400/70">System</div>
              <div className="mt-1 text-2xl font-bold text-white">Live</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {assessmentCategories.map((category, i) => {
            const meta = categoryMeta[category.name] ?? categoryMeta["Mental Health"];
            return (
              <button
                key={i}
                onClick={() => navigate(`/assessments/${encodeURIComponent(category.name)}`)}
                className={`group rounded-2xl border bg-[#0a2135] p-6 text-left shadow-md transition-all duration-200 hover:-translate-y-1 hover:bg-[#0d2640] hover:shadow-xl ${meta.border}`}
              >
                <div className="mb-1 text-xs uppercase tracking-[0.2em] text-slate-500">
                  {meta.eyebrow}
                </div>
                <h2 className={`text-xl font-bold ${meta.color}`}>{category.name}</h2>

                <div className={`mt-2 inline-block rounded-full px-3 py-0.5 text-xs font-semibold ${meta.badge}`}>
                  {category.items.length} assessments
                </div>

                <div className="mt-4 space-y-1.5">
                  {category.items.slice(0, 4).map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm text-slate-400">
                      <span className={`h-1.5 w-1.5 flex-shrink-0 rounded-full ${meta.color.replace("text-", "bg-")}`} />
                      {item}
                    </div>
                  ))}
                  {category.items.length > 4 && (
                    <div className={`mt-2 text-sm font-medium ${meta.color}`}>
                      + {category.items.length - 4} more
                    </div>
                  )}
                </div>

                <div className={`mt-5 text-sm font-semibold transition-all group-hover:gap-2 ${meta.color} flex items-center gap-1`}>
                  View All
                  <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
