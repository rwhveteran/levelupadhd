import HeaderHero from "../public/components/HeaderHero";
import TopBar from "../public/components/TopBar";
import { MasterFeatureGrid } from "../public/components/MasterFeatureGrid";
import UltraSidebar from "../public/components/UltraSidebar";

export default function Home2() {
  return (
    <div className="min-h-screen bg-[#06122b] text-white font-sans flex">
      <UltraSidebar />
      <div className="flex-1 ml-[312px] overflow-y-auto bg-gradient-to-br from-[#06122b] via-[#0b1d4d] to-[#1e3a8a]">

      <TopBar />
      <HeaderHero />

      {/* SECTION 2: STAT BAR */}
      <div className="relative overflow-hidden px-12 py-6">
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a1f2e] via-[#151c2c] to-[#0a1628]" />
        <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-blue-500/60 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-blue-600/20 to-transparent" />
        <div className="relative flex justify-between gap-4">
          <StatBar icon={<LightningIcon />} title="Pay anyone, anywhere" subtitle="Save up to 1 day per week with automated payments." />
          <StatBar icon={<LightningIcon />} title="Get paid faster." subtitle="Boost cash flow and save time with automated receivables." />
          <StatBar icon={<LightningIcon />} title="Automate bookkeeping." subtitle="Save time and your books to-date with auto reconciliation." />
          <StatBar icon={<LightningIcon />} title="Access working capital." subtitle="Access pre-approved credit instantly, in your workflow." />
        </div>
      </div>

      {/* SECTION 3: MASTER FEATURE GRID */}
      <MasterFeatureGrid />

      {/* SECTION 5: ROADMAP */}
      <div className="bg-[#ede6d8] px-12 py-10">
        <p className="text-xs tracking-widest text-[#1a4a7a] uppercase mb-8">
          90-Day to 18-Month <span className="text-[#1a4a7a] font-bold">Behavioral Transformation Roadmap</span>
        </p>

        <div className="relative flex items-start justify-between">
          <div className="absolute top-5 left-0 right-0 h-0.5 bg-[#c8bfae] z-0" />

          {[
            {
              n: 1,
              title: "DIAGNOSE",
              time: "DAYS 1–30",
              text: "Behavioral Readiness Audit. Map highest-ROI capture and augmentation opportunities across all functions.",
            },
            {
              n: 2,
              title: "DEPLOY",
              time: "DAYS 31–90",
              text: "Launch 3–5 high-impact behavioral pilots. Build quick wins, prove ROI, generate internal momentum.",
            },
            {
              n: 3,
              title: "SCALE",
              time: "MONTHS 4–9",
              text: "Expand proven models system-wide. Establish governance, training programs & Center of Excellence.",
            },
            {
              n: 4,
              title: "LEAD",
              time: "MONTHS 10–18",
              text: "Embed intelligence into culture & strategy. Become the cognitive competitor your rivals fear.",
            },
          ].map((step) => (
            <div key={step.n} className="relative z-10 flex flex-col items-center text-center w-1/4 px-4 transition-all duration-300 transform hover:-translate-y-2 hover:scale-105">
              <div className="w-10 h-10 rounded-full gold-3d-icon flex items-center justify-center text-sm font-bold mb-4 text-amber-900">
                {step.n}
              </div>
              <h4 className="font-extrabold text-base mb-1 text-[#1a1a1a]">{step.title}</h4>
              <p className="text-xs text-[#1a4a7a] mb-2">{step.time}</p>
              <p className="text-xs text-[#5a4f40] leading-relaxed">{step.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 6: BOTTOM METRIC BAR */}
      <div className="border-t border-b border-[#c8bfae] bg-[#e8e0d0] px-12 py-8">
        <div className="flex justify-between divide-x divide-[#c8bfae]">
          <MetricBar value="35%" label="REDUCTION IN OPERATIONAL COSTS" source="McKinsey, 2024" />
          <MetricBar value="6×" label="ROI ON BEHAVIORAL WORKFORCE INVESTMENTS" source="Accenture, 2024" />
          <MetricBar value="72%" label="TOP TALENT PREFER SYSTEM-FORWARD ENVIRONMENTS" source="LinkedIn, 2026" />
          <MetricBar value="10×" label="FASTER ANALYSIS WITH STRUCTURED DECISION TOOLS" source="Deloitte, 2024" />
          <MetricBar value="$2.9T" label="BUSINESS VALUE CREATED BY BEHAVIORAL INTELLIGENCE IN 2026" source="Gartner, 2026" />
        </div>
      </div>

      {/* SECTION 7: FOOTER */}
      <div className="bg-[#ddd5c2] border-t border-[#c8bfae] px-12 py-5 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <p className="text-xs text-[#5a4f40]">smartthing.app</p>
          <p className="text-xs text-[#9a8f80]">·</p>
          <p className="text-xs text-[#5a4f40]">Behavioral Intelligence Framework · 2026</p>
        </div>
        <button className="bg-gradient-to-r from-[#2563eb] to-[#3b82f6] hover:from-[#3b82f6] hover:to-[#60a5fa] transition-all duration-300 text-white text-xs font-bold tracking-widest px-6 py-3 rounded shadow-[0_0_20px_rgba(59,130,246,0.4)]">
          SCHEDULE YOUR BEHAVIORAL ASSESSMENT
        </button>
        <div className="text-right">
          <p className="text-xs font-bold tracking-widest text-[#1a1a1a]">SMART THING</p>
          <p className="text-xs text-[#5a4f40]">BEHAVIORAL SYSTEMS</p>
        </div>
      </div>

      </div>
    </div>
  );
}


function LightningIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-white">
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
    </svg>
  );
}

function StatBar({ icon, title, subtitle }: { icon: React.ReactNode; title: string; subtitle: string }) {
  return (
    <div className="flex items-start gap-3 px-5 py-4 mx-2 first:ml-0 last:mr-0 rounded-xl bg-gradient-to-br from-teal-700/50 via-teal-800/40 to-blue-900/50 border border-teal-600/40 transition-all duration-300 hover:from-teal-600/60 hover:via-teal-700/50 hover:to-blue-800/60 hover:-translate-y-2 hover:scale-105 hover:shadow-lg hover:shadow-teal-500/25 cursor-pointer group">
      <div className="mt-1 flex-shrink-0">{icon}</div>
      <div>
        <p className="text-sm font-semibold text-white">{title}</p>
        <p className="text-xs text-gray-300 mt-1 leading-relaxed">{subtitle}</p>
      </div>
    </div>
  );
}

function MetricBar({ value, label, source }: { value: string; label: string; source: string }) {
  return (
    <div className="text-center px-6 first:pl-0 last:pr-0">
      <p className="text-3xl font-extrabold text-[#1a4a7a] mb-1">{value}</p>
      <p className="text-xs text-[#4a3f30] leading-tight uppercase tracking-wide mb-1">{label}</p>
      <p className="text-xs text-[#7a6e5f] italic">{source}</p>
    </div>
  );
}

