import { useState, useEffect, useRef } from "react";
import { Brain, Phone, Mail, MessageCircle, HelpCircle, BookOpen, LogIn } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface PageHeroProps {
  title: string;
}

const FULL_HEADLINE = "ADHD: Track Behavior, Detect Drift,\nRegain Clarity, Stay in Control";
const SEGMENTS = [
  { text: "ADHD: Track Behavior, ", color: "text-white" },
  { text: "Detect Drift,", color: "text-amber-400" },
  { text: "\n", color: "" },
  { text: "Regain Clarity, ", color: "text-green-400" },
  { text: "Stay in Control", color: "text-amber-400" },
];

function buildSegmentedDisplay(charCount: number) {
  let remaining = charCount;
  const result: { text: string; color: string }[] = [];
  for (const seg of SEGMENTS) {
    if (remaining <= 0) break;
    const take = Math.min(remaining, seg.text.length);
    result.push({ text: seg.text.slice(0, take), color: seg.color });
    remaining -= take;
  }
  return result;
}

const TOTAL_CHARS = FULL_HEADLINE.length;

export default function PageHero({ title }: PageHeroProps) {
  const navigate = useNavigate();
  const [charCount, setCharCount] = useState(0);
  const [phase, setPhase] = useState<"typing" | "sliding" | "done">("typing");
  const [lightningBolts, setLightningBolts] = useState<number[]>([]);
  const lightningRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (phase !== "typing") return;
    if (charCount < TOTAL_CHARS) {
      const t = setTimeout(() => setCharCount((c) => c + 1), 38);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => setPhase("sliding"), 400);
      return () => clearTimeout(t);
    }
  }, [charCount, phase]);

  useEffect(() => {
    if (phase !== "sliding") return;
    const t = setTimeout(() => setPhase("done"), 900);
    return () => clearTimeout(t);
  }, [phase]);

  useEffect(() => {
    if (phase !== "done") return;
    let count = 0;
    function fire() {
      if (count >= 6) return;
      setLightningBolts((prev) => [...prev, Date.now()]);
      count++;
      lightningRef.current = setTimeout(fire, 180);
    }
    lightningRef.current = setTimeout(fire, 300);
    return () => {
      if (lightningRef.current) clearTimeout(lightningRef.current);
    };
  }, [phase]);

  const segments = buildSegmentedDisplay(charCount);
  const isTyping = phase === "typing";
  const hasSlid = phase === "sliding" || phase === "done";
  const logoDone = phase === "done";

  return (
    <div className="bg-gradient-to-br from-[#0d2045] via-[#152d6a] to-[#2a4fa0]">
      <style>{`
        @keyframes pulse-ring {
          0% { transform: scale(1); opacity: 0.7; }
          50% { transform: scale(1.18); opacity: 0.3; }
          100% { transform: scale(1); opacity: 0.7; }
        }
        @keyframes pulse-ring2 {
          0% { transform: scale(1); opacity: 0.5; }
          50% { transform: scale(1.32); opacity: 0; }
          100% { transform: scale(1); opacity: 0.5; }
        }
        @keyframes lightning-bolt {
          0% { opacity: 0; transform: scaleY(0) translateX(-50%); transform-origin: top; }
          15% { opacity: 1; transform: scaleY(1) translateX(-50%); }
          60% { opacity: 0.7; }
          100% { opacity: 0; transform: scaleY(1) translateX(-50%); }
        }
        @keyframes lightning-flash {
          0% { opacity: 0; }
          10% { opacity: 0.35; }
          30% { opacity: 0; }
          50% { opacity: 0.2; }
          100% { opacity: 0; }
        }
        .lightning-bolt {
          position: absolute;
          top: -28px;
          left: 50%;
          width: 3px;
          height: 56px;
          background: linear-gradient(to bottom, #7dd3fc, #38bdf8, #0ea5e9, transparent);
          border-radius: 2px;
          animation: lightning-bolt 0.55s ease-out forwards;
          filter: blur(0.5px) drop-shadow(0 0 6px #38bdf8) drop-shadow(0 0 16px #0ea5e9);
          transform-origin: top center;
        }
        .lightning-bolt::before {
          content: '';
          position: absolute;
          top: 28px;
          left: 50%;
          width: 2px;
          height: 30px;
          background: linear-gradient(to bottom, #38bdf8, transparent);
          transform: translateX(-50%) rotate(18deg);
          filter: blur(0.5px);
        }
        .lightning-flash {
          animation: lightning-flash 0.55s ease-out forwards;
        }
      `}</style>

      <div className="border-b border-white/10 px-6 py-3 flex items-center justify-between text-sm">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-white font-medium">
            <Brain className="w-4 h-4" />
            <span>{title}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-300">
            <Phone className="w-4 h-4" />
            <span>(747) 444-4808</span>
          </div>
          <div className="flex items-center gap-2 text-gray-300">
            <Mail className="w-4 h-4" />
            <span>rwhveteran@gmail.com</span>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <button onClick={() => navigate("/contact")} className="flex items-center gap-2 text-gray-300 hover:text-white transition">
            <MessageCircle className="w-4 h-4" />
            <span>Contact</span>
          </button>
          <button onClick={() => navigate("/help")} className="flex items-center gap-2 text-gray-300 hover:text-white transition">
            <HelpCircle className="w-4 h-4" />
            <span>Get Help</span>
          </button>
          <button onClick={() => navigate("/adhd-guide")} className="flex items-center gap-2 text-gray-300 hover:text-white transition">
            <BookOpen className="w-4 h-4" />
            <span>ADHD Guides</span>
          </button>
          <button onClick={() => navigate("/login")} className="flex items-center gap-2 text-gray-300 hover:text-white transition">
            <LogIn className="w-4 h-4" />
            <span>Login</span>
          </button>
        </div>
      </div>

      <div className="px-12 py-10 overflow-hidden">
        <div className="flex items-start gap-8">

          {/* Logo circle — hidden during typing, fades+scales in after slide */}
          <div
            className="flex-shrink-0 relative w-32 h-32"
            style={{
              transition: "opacity 0.7s ease, transform 0.7s ease",
              opacity: hasSlid ? 1 : 0,
              transform: hasSlid ? "scale(1)" : "scale(0.6)",
              pointerEvents: hasSlid ? "auto" : "none",
            }}
          >
            {/* Pulse rings */}
            {logoDone && (
              <>
                <div
                  className="absolute inset-0 rounded-full border-2 border-sky-400"
                  style={{ animation: "pulse-ring 2s ease-in-out infinite" }}
                />
                <div
                  className="absolute inset-0 rounded-full border border-sky-300"
                  style={{ animation: "pulse-ring2 2.4s ease-in-out infinite 0.3s" }}
                />
              </>
            )}

            {/* Lightning flash overlay */}
            {lightningBolts.map((id) => (
              <div
                key={id}
                className="absolute inset-0 rounded-full bg-sky-300 lightning-flash"
                style={{ pointerEvents: "none" }}
              />
            ))}

            {/* Lightning bolts */}
            {lightningBolts.map((id, i) => (
              <div
                key={`bolt-${id}-${i}`}
                className="lightning-bolt"
                style={{ transform: `translateX(-50%) rotate(${(i % 3) * 22 - 22}deg)` }}
              />
            ))}

            {/* SVG arc ring */}
            <svg className="w-full h-full transform -rotate-90 absolute inset-0" viewBox="0 0 128 128">
              <circle cx="64" cy="64" r="58" fill="none" stroke="rgba(56,189,248,0.2)" strokeWidth="4" />
              <circle
                cx="64" cy="64" r="58" fill="none"
                stroke="#38bdf8" strokeWidth="4"
                strokeDasharray={`${81 * 3.64} ${100 * 3.64}`}
                strokeLinecap="round"
              />
            </svg>

            {/* Logo image */}
            <div className="absolute inset-0 flex items-center justify-center rounded-full overflow-hidden p-2">
              <img
                src="/Clinical_tech_ADHD_l.png"
                alt="Logo"
                className="w-full h-full object-contain"
                style={{ mixBlendMode: "screen" }}
              />
            </div>
          </div>

          {/* Headline — center during typing, slides right after */}
          <div
            className="flex-1"
            style={{
              transition: "transform 0.75s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.4s ease",
              transform: isTyping ? "translateX(-148px)" : "translateX(0)",
              opacity: 1,
            }}
          >
            <p className="text-xs tracking-widest text-gray-400 uppercase mb-4">
              STRUCTURED DATA, PATTERN RECOGNITION, OUTCOME TRACKING
            </p>
            <h1 className="text-4xl font-bold leading-tight min-h-[6rem]">
              {segments.map((seg, i) =>
                seg.text === "\n" ? (
                  <br key={i} />
                ) : (
                  <span key={i} className={seg.color}>
                    {seg.text}
                  </span>
                )
              )}
              {isTyping && (
                <span
                  className="inline-block w-0.5 h-9 bg-white align-middle ml-0.5"
                  style={{ animation: "pulse-ring 0.8s step-end infinite" }}
                />
              )}
            </h1>
            <p
              className="text-gray-300 mt-4 text-lg"
              style={{
                transition: "opacity 0.6s ease 0.5s",
                opacity: hasSlid ? 1 : 0,
              }}
            >
              Replace guesswork with real-time behavioral intelligence that drives understanding, precision, and measurable improvement.
            </p>
          </div>
        </div>
      </div>

      <div className="px-12 py-6 bg-[#0a1628]/50">
        <div className="flex justify-between gap-4">
          <StatCard title="Pay anyone, anywhere" subtitle="Save up to 1 day per week with automated payments." />
          <StatCard title="Get paid faster." subtitle="Boost cash flow and save time with automated receivables." />
          <StatCard title="Automate bookkeeping." subtitle="Save time and your books to-date with auto reconciliation." />
          <StatCard title="Access working capital." subtitle="Access pre-approved credit instantly, in your workflow." />
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="flex items-start gap-3 px-5 py-4 rounded-xl bg-gradient-to-br from-teal-700/50 via-teal-800/40 to-blue-900/50 border border-teal-600/40 transition-all duration-300 hover:from-teal-600/60 hover:via-teal-700/50 hover:to-blue-800/60 hover:-translate-y-1 hover:shadow-lg hover:shadow-teal-500/25 cursor-pointer flex-1">
      <div className="mt-1 flex-shrink-0">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-white">
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
        </svg>
      </div>
      <div>
        <p className="text-sm font-semibold text-white">{title}</p>
        <p className="text-xs text-gray-300 mt-1 leading-relaxed">{subtitle}</p>
      </div>
    </div>
  );
}
