import { Clock, ArrowRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface ComingSoonPageProps {
  title: string;
  subtitle: string;
  description?: string;
  icon?: LucideIcon;
  accentColor?: string;
}

export default function ComingSoonPage({
  title,
  subtitle,
  description = "This section is currently being developed. Check back soon for full content.",
  icon: Icon = Clock,
  accentColor = "#00e5ff",
}: ComingSoonPageProps) {
  const hex = accentColor;

  return (
    <div className="min-h-screen" style={{ background: "#071c2f" }}>
      <section className="relative w-full min-h-[480px] overflow-hidden flex items-center">
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(135deg, #071c2f 0%, #0c2c3c 50%, #0f3d3c 100%)" }}
        />
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 25% 55%, ${hex}22 0%, transparent 50%),
                              radial-gradient(circle at 75% 25%, ${hex}11 0%, transparent 50%)`,
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-8 py-16">
          <div className="flex items-center gap-3 mb-6">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: `linear-gradient(135deg, ${hex}, #0ea5e9)` }}
            >
              <Icon size={20} className="text-[#071c2f]" />
            </div>
            <span
              className="text-xs font-bold tracking-[0.2em] uppercase px-3 py-1 rounded-full"
              style={{ background: `${hex}18`, color: hex, border: `1px solid ${hex}30` }}
            >
              {subtitle}
            </span>
          </div>

          <h1
            className="text-4xl md:text-5xl font-black mb-5 leading-tight"
            style={{ color: "#f0f9ff" }}
          >
            {title.split(" ").slice(0, -1).join(" ")}
            <span
              className="block mt-1"
              style={{
                background: `linear-gradient(90deg, ${hex}, #38bdf8)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {title.split(" ").slice(-1)[0]}
            </span>
          </h1>

          <p className="text-lg mb-10 max-w-2xl leading-relaxed" style={{ color: "#94a3b8" }}>
            {description}
          </p>

          <div
            className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
          >
            <Clock size={18} style={{ color: hex }} />
            <span className="text-sm font-semibold" style={{ color: "#94a3b8" }}>
              Coming Soon — Content in Development
            </span>
            <ArrowRight size={14} style={{ color: "#475569" }} />
          </div>
        </div>
      </section>
    </div>
  );
}
