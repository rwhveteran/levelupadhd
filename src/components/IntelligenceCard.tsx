import { useState } from "react";

export default function IntelligenceCard({
  title,
  subtitle,
  description,
  action,
}: {
  title: string;
  subtitle: string;
  description: string;
  action: string;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-500
      bg-gradient-to-br from-[#1e5a6e] to-[#143f52]
      border border-[#2f6f86]
      shadow-lg hover:shadow-2xl hover:scale-[1.02]"
      style={{ minHeight: "220px" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className={`p-6 transition-all duration-500 ${
          hovered ? "-translate-y-full opacity-0" : "translate-y-0 opacity-100"
        }`}
      >
        <div className="text-xs text-[#9fd3e0] uppercase tracking-wide mb-2">
          {subtitle}
        </div>
        <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
        <p className="text-[#c7e3ec] text-sm">{description}</p>
        <div className="mt-6 text-[#9fd3e0] text-sm">
          Explore the Possibilities →
        </div>
      </div>

      <div
        className={`absolute inset-0 p-6 transition-all duration-500
        bg-gradient-to-br from-[#174556] to-[#0f2f3f]
        ${hovered ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"}`}
      >
        <div className="text-sm font-semibold text-[#2bb3a3] mb-3">
          WHAT THIS MEANS
        </div>
        <ul className="text-[#c7e3ec] text-sm space-y-2">
          <li>• Real-world behavioral pattern tracking</li>
          <li>• Executive function signal detection</li>
          <li>• Predictive outcome modeling</li>
          <li>• Structured clinical intelligence output</li>
        </ul>
        <div className="mt-6 p-3 rounded-lg bg-[#1e5a6e] text-sm text-[#9fd3e0]">
          Action: {action}
        </div>
      </div>
    </div>
  );
}
