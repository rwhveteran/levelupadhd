import { useEffect, useState } from "react";

interface MasterHeroProps {
  titleLines?: string[];
  subtitle?: string;
  score?: number;
  optimization?: number;
}

export default function MasterHero({
  titleLines = [],
  subtitle,
  score = 81,
  optimization = 81,
}: MasterHeroProps) {
  const [displayedText, setDisplayedText] = useState("");
  const fullText = titleLines.join(" ");

  useEffect(() => {
    setDisplayedText("");
    let i = 0;
    const typing = setInterval(() => {
      setDisplayedText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(typing);
    }, 35);
    return () => clearInterval(typing);
  }, [fullText]);

  return (
    <div className="bg-[#0b1f3a] text-white px-8 py-14 rounded-2xl mb-10">
      <p className="text-sm tracking-widest text-blue-300 mb-3 uppercase">
        Structured Data, Pattern Recognition, Outcome Tracking
      </p>

      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
            {displayedText}
            <span className="animate-pulse">|</span>
          </h1>
          {subtitle && (
            <p className="text-zinc-300 text-lg max-w-xl">{subtitle}</p>
          )}
        </div>

        <div className="flex gap-6 justify-start md:justify-end">
          <div className="bg-blue-600/40 backdrop-blur-md p-6 rounded-2xl w-40 h-40 flex flex-col items-center justify-center">
            <div className="text-sm text-zinc-300 mb-1">Score</div>
            <div className="text-3xl font-bold">{score}</div>
          </div>

          <div className="bg-blue-600/40 backdrop-blur-md p-6 rounded-2xl w-48 flex flex-col justify-center">
            <div className="text-sm text-zinc-300">Optimization Score</div>
            <div className="text-3xl font-bold mb-2">{optimization}</div>
            <div className="text-sm text-zinc-300">Health Index 27%</div>
            <div className="text-sm text-zinc-300">Focus Score 390</div>
          </div>
        </div>
      </div>
    </div>
  );
}
