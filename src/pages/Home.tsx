import { useState, useEffect } from "react";
import { Brain, Zap, Target, TrendingUp, Shield, Activity, ChevronRight, Play, ArrowRight } from "lucide-react";

/* ─────────────────────────────────────────
   HERO SECTION
───────────────────────────────────────── */
function HeroSection() {
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [progress, setProgress] = useState(0);

  const slides = [
    { title: "Real-Time ADHD Detection", text: "Identify cognitive drift, executive dysfunction, and behavioral breakdowns as they happen." },
    { title: "Behavioral Intelligence Engine", text: "Track over 1,000 behavioral markers across attention, emotion, and execution domains." },
    { title: "Precision Diagnosis Modeling", text: "Move beyond labels — map real functional impairment and disruption patterns." },
    { title: "Dynamic Treatment Planning", text: "Generate structured intervention pathways combining therapy, medication, and behavior change." },
    { title: "Clinical Decision Support", text: "Give providers real-time actionable intelligence, not static reports." },
    { title: "Long-Term Transformation Engine", text: "From stabilization to full behavioral restructuring and sustained recovery." },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
      setTyped("");
      setProgress(0);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const current = slides[index].title;
    let i = 0;
    const typing = setInterval(() => {
      setTyped(current.slice(0, i));
      i++;
      if (i > current.length) clearInterval(typing);
    }, 30);
    return () => clearInterval(typing);
  }, [index]);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((p) => (p >= 100 ? 0 : p + 2));
    }, 100);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full h-[480px] overflow-hidden">
      <video
        autoPlay muted loop playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-25 blur-[2px] scale-110"
        style={{ animation: "slowZoom 20s ease-in-out infinite alternate" }}
      >
        <source src="/videos/grid-bg.mp4" type="video/mp4" />
        <source src="/videos/neuro-bg.mp4" type="video/mp4" />
        <source src="/videos/brain-loop.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-gradient-to-r from-[#071c2f] via-[#0c2c3c] to-[#0f3d3c]" style={{ opacity: 0.95 }} />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#071c2f]/80" />

      {/* Subtle grid lines */}
      <div className="absolute inset-0 opacity-5"
        style={{ backgroundImage: "linear-gradient(#4fd1c5 1px, transparent 1px), linear-gradient(90deg, #4fd1c5 1px, transparent 1px)", backgroundSize: "60px 60px" }} />

      <div className="relative z-10 flex items-center justify-between h-full px-12 gap-8">

        {/* LEFT — Animated Timer + Slide Card */}
        <div className="flex items-center gap-8 flex-shrink-0">
          <div className="relative h-32 w-32 flex-shrink-0">
            <svg className="rotate-[-90deg] w-full h-full" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="42" stroke="#1e3a4a" strokeWidth="7" fill="none" />
              <circle cx="50" cy="50" r="42" stroke="#22d3ee" strokeWidth="7" fill="none"
                strokeDasharray={264} strokeDashoffset={264 - (progress / 100) * 264}
                strokeLinecap="round" style={{ filter: "drop-shadow(0 0 6px #22d3ee88)" }} />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-white text-xl font-bold leading-none">{Math.ceil((100 - progress) / 20)}</span>
              <span className="text-[#4fd1c5] text-xs mt-1">sec</span>
            </div>
          </div>

          <div className="w-[400px] rounded-2xl bg-[#0e3a3a]/80 backdrop-blur-md p-7 border border-[#1fb6c9]/25 shadow-xl">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 rounded-full bg-[#22d3ee] animate-pulse" />
              <span className="text-[#4fd1c5] text-xs tracking-widest uppercase font-semibold">Live Intelligence Feed</span>
            </div>
            <h3 className="text-[17px] font-bold text-[#4fd1c5] tracking-wide min-h-[28px]">{typed}<span className="animate-pulse">|</span></h3>
            <p className="mt-3 text-sm text-[#c7e3ec] leading-relaxed">{slides[index].text}</p>
            <div className="mt-5 flex gap-2">
              {slides.map((_, i) => (
                <div key={i} className={`h-1 rounded-full transition-all duration-300 ${i === index ? "w-6 bg-[#22d3ee]" : "w-2 bg-[#22d3ee]/30"}`} />
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT — Headline */}
        <div className="text-right max-w-xl">
          <div className="inline-flex items-center gap-2 text-xs text-[#4fd1c5] tracking-widest mb-4 border border-[#4fd1c5]/30 px-3 py-1.5 rounded-full bg-[#4fd1c5]/5">
            <div className="w-1.5 h-1.5 rounded-full bg-[#4fd1c5] animate-pulse" />
            BEHAVIORAL INTELLIGENCE COMMAND SYSTEM
          </div>

          <h1 className="text-5xl font-bold text-white leading-tight mb-5">
            Clinical Intelligence.<br />
            <span className="text-[#4fd1c5]">Real-World Precision.</span>
          </h1>

          <p className="text-[#c7e3ec] text-base leading-relaxed mb-6">
            A real-time platform for detecting, interpreting, and correcting ADHD-related
            behavioral patterns across clinical and real-world environments.
          </p>

          <div className="flex items-center justify-end gap-4">
            <button className="flex items-center gap-2 bg-[#22d3ee] hover:bg-[#06b6d4] text-[#071c2f] font-bold text-sm px-6 py-3 rounded-lg transition-all duration-200 hover:shadow-[0_0_24px_rgba(34,211,238,0.4)]">
              Launch Assessment <ChevronRight size={16} />
            </button>
            <button className="flex items-center gap-2 border border-[#4fd1c5]/40 text-[#4fd1c5] hover:bg-[#4fd1c5]/10 text-sm px-6 py-3 rounded-lg transition-all duration-200">
              <Play size={14} /> Watch Demo
            </button>
          </div>

          <div className="text-xs text-[#4fd1c5]/60 mt-5 tracking-widest">6 OF 6 MODULES ACTIVE</div>
        </div>
      </div>

      {/* Bottom border glow */}
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#22d3ee]/50 to-transparent" />
    </section>
  );
}

/* ─────────────────────────────────────────
   STAT BAR
───────────────────────────────────────── */
const stats = [
  { icon: <Activity size={18} />, value: "1,000+", label: "Behavioral Markers", sub: "Tracked in real time" },
  { icon: <Brain size={18} />, value: "29 Mo.", label: "Research Duration", sub: "Longitudinal case data" },
  { icon: <Target size={18} />, value: "6", label: "Active Modules", sub: "Fully integrated system" },
  { icon: <TrendingUp size={18} />, value: "94%", label: "Pattern Accuracy", sub: "Cross-validated signals" },
];

function StatBar() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-[#0a1e30] to-[#071828]">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#22d3ee]/40 to-transparent" />
      <div className="flex divide-x divide-[#1e3a4a]">
        {stats.map((s, i) => (
          <div key={i} className="flex-1 flex items-center gap-4 px-8 py-6 hover:bg-[#22d3ee]/5 transition-colors duration-200 cursor-default group">
            <div className="text-[#22d3ee] opacity-70 group-hover:opacity-100 transition-opacity">{s.icon}</div>
            <div>
              <div className="text-2xl font-bold text-white">{s.value}</div>
              <div className="text-xs text-[#4fd1c5] font-semibold tracking-wide">{s.label}</div>
              <div className="text-xs text-[#8ab8c8] mt-0.5">{s.sub}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#22d3ee]/20 to-transparent" />
    </div>
  );
}

/* ─────────────────────────────────────────
   INTELLIGENCE CARDS
───────────────────────────────────────── */
const cards = [
  { id: 1, subtitle: "MASTER CASE RESEARCH", title: "29-Month Master Case Research", description: "A first-of-its-kind research project capturing ADHD behavior in real-world conditions across clinical and home environments.", action: "Review case intelligence patterns", insight: "Built on real longitudinal behavioral tracking — not assumptions — establishing the first execution-based ADHD model." },
  { id: 2, subtitle: "CORE ENGINE MARKS", title: "Master List: 1,000 Engine Marks", description: "A structured library of behavioral markers defining executive function patterns, from initiation failure to emotional dysregulation.", action: "Explore behavioral signal architecture", insight: "Transforms vague symptoms into precise behavioral signals that can be measured, tracked, and optimized in real time." },
  { id: 3, subtitle: "30-DAY ASSESSMENT", title: "ADHD Assessment + Transformation", description: "A guided system combining assessment, intervention, and measurable improvement with daily behavioral feedback loops.", action: "Launch assessment protocol", insight: "Moves beyond diagnosis into structured behavior change with real-time performance feedback." },
  { id: 4, subtitle: "OUTCOME VALIDATION", title: "Outcome Validation", description: "Track measurable progress through completion rates and execution stability metrics tied to clinical benchmarks.", action: "Analyze outcome performance", insight: "Results validated with real performance metrics — not subjective clinician reporting or patient self-assessment." },
  { id: 5, subtitle: "INTAKE PROTOCOLS", title: "Innovative Intake + Assessment", description: "Replace subjective evaluation with structured behavioral data collected through intelligent intake workflows.", action: "Start intake analysis", insight: "Captures structured behavioral input from day one, eliminating guesswork and reducing intake time by 60%." },
  { id: 6, subtitle: "REAL-TIME ENGINE", title: "Behavioral Intelligence Engine", description: "Capture and analyze behavior continuously in real time, surfacing patterns before they become clinical incidents.", action: "View live signal processing", insight: "Tracks behavior as it happens — not after the fact — making this the only true real-time ADHD monitoring system." },
  { id: 7, subtitle: "TREATMENT EVOLUTION", title: "Dynamic Treatment Model", description: "Targeted interventions based on real behavioral breakdown points identified through the intelligence engine.", action: "Generate treatment pathway", insight: "Treatment evolves dynamically based on actual performance data — not static, one-size-fits-all care plans." },
  { id: 8, subtitle: "SYSTEM EFFECT", title: "The System Effect", description: "A self-improving model that strengthens execution patterns and builds long-term behavioral outcomes over time.", action: "View system impact analytics", insight: "The system compounds improvement — creating long-term behavioral stability through reinforcing feedback loops." },
];

function IntelligenceCardGrid() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section className="bg-[#071c2f] px-10 py-14">
      <div className="mb-10 flex items-end justify-between">
        <div>
          <div className="text-xs text-[#4fd1c5] tracking-widest uppercase mb-2">System Architecture</div>
          <h2 className="text-3xl font-bold text-white">Core Intelligence Modules</h2>
        </div>
        <button className="flex items-center gap-2 text-[#4fd1c5] text-sm hover:text-white transition-colors">
          View all modules <ArrowRight size={14} />
        </button>
      </div>

      <div className="grid grid-cols-4 gap-5">
        {cards.map((card) => {
          const isHovered = hovered === card.id;
          return (
            <div
              key={card.id}
              className="relative rounded-2xl overflow-hidden cursor-pointer"
              style={{ minHeight: "240px" }}
              onMouseEnter={() => setHovered(card.id)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Back face */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#0d4a47] to-[#083030] p-6 flex flex-col justify-between">
                <div>
                  <div className="text-[#22d3ee] text-xs tracking-widest uppercase font-bold mb-3">INTELLIGENCE INSIGHT</div>
                  <p className="text-[#c7e3ec] text-sm leading-relaxed">{card.insight}</p>
                </div>
                <div className="flex items-center gap-2 text-[#4fd1c5] text-sm font-semibold mt-4 hover:text-white transition-colors">
                  {card.action} <ArrowRight size={14} />
                </div>
              </div>

              {/* Front face */}
              <div
                className="absolute inset-0 transition-transform duration-500"
                style={{ transform: isHovered ? "translateY(-110%)" : "translateY(0)" }}
              >
                <div className="h-full bg-gradient-to-br from-[#1e5a6e] to-[#143f52] border border-[#2f6f86]/60 rounded-2xl p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs text-[#9fd3e0] uppercase tracking-wide font-semibold">{card.subtitle}</span>
                      <span className="text-xs text-[#4fd1c5]/50 font-mono">#{String(card.id).padStart(2, "0")}</span>
                    </div>
                    <h3 className="text-base font-bold text-white mb-3 leading-snug">{card.title}</h3>
                    <div className="h-px bg-white/10 mb-3" />
                    <p className="text-sm text-[#c7e3ec] leading-relaxed">{card.description}</p>
                  </div>
                  <div className="mt-4 text-[#9fd3e0] text-xs flex items-center gap-1 hover:text-white transition-colors">
                    Explore <ArrowRight size={12} />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────
   FEATURE SPOTLIGHT
───────────────────────────────────────── */
const features = [
  { icon: <Brain size={22} />, label: "Neuro-Signal Mapping", desc: "Map activation patterns across 7 core neurological systems simultaneously." },
  { icon: <Zap size={22} />, label: "Instant Pattern Detection", desc: "Identify behavioral disruption signals within 30 seconds of onset." },
  { icon: <Shield size={22} />, label: "Clinical-Grade Accuracy", desc: "Validated against DSM-5 diagnostic criteria with 94% signal precision." },
  { icon: <Target size={22} />, label: "Adaptive Intervention", desc: "Real-time recommendations that evolve with each behavioral data point." },
  { icon: <Activity size={22} />, label: "Live Execution Tracking", desc: "Monitor task initiation, sustaining, and completion in continuous cycles." },
  { icon: <TrendingUp size={22} />, label: "Compound Improvement", desc: "Track long-term behavioral restructuring with cumulative progress scoring." },
];

function FeatureSpotlight() {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-[#051522] py-16 px-10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="text-xs text-[#4fd1c5] tracking-widest uppercase mb-3">Platform Capabilities</div>
          <h2 className="text-3xl font-bold text-white">Built for Clinical Precision</h2>
          <p className="text-[#8ab8c8] mt-3 text-sm max-w-xl mx-auto leading-relaxed">
            Every module was designed from 29 months of real behavioral data, not theoretical frameworks.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {features.map((f, i) => (
            <div
              key={i}
              className={`p-6 rounded-2xl border cursor-pointer transition-all duration-300 ${
                active === i
                  ? "bg-[#0e3a3a] border-[#22d3ee]/40 shadow-[0_0_30px_rgba(34,211,238,0.1)]"
                  : "bg-[#0a1e30] border-[#1e3a4a] hover:border-[#22d3ee]/20"
              }`}
              onMouseEnter={() => setActive(i)}
            >
              <div className={`mb-4 transition-colors duration-300 ${active === i ? "text-[#22d3ee]" : "text-[#4fd1c5]/60"}`}>{f.icon}</div>
              <h3 className="text-white font-semibold text-sm mb-2">{f.label}</h3>
              <p className="text-[#8ab8c8] text-xs leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────
   ROADMAP
───────────────────────────────────────── */
const roadmapSteps = [
  { n: 1, title: "DIAGNOSE", time: "DAYS 1–30", text: "Behavioral Readiness Audit. Map highest-ROI capture and augmentation opportunities across all behavioral functions." },
  { n: 2, title: "DEPLOY", time: "DAYS 31–90", text: "Launch 3–5 high-impact behavioral pilots. Build quick wins, prove ROI, generate internal momentum." },
  { n: 3, title: "SCALE", time: "MONTHS 4–9", text: "Expand proven models system-wide. Establish governance, training programs and Center of Excellence." },
  { n: 4, title: "LEAD", time: "MONTHS 10–18", text: "Embed intelligence into culture and strategy. Become the cognitive competitor your rivals cannot match." },
];

function Roadmap() {
  return (
    <section className="bg-[#f4efe6] px-10 py-14">
      <div className="mb-10 text-center">
        <div className="text-xs text-[#1a4a7a] tracking-widest uppercase mb-2">Transformation Timeline</div>
        <h2 className="text-3xl font-bold text-[#1a1a1a]">90-Day to 18-Month Roadmap</h2>
        <p className="text-[#5a4f40] mt-2 text-sm">A structured path from behavioral chaos to clinical command.</p>
      </div>

      <div className="relative flex items-start justify-between max-w-5xl mx-auto">
        <div className="absolute top-5 left-8 right-8 h-0.5 bg-gradient-to-r from-amber-300 via-amber-400 to-amber-300 z-0" />
        {roadmapSteps.map((step) => (
          <div key={step.n} className="relative z-10 flex flex-col items-center text-center w-1/4 px-5 group cursor-default">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-300 to-amber-500 flex items-center justify-center text-sm font-bold mb-5 text-amber-900 shadow-lg group-hover:scale-110 transition-transform duration-200">
              {step.n}
            </div>
            <h4 className="font-extrabold text-sm tracking-widest mb-1 text-[#1a1a1a]">{step.title}</h4>
            <p className="text-xs text-[#1a4a7a] font-semibold mb-2">{step.time}</p>
            <p className="text-xs text-[#5a4f40] leading-relaxed">{step.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────
   METRIC BAR
───────────────────────────────────────── */
const metrics = [
  { value: "35%", label: "Reduction in Operational Costs", source: "McKinsey, 2024" },
  { value: "6×", label: "ROI on Behavioral Workforce Investments", source: "Accenture, 2024" },
  { value: "72%", label: "Top Talent Prefer System-Forward Environments", source: "LinkedIn, 2026" },
  { value: "10×", label: "Faster Analysis with Structured Decision Tools", source: "Deloitte, 2024" },
  { value: "$2.9T", label: "Business Value Created by Behavioral Intelligence", source: "Gartner, 2026" },
];

function MetricBar() {
  return (
    <div className="border-t border-b border-[#c8bfae] bg-[#ece5d6] px-10 py-8">
      <div className="flex justify-between divide-x divide-[#c8bfae]">
        {metrics.map((m, i) => (
          <div key={i} className="text-center px-6 first:pl-0 last:pr-0">
            <p className="text-3xl font-extrabold text-[#1a4a7a] mb-1">{m.value}</p>
            <p className="text-xs text-[#4a3f30] leading-tight uppercase tracking-wide mb-1">{m.label}</p>
            <p className="text-xs text-[#7a6e5f] italic">{m.source}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   CTA BANNER
───────────────────────────────────────── */
function CTABanner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#071c2f] via-[#0c2c3c] to-[#0f3d3c] px-10 py-16">
      <div className="absolute inset-0 opacity-5"
        style={{ backgroundImage: "radial-gradient(circle at 30% 50%, #22d3ee 0%, transparent 60%), radial-gradient(circle at 70% 50%, #0f766e 0%, transparent 60%)" }} />
      <div className="relative z-10 flex items-center justify-between max-w-5xl mx-auto">
        <div>
          <div className="text-xs text-[#4fd1c5] tracking-widest uppercase mb-3">Ready to deploy</div>
          <h2 className="text-4xl font-bold text-white leading-tight mb-3">
            Start Your Behavioral<br />Intelligence Assessment
          </h2>
          <p className="text-[#c7e3ec] text-sm max-w-md leading-relaxed">
            Join clinicians and researchers using the world's only real-time ADHD behavioral intelligence platform.
          </p>
        </div>
        <div className="flex flex-col gap-4 flex-shrink-0">
          <button className="flex items-center gap-3 bg-[#22d3ee] hover:bg-[#06b6d4] text-[#071c2f] font-bold px-8 py-4 rounded-xl transition-all duration-200 hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] text-sm tracking-wide">
            Schedule Your Assessment <ChevronRight size={16} />
          </button>
          <button className="flex items-center justify-center gap-3 border border-[#4fd1c5]/30 text-[#4fd1c5] hover:bg-[#4fd1c5]/10 px-8 py-4 rounded-xl transition-all duration-200 text-sm">
            View Research Documentation <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────
   NAV SYSTEM FIX GUIDE
───────────────────────────────────────── */
const navFixes = [
  {
    n: 1,
    title: "LIMIT HIGHLIGHT TO SUBMENU ITEM ONLY",
    tag: "FIX 1",
    body: "Right now your highlight is probably applied to the whole container. Move it to the actual link element only.",
    code: `.submenu-link {
  display: block;
  padding: 10px 14px;
  margin: 6px 12px;
  border-radius: 10px;
  transition: all 0.25s ease;
}`,
  },
  {
    n: 2,
    title: "CLEAN ACTIVE / HOVER STATE",
    tag: "FIX 2",
    body: "Keeps highlight inside the item, adds left edge indicator instead of full block takeover, keeps it clean and readable.",
    code: `.submenu-link.active,
.submenu-link:hover {
  background: linear-gradient(
    90deg,
    rgba(60, 200, 180, 0.18),
    rgba(60, 200, 180, 0.10)
  );
  box-shadow: inset 3px 0 0 rgba(80, 220, 200, 0.6);
}`,
  },
  {
    n: 3,
    title: "STOP IT FROM TOUCHING EDGES",
    tag: "FIX 3",
    body: "If your container is stretching full width, force spacing and make sure links are NOT full width.",
    code: `.submenu-container {
  padding: 6px 0;
}
.submenu-link {
  width: calc(100% - 24px);
}`,
  },
  {
    n: 4,
    title: "KEEP MAIN CATEGORY CLEAN",
    tag: "FIX 4",
    body: "Make sure your main category (like PRIMARY) does NOT inherit submenu styles. No highlight here — only the child links get it.",
    code: `.nav-category {
  background: transparent;
  padding: 12px 16px;
}`,
  },
  {
    n: 5,
    title: "TONE DOWN SUBMENU GROUP BACKGROUND",
    tag: "FIX 5 — OPTIONAL",
    body: "Gives structure without overpowering. Adds visual depth to the submenu group without a heavy background block.",
    code: `.submenu-group {
  background: rgba(20, 60, 70, 0.35);
  border-radius: 14px;
  padding: 8px 0;
}`,
  },
];

const navResults = [
  "Highlight only wraps the text line",
  "No more giant glowing block",
  "Clean spacing left / right",
  "Main category untouched",
  "Feels structured, not messy",
];

function NavSystemFixGuide() {
  const [active, setActive] = useState(0);
  const fix = navFixes[active];

  return (
    <section className="bg-[#050f1c] py-16 px-10 border-t border-white/5">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 text-xs text-[#4fd1c5] tracking-widest uppercase mb-3 border border-[#4fd1c5]/20 px-3 py-1.5 rounded-full bg-[#4fd1c5]/5">
            <div className="w-1.5 h-1.5 rounded-full bg-[#4fd1c5] animate-pulse" />
            Nav System Precision Fixes
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">Clean Nav Control</h2>
          <p className="text-[#8ab8c8] text-sm max-w-2xl leading-relaxed">
            The highlight was bleeding into the entire container and killing the structure. These fixes tighten it so it only wraps the submenu item — with proper breathing room and no redesign required.
          </p>
        </div>

        <div className="grid grid-cols-[280px_1fr] gap-6">

          {/* Fix selector */}
          <div className="flex flex-col gap-2">
            {navFixes.map((f, i) => (
              <button
                key={f.n}
                onClick={() => setActive(i)}
                className="text-left rounded-xl px-4 py-3.5 transition-all duration-200 border"
                style={
                  active === i
                    ? {
                        background: "linear-gradient(90deg, rgba(60,200,180,0.18), rgba(60,200,180,0.08))",
                        boxShadow: "inset 3px 0 0 rgba(80,220,200,0.6)",
                        border: "1px solid rgba(60,200,180,0.25)",
                      }
                    : {
                        background: "rgba(255,255,255,0.03)",
                        border: "1px solid rgba(255,255,255,0.06)",
                      }
                }
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 transition-colors"
                    style={{
                      background: active === i ? "rgba(60,200,180,0.25)" : "rgba(255,255,255,0.06)",
                      color: active === i ? "#4fd1c5" : "#6b7280",
                    }}
                  >
                    {f.n}
                  </div>
                  <div>
                    <div className="text-[10px] font-bold tracking-widest mb-0.5" style={{ color: active === i ? "#4fd1c5" : "#4b5563" }}>
                      {f.tag}
                    </div>
                    <div className="text-xs font-semibold leading-tight" style={{ color: active === i ? "#e2f8f5" : "#6b7280" }}>
                      {f.title}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Fix detail panel */}
          <div
            className="rounded-2xl border overflow-hidden"
            style={{ background: "rgba(8,25,40,0.9)", border: "1px solid rgba(60,200,180,0.15)" }}
          >
            {/* Panel header */}
            <div
              className="px-6 py-4 border-b flex items-center gap-3"
              style={{ background: "rgba(60,200,180,0.07)", borderColor: "rgba(60,200,180,0.12)" }}
            >
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center text-sm font-bold"
                style={{ background: "rgba(60,200,180,0.2)", color: "#4fd1c5" }}
              >
                {fix.n}
              </div>
              <div>
                <div className="text-[10px] text-[#4fd1c5]/70 tracking-widest uppercase font-bold">{fix.tag}</div>
                <div className="text-sm font-semibold text-white">{fix.title}</div>
              </div>
            </div>

            <div className="p-6">
              <p className="text-[#8ab8c8] text-sm leading-relaxed mb-5">{fix.body}</p>

              {/* Code block */}
              <div
                className="rounded-xl overflow-hidden"
                style={{ background: "#020c14", border: "1px solid rgba(255,255,255,0.06)" }}
              >
                <div
                  className="px-4 py-2 flex items-center gap-2 border-b"
                  style={{ background: "rgba(255,255,255,0.03)", borderColor: "rgba(255,255,255,0.05)" }}
                >
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                  <span className="text-[10px] text-white/20 ml-2 tracking-wider">CSS</span>
                </div>
                <pre
                  className="px-5 py-4 text-xs leading-relaxed overflow-x-auto"
                  style={{ fontFamily: "'JetBrains Mono', 'Fira Code', 'Courier New', monospace", color: "#4fd1c5" }}
                >
                  {fix.code}
                </pre>
              </div>
            </div>
          </div>
        </div>

        {/* Result bar */}
        <div
          className="mt-6 rounded-2xl px-6 py-5 border"
          style={{ background: "rgba(20,60,70,0.35)", border: "1px solid rgba(60,200,180,0.15)" }}
        >
          <div className="text-xs text-[#4fd1c5] tracking-widest uppercase font-bold mb-4">Result After All Fixes</div>
          <div className="flex flex-wrap gap-3">
            {navResults.map((r, i) => (
              <div
                key={i}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium"
                style={{ background: "rgba(60,200,180,0.1)", border: "1px solid rgba(60,200,180,0.2)", color: "#c7f0eb" }}
              >
                <div className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "rgba(60,200,180,0.25)" }}>
                  <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                    <path d="M1.5 4L3 5.5L6.5 2" stroke="#4fd1c5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                {r}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

/* ─────────────────────────────────────────
   FOOTER
───────────────────────────────────────── */
function Footer() {
  return (
    <footer className="bg-[#e0d8cc] border-t border-[#c8bfae] px-10 py-6 flex items-center justify-between">
      <div className="flex items-center gap-6">
        <p className="text-sm font-bold text-[#1a1a1a] tracking-wide">SMART THING</p>
        <span className="text-[#9a8f80]">·</span>
        <p className="text-xs text-[#5a4f40]">Behavioral Intelligence Framework · 2026</p>
        <span className="text-[#9a8f80]">·</span>
        <p className="text-xs text-[#5a4f40]">smartthing.app</p>
      </div>
      <div className="flex items-center gap-6 text-xs text-[#7a6e5f]">
        <a href="#" className="hover:text-[#1a4a7a] transition-colors">Privacy</a>
        <a href="#" className="hover:text-[#1a4a7a] transition-colors">Terms</a>
        <a href="#" className="hover:text-[#1a4a7a] transition-colors">Research</a>
        <a href="#" className="hover:text-[#1a4a7a] transition-colors">Contact</a>
      </div>
    </footer>
  );
}

/* ─────────────────────────────────────────
   PAGE ENTRY
───────────────────────────────────────── */
export default function Home() {
  return (
    <div className="bg-[#071c2f] text-white font-sans flex flex-col min-h-screen">
      <HeroSection />
      <StatBar />
      <IntelligenceCardGrid />
      <FeatureSpotlight />
      <Roadmap />
      <MetricBar />
      <NavSystemFixGuide />
      <CTABanner />
      <Footer />
    </div>
  );
}
