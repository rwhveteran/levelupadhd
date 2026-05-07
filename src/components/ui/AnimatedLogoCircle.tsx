import { useState, useEffect, useRef } from "react";
import logoSrc from "../../public/Clinical_tech_ADHD_l.png";

export default function AnimatedLogoCircle() {
  const [active, setActive] = useState(false);
  const [lightningBolts, setLightningBolts] = useState<number[]>([]);
  const lightningRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setActive(true), 300);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!active) return;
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
  }, [active]);

  return (
    <>
      <style>{`
        @keyframes ac-pulse-ring {
          0% { transform: scale(1); opacity: 0.7; }
          50% { transform: scale(1.18); opacity: 0.3; }
          100% { transform: scale(1); opacity: 0.7; }
        }
        @keyframes ac-pulse-ring2 {
          0% { transform: scale(1); opacity: 0.5; }
          50% { transform: scale(1.32); opacity: 0; }
          100% { transform: scale(1); opacity: 0.5; }
        }
        @keyframes ac-lightning-bolt {
          0% { opacity: 0; transform: scaleY(0) translateX(-50%); transform-origin: top; }
          15% { opacity: 1; transform: scaleY(1) translateX(-50%); }
          60% { opacity: 0.7; }
          100% { opacity: 0; transform: scaleY(1) translateX(-50%); }
        }
        @keyframes softFloat {
          0%,100% { transform: scale(1.15); }
          50% { transform: scale(1.18); }
        }
        .animate-soft-float {
          animation: softFloat 4s ease-in-out infinite;
        }
        @keyframes ac-lightning-flash {
          0% { opacity: 0; }
          10% { opacity: 0.35; }
          30% { opacity: 0; }
          50% { opacity: 0.2; }
          100% { opacity: 0; }
        }
        .ac-lightning-bolt {
          position: absolute;
          top: -28px;
          left: 50%;
          width: 3px;
          height: 56px;
          background: linear-gradient(to bottom, #7dd3fc, #38bdf8, #0ea5e9, transparent);
          border-radius: 2px;
          animation: ac-lightning-bolt 0.55s ease-out forwards;
          filter: blur(0.5px) drop-shadow(0 0 6px #38bdf8) drop-shadow(0 0 16px #0ea5e9);
          transform-origin: top center;
        }
        .ac-lightning-bolt::before {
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
        .ac-lightning-flash {
          animation: ac-lightning-flash 0.55s ease-out forwards;
        }
      `}</style>

      <div className="relative w-32 h-32 flex-shrink-0">
        {active && (
          <>
            <div
              className="absolute inset-0 rounded-full border-2 border-sky-400"
              style={{ animation: "ac-pulse-ring 2s ease-in-out infinite" }}
            />
            <div
              className="absolute inset-0 rounded-full border border-sky-300"
              style={{ animation: "ac-pulse-ring2 2.4s ease-in-out infinite 0.3s" }}
            />
          </>
        )}

        {lightningBolts.map((id) => (
          <div
            key={id}
            className="absolute inset-0 rounded-full bg-sky-300 ac-lightning-flash"
            style={{ pointerEvents: "none" }}
          />
        ))}

        {lightningBolts.map((id, i) => (
          <div
            key={`bolt-${id}-${i}`}
            className="ac-lightning-bolt"
            style={{ transform: `translateX(-50%) rotate(${(i % 3) * 22 - 22}deg)` }}
          />
        ))}

        <svg className="w-full h-full transform -rotate-90 absolute inset-0" viewBox="0 0 128 128">
          <circle cx="64" cy="64" r="58" fill="none" stroke="rgba(56,189,248,0.2)" strokeWidth="4" />
          <circle
            cx="64" cy="64" r="58" fill="none"
            stroke="#38bdf8" strokeWidth="4"
            strokeDasharray={`${81 * 3.64} ${100 * 3.64}`}
            strokeLinecap="round"
          />
        </svg>

        <div className="absolute w-[110px] h-[110px] rounded-full overflow-hidden flex items-center justify-center shadow-[0_0_25px_rgba(34,211,238,0.25)]" style={{ top: "50%", left: "50%", transform: "translate(-50%, -50%)" }}>
          <img
            src={logoSrc}
            alt="System Logo"
            className="object-contain animate-soft-float"
            style={{ mixBlendMode: "screen", width: "151%", height: "151%" }}
          />
        </div>
      </div>
    </>
  );
}
