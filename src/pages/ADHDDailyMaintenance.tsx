import { Brain, Zap, Target, Activity, ArrowRight, CheckCircle } from "lucide-react";

function HeroSection() {
  return (
    <section className="relative w-full min-h-[480px] overflow-hidden flex items-center">
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(135deg, #071c2f 0%, #0c2c3c 50%, #0f3d3c 100%)" }}
      />
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, #00e5ff22 0%, transparent 50%),
                            radial-gradient(circle at 80% 20%, #0ea5e922 0%, transparent 50%)`,
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-8 py-16">
        <div className="flex items-center gap-3 mb-6">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #00e5ff, #0ea5e9)" }}
          >
            <Activity size={20} className="text-[#071c2f]" />
          </div>
          <span
            className="text-xs font-bold tracking-[0.2em] uppercase px-3 py-1 rounded-full"
            style={{ background: "rgba(0,229,255,0.12)", color: "#00e5ff", border: "1px solid rgba(0,229,255,0.25)" }}
          >
            Daily Maintenance Protocol
          </span>
        </div>

        <h1
          className="text-4xl md:text-5xl font-black mb-5 leading-tight"
          style={{ color: "#f0f9ff" }}
        >
          ADHD Daily
          <span
            className="block mt-1"
            style={{ background: "linear-gradient(90deg, #00e5ff, #38bdf8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
          >
            Maintenance System
          </span>
        </h1>

        <p className="text-lg mb-8 max-w-2xl leading-relaxed" style={{ color: "#94a3b8" }}>
          A structured daily framework for managing ADHD symptoms, building consistent habits,
          and maintaining cognitive performance through evidence-based behavioral protocols.
        </p>

        <div className="flex flex-wrap gap-4 mb-12">
          {[
            { icon: CheckCircle, label: "Morning Activation", desc: "Start each day with clarity" },
            { icon: Target, label: "Focus Anchoring", desc: "Maintain attention across tasks" },
            { icon: Zap, label: "Energy Management", desc: "Regulate arousal and motivation" },
            { icon: Brain, label: "Evening Reset", desc: "Wind down and prepare for tomorrow" },
          ].map(({ icon: Icon, label, desc }) => (
            <div
              key={label}
              className="flex items-center gap-3 px-4 py-3 rounded-xl"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
            >
              <Icon size={16} style={{ color: "#00e5ff" }} />
              <div>
                <div className="text-sm font-semibold" style={{ color: "#e2e8f0" }}>{label}</div>
                <div className="text-xs" style={{ color: "#64748b" }}>{desc}</div>
              </div>
            </div>
          ))}
        </div>

        <div
          className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl"
          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
        >
          <Activity size={18} style={{ color: "#00e5ff" }} />
          <span className="text-sm font-semibold" style={{ color: "#94a3b8" }}>
            Coming Soon — Content in Development
          </span>
          <ArrowRight size={14} style={{ color: "#475569" }} />
        </div>
      </div>
    </section>
  );
}

export default function ADHDDailyMaintenance() {
  return (
    <div className="min-h-screen" style={{ background: "#071c2f" }}>
      <HeroSection />
    </div>
  );
}
