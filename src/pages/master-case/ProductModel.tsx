import MasterHero from "../../public/components/MasterHero";

const tiers = [
  {
    name: "Behavioral Tracker",
    price: "Free",
    target: "Anyone newly diagnosed or exploring ADHD self-management",
    features: [
      "Marker logging (25 markers)",
      "Daily behavioral score",
      "Basic pattern detection",
      "7-day trend view",
      "Thought capture (10/day)",
    ],
    cta: "Entry Point",
    highlight: false,
  },
  {
    name: "Intelligence Pro",
    price: "$19/mo",
    target: "Adults with ADHD who are serious about behavioral change",
    features: [
      "Full 135-marker library",
      "All 9 behavioral domains",
      "Advanced pattern engine",
      "30/60/90-day trends",
      "PDF reports",
      "Behavior Engine (real-time)",
      "Engine Weight insights",
      "Unlimited thought capture",
    ],
    cta: "Core Product",
    highlight: true,
  },
  {
    name: "Case Study Package",
    price: "$49/mo",
    target: "Coaches, therapists, and ADHD professionals working with clients",
    features: [
      "All Pro features",
      "Multi-client management",
      "Session comparison tools",
      "Exportable clinical reports",
      "Pattern trend alerts",
      "Coach dashboard",
      "White-label option",
    ],
    cta: "Professional Tier",
    highlight: false,
  },
];

const roadmap = [
  { phase: "Phase 1", label: "Core Platform", status: "live", items: ["Marker system", "Behavior engine", "Pattern detection", "Scoring algorithm"] },
  { phase: "Phase 2", label: "Intelligence Layer", status: "in-progress", items: ["AI-assisted pattern summaries", "Predictive scoring", "Personalized interventions", "Weekly review engine"] },
  { phase: "Phase 3", label: "Ecosystem", status: "planned", items: ["Mobile app (iOS/Android)", "Wearable integrations", "Coach platform", "Research API"] },
  { phase: "Phase 4", label: "Scale", status: "planned", items: ["Enterprise licensing", "Healthcare integrations", "Clinical trial data pipeline", "White-label SDK"] },
];

const statusColor: Record<string, string> = {
  "live": "text-green-400 bg-green-900/20 border-green-800",
  "in-progress": "text-yellow-400 bg-yellow-900/20 border-yellow-800",
  "planned": "text-gray-400 bg-gray-900/20 border-gray-700",
};

export default function ProductModel() {
  return (
    <div className="p-8 max-w-5xl mx-auto">
      <MasterHero
        titleLines={["Product Model:", "From Case Study", "to Scalable Platform"]}
        subtitle="How a personal case study became the foundation of a scalable behavioral intelligence product. The engine, markers, and patterns built from 2+ years of research are now the core of the platform."
      />

      <div className="grid grid-cols-3 gap-4 mb-10">
        <div className="bg-[#0f1f35] border border-[#1a3a5c] rounded-xl p-5 text-center">
          <div className="text-3xl font-bold text-blue-400 mb-1">8.4M</div>
          <div className="text-sm text-gray-400">US Adults with ADHD</div>
        </div>
        <div className="bg-[#0f1f35] border border-[#1a3a5c] rounded-xl p-5 text-center">
          <div className="text-3xl font-bold text-green-400 mb-1">$13B</div>
          <div className="text-sm text-gray-400">ADHD Market Size (2024)</div>
        </div>
        <div className="bg-[#0f1f35] border border-[#1a3a5c] rounded-xl p-5 text-center">
          <div className="text-3xl font-bold text-orange-400 mb-1">&lt;1%</div>
          <div className="text-sm text-gray-400">Using Behavioral Tracking</div>
        </div>
      </div>

      <h2 className="text-xl font-semibold mb-5">Pricing Tiers</h2>
      <div className="grid grid-cols-3 gap-5 mb-10">
        {tiers.map((t) => (
          <div
            key={t.name}
            className={`rounded-xl p-6 border ${
              t.highlight
                ? "bg-blue-900/20 border-blue-600"
                : "bg-[#0a1628] border-[#1a3a5c]"
            }`}
          >
            {t.highlight && (
              <div className="text-xs text-blue-400 font-semibold uppercase tracking-wide mb-2">Most Popular</div>
            )}
            <h3 className="text-lg font-bold mb-1">{t.name}</h3>
            <div className="text-3xl font-black text-blue-400 mb-2">{t.price}</div>
            <p className="text-xs text-gray-500 mb-4 leading-relaxed">{t.target}</p>
            <ul className="space-y-2 mb-5">
              {t.features.map((f) => (
                <li key={f} className="text-xs text-gray-300 flex gap-2">
                  <span className="text-green-500">✓</span>{f}
                </li>
              ))}
            </ul>
            <div className={`text-xs font-semibold text-center py-2 px-4 rounded-lg ${
              t.highlight ? "bg-blue-600 text-white" : "bg-[#1a3a5c] text-gray-300"
            }`}>
              {t.cta}
            </div>
          </div>
        ))}
      </div>

      <h2 className="text-xl font-semibold mb-5">Product Roadmap</h2>
      <div className="grid grid-cols-2 gap-4">
        {roadmap.map((r) => (
          <div key={r.phase} className="bg-[#0a1628] border border-[#1a3a5c] rounded-xl p-5">
            <div className="flex items-center justify-between mb-3">
              <div>
                <span className="text-xs text-gray-500 font-mono mr-2">{r.phase}</span>
                <span className="font-semibold">{r.label}</span>
              </div>
              <span className={`text-xs font-semibold px-2 py-0.5 rounded border ${statusColor[r.status]}`}>
                {r.status}
              </span>
            </div>
            <ul className="space-y-1">
              {r.items.map((item) => (
                <li key={item} className="text-xs text-gray-400 flex gap-2">
                  <span className="text-blue-500">—</span>{item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
