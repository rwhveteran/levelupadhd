import MasterHero from "../../public/components/MasterHero";

const layers = [
  {
    layer: "01",
    name: "Data Input Layer",
    color: "blue",
    components: [
      { name: "Marker Logging System", desc: "135 clinical markers across 9 ADHD domains, logged with intensity (1–10) and timestamp" },
      { name: "Thought Capture Engine", desc: "Freeform thought and idea capture with automatic categorization hooks" },
      { name: "Behavior Event Log", desc: "Manual and triggered behavioral event recording with context tagging" },
      { name: "Task Tracking Interface", desc: "Real-time task session monitoring with switch detection and focus scoring" },
    ],
  },
  {
    layer: "02",
    name: "Processing Layer",
    color: "orange",
    components: [
      { name: "Pattern Detection Engine", desc: "8-rule pattern algorithm that maps marker combinations to behavioral patterns" },
      { name: "Score Calculation Engine", desc: "Weighted scoring formula producing 0–100 behavioral health score" },
      { name: "Risk Classification System", desc: "Four-tier risk model (Low / Moderate / High / Severe) derived from score thresholds" },
      { name: "Weight Assignment Engine", desc: "Dynamic weighting based on input source reliability and recency" },
    ],
  },
  {
    layer: "03",
    name: "Output Layer",
    color: "green",
    components: [
      { name: "Real-Time Dashboard", desc: "Live score, pattern alerts, category breakdown, and weekly trend visualization" },
      { name: "Behavioral Reports", desc: "Exportable PDF summaries of session analysis and pattern findings" },
      { name: "Intervention Triggers", desc: "On-Hand 5 Actions system — contextual interventions fired by detected patterns" },
      { name: "Longitudinal Analysis", desc: "30/60/90-day trending, domain progression, and milestone tracking" },
    ],
  },
  {
    layer: "04",
    name: "Infrastructure Layer",
    color: "gray",
    components: [
      { name: "Supabase Database", desc: "PostgreSQL with Row Level Security — all user data isolated and encrypted" },
      { name: "React + Vite Frontend", desc: "TypeScript-based SPA with real-time state and component-level data binding" },
      { name: "Auth System", desc: "Supabase email/password authentication with session management" },
      { name: "Edge Functions", desc: "Serverless compute for secure API calls, AI integrations, and data processing" },
    ],
  },
];

const colorMap: Record<string, { border: string; text: string; dot: string }> = {
  blue: { border: "border-blue-700", text: "text-blue-400", dot: "bg-blue-500" },
  orange: { border: "border-orange-700", text: "text-orange-400", dot: "bg-orange-500" },
  green: { border: "border-green-700", text: "text-green-400", dot: "bg-green-500" },
  gray: { border: "border-gray-600", text: "text-gray-400", dot: "bg-gray-500" },
};

export default function SystemArchitecture() {
  return (
    <div className="p-8 max-w-5xl mx-auto">
      <MasterHero
        titleLines={["System Architecture:", "Understand the Engine,", "See How Everything Connects"]}
        subtitle="Technical blueprint of the behavioral intelligence platform. Four distinct layers handle data capture, processing, output, and infrastructure — each built specifically around ADHD behavioral requirements."
      />

      <div className="grid grid-cols-2 gap-4 mb-10">
        {[
          { label: "Total Data Tables", value: "8+" },
          { label: "Clinical Markers", value: "135" },
          { label: "Pattern Detection Rules", value: "8" },
          { label: "Engine Components", value: "16" },
        ].map((s) => (
          <div key={s.label} className="bg-[#0f1f35] border border-[#1a3a5c] rounded-xl p-5 text-center">
            <div className="text-3xl font-bold text-blue-400 mb-1">{s.value}</div>
            <div className="text-sm text-gray-400">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="space-y-6">
        {layers.map((l) => {
          const c = colorMap[l.color];
          return (
            <div key={l.layer} className={`border rounded-xl p-6 border-[#1a3a5c] bg-[#0a1628]`}>
              <div className="flex items-center gap-4 mb-5">
                <span className="text-4xl font-black text-[#1a3a5c]">{l.layer}</span>
                <div>
                  <h3 className={`text-lg font-bold ${c.text}`}>{l.name}</h3>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {l.components.map((comp) => (
                  <div key={comp.name} className={`border ${c.border} rounded-lg p-4 bg-[#0c1e33]`}>
                    <div className="flex items-center gap-2 mb-2">
                      <div className={`w-2 h-2 rounded-full ${c.dot}`} />
                      <span className="text-sm font-semibold">{comp.name}</span>
                    </div>
                    <p className="text-xs text-gray-500 leading-relaxed">{comp.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 bg-[#0a1628] border border-[#1a3a5c] rounded-xl p-6">
        <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-3">Design Principles</h2>
        <div className="grid grid-cols-3 gap-4">
          {[
            { title: "Data Isolation", desc: "All user data is row-level secured. No cross-user data access is possible." },
            { title: "No Third-Party AI Bias", desc: "Pattern detection is rule-based, not ML — ensuring consistency and auditability." },
            { title: "ADHD-Native UX", desc: "Every interface decision prioritizes low friction, fast capture, and minimal overwhelm." },
          ].map((p) => (
            <div key={p.title} className="bg-[#0f1f35] rounded-lg p-4">
              <div className="text-sm font-semibold mb-1">{p.title}</div>
              <div className="text-xs text-gray-500">{p.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
