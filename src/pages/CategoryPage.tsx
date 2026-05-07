import { useParams, useNavigate } from "react-router-dom";
import { ChevronLeft, ClipboardList } from "lucide-react";
import { assessmentCategories } from "../data/assessmentCategories";

const categoryColors: Record<string, { border: string; label: string; dot: string }> = {
  "Mental Health": { border: "border-cyan-500/30", label: "text-cyan-300", dot: "bg-cyan-400" },
  "ADHD & Executive Function": { border: "border-teal-500/30", label: "text-teal-300", dot: "bg-teal-400" },
  "PTSD & Trauma": { border: "border-amber-500/30", label: "text-amber-300", dot: "bg-amber-400" },
  "Substance Use": { border: "border-orange-500/30", label: "text-orange-300", dot: "bg-orange-400" },
  "Cognitive & Neurological": { border: "border-sky-500/30", label: "text-sky-300", dot: "bg-sky-400" },
  "Wellness & Life Balance": { border: "border-emerald-500/30", label: "text-emerald-300", dot: "bg-emerald-400" },
  "Functional Living": { border: "border-blue-500/30", label: "text-blue-300", dot: "bg-blue-400" },
  "Veteran Support & SDOH": { border: "border-red-500/30", label: "text-red-300", dot: "bg-red-400" },
};

export default function CategoryPage() {
  const { name } = useParams<{ name: string }>();
  const navigate = useNavigate();

  const category = assessmentCategories.find((c) => c.name === decodeURIComponent(name ?? ""));
  const colors = category ? (categoryColors[category.name] ?? categoryColors["Mental Health"]) : null;

  if (!category || !colors) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#071523] text-white">
        <div className="text-center">
          <p className="text-slate-400">Category not found.</p>
          <button
            onClick={() => navigate("/assessments")}
            className="mt-4 rounded-lg bg-cyan-700 px-5 py-2 text-sm font-medium text-white hover:bg-cyan-600"
          >
            Back to Assessments
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#071523] via-[#091b2d] to-[#06111d] text-white">
      <div className="mx-auto max-w-[1400px] px-8 py-8">
        <button
          onClick={() => navigate("/assessments")}
          className="mb-6 flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
        >
          <ChevronLeft size={16} />
          All Assessment Categories
        </button>

        <div className="mb-8 rounded-2xl border border-cyan-900/40 bg-[linear-gradient(135deg,#0b2740,#081a2d)] px-8 py-7 shadow-[0_16px_50px_rgba(0,0,0,0.35)]">
          <div className={`mb-2 text-xs uppercase tracking-[0.24em] ${colors.label}`}>
            Assessment Category
          </div>
          <h1 className="text-3xl font-bold tracking-tight">{category.name}</h1>
          <p className="mt-2 text-slate-400">
            {category.items.length} clinical assessment tools — structured evaluation and behavioral scoring
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {category.items.map((item, i) => (
            <div
              key={i}
              className={`group rounded-xl border bg-[#0a2135] p-5 shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${colors.border}`}
            >
              <div className="mb-3 flex items-start gap-3">
                <div className={`mt-1 h-2 w-2 flex-shrink-0 rounded-full ${colors.dot}`} />
                <h3 className={`text-base font-semibold ${colors.label}`}>{item}</h3>
              </div>
              <p className="mb-4 text-sm leading-relaxed text-slate-400">
                Clinical assessment tool for structured evaluation and behavioral scoring.
              </p>
              <button className="flex items-center gap-2 rounded-lg bg-[#102c45] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#163a58]">
                <ClipboardList size={14} />
                Start Assessment
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
