import { useEffect, useState } from "react";
import AnimatedLogoCircle from "../../components/ui/AnimatedLogoCircle";

interface TypewriterSegment {
  text: string;
  className: string;
}

function Typewriter({
  segments,
  speed = 80,
  onComplete
}: {
  segments: TypewriterSegment[];
  speed?: number;
  onComplete?: () => void;
}) {
  const [displayedSegments, setDisplayedSegments] = useState<{ text: string; className: string }[]>([]);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const fullText = segments.map(s => s.text).join("");
    let currentIndex = 0;

    const interval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        let remaining = currentIndex;
        const newSegments: { text: string; className: string }[] = [];

        for (const segment of segments) {
          if (remaining <= 0) {
            break;
          }
          const charsToTake = Math.min(remaining, segment.text.length);
          newSegments.push({
            text: segment.text.slice(0, charsToTake),
            className: segment.className
          });
          remaining -= charsToTake;
        }

        setDisplayedSegments(newSegments);
        currentIndex++;
      } else {
        clearInterval(interval);
        setIsComplete(true);
        onComplete?.();
      }
    }, speed);

    return () => clearInterval(interval);
  }, [segments, speed, onComplete]);

  return (
    <>
      {displayedSegments.map((segment, index) => (
        <span key={index} className={segment.className}>{segment.text}</span>
      ))}
      <span className={`inline-block w-[3px] h-[1em] bg-white ml-1 align-middle ${isComplete ? 'animate-blink' : ''}`} />
    </>
  );
}

export default function HeroSection() {
  const headlineSegments: TypewriterSegment[] = [
    { text: "ADHD: ", className: "text-white" },
    { text: "Track Behavior, ", className: "text-white" },
    { text: "Detect Drift, ", className: "text-blue-400" },
    { text: "Regain Clarity, ", className: "text-emerald-400" },
    { text: "Stay in Control", className: "text-amber-400" },
  ];

  const totalChars = headlineSegments.reduce((sum, s) => sum + s.text.length, 0);
  const speed = Math.round(6000 / totalChars);

  return (
    <section className="bg-[#0a1f44] text-white px-8 py-6">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-6">

        {/* LEFT SIDE (ANIMATED LOGO + HERO TEXT) */}
        <div className="flex items-center gap-6 flex-1">

          <AnimatedLogoCircle />

          <div className="max-w-xl space-y-3">

          <p className="text-xs text-blue-200 tracking-widest uppercase">
            Structured data, pattern recognition, outcome tracking
          </p>

          <h1 className="text-2xl lg:text-3xl font-bold leading-tight">
            <Typewriter segments={headlineSegments} speed={speed} />
          </h1>

          <p className="text-blue-200 text-sm">
            Replace guesswork with real-time behavioral intelligence that drives
            understanding, precision, and measurable improvement.
          </p>

          </div>

        </div>

        {/* RIGHT SIDE (2 BOX SYSTEM - HORIZONTAL) */}
        <div className="flex flex-row gap-4 shrink-0">

          {/* SCORE BOX */}
          <div className="bg-gradient-to-br from-[#2f4ea8] to-[#1d3d8f] rounded-2xl p-5 w-[150px] shadow-lg flex items-center justify-center">
            <div className="relative w-20 h-20 flex items-center justify-center border-[3px] border-blue-300 rounded-full">
              <div className="text-center">
                <p className="text-xs text-blue-200">Score</p>
                <p className="text-2xl font-bold">81</p>
              </div>
            </div>
          </div>

          {/* METRICS BOX */}
          <div className="bg-gradient-to-br from-[#2f4ea8] to-[#1d3d8f] rounded-2xl p-5 w-[150px] shadow-lg">
            <p className="text-blue-200 text-xs mb-1">Optimization Score</p>
            <p className="text-2xl font-bold mb-2">81</p>
            <p className="text-blue-200 text-xs">Health Index 27%</p>
            <p className="text-blue-200 text-xs">Focus Score 390</p>
          </div>

        </div>

      </div>
    </section>
  );
}
