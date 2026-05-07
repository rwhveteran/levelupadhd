import { useEffect, useState } from "react";

const slides = [
  {
    title: "Real-Time ADHD Detection",
    text: "Identify cognitive drift, executive dysfunction, and behavioral breakdowns as they happen.",
  },
  {
    title: "Behavioral Intelligence Engine",
    text: "Track over 1000 behavioral markers across attention, emotion, and execution.",
  },
  {
    title: "Precision Diagnosis Modeling",
    text: "Move beyond labels — map real functional impairment and disruption patterns.",
  },
  {
    title: "Dynamic Treatment Planning",
    text: "Generate structured intervention pathways combining therapy, meds, and behavior.",
  },
  {
    title: "Clinical Decision Support",
    text: "Give providers real-time actionable intelligence, not static reports.",
  },
  {
    title: "Long-Term Transformation Engine",
    text: "From stabilization to full behavioral restructuring and recovery.",
  },
];

export default function HomeCommandIntro() {
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [progress, setProgress] = useState(0);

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
    <section className="relative w-full h-[420px] overflow-hidden border-b border-teal-900/30">

      {/* VIDEO BACKGROUND */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-30 scale-110"
        style={{ animation: "slowZoom 20s ease-in-out infinite alternate" }}
      >
        <source src="/videos/neuro-bg.mp4" type="video/mp4" />
        <source src="/videos/brain-loop.mp4" type="video/mp4" />
      </video>

      {/* COLOR OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#071c2f] via-[#0c2c3c] to-[#0f3d3c] opacity-95" />

      {/* CONTENT */}
      <div className="relative z-10 flex items-center justify-between h-full px-12">

        {/* LEFT SIDE */}
        <div className="flex items-center gap-8">

          <div className="relative h-32 w-32 flex-shrink-0">
            <svg className="rotate-[-90deg] w-full h-full" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="45" stroke="#1e293b" strokeWidth="8" fill="none" />
              <circle
                cx="50"
                cy="50"
                r="45"
                stroke="#22d3ee"
                strokeWidth="8"
                fill="none"
                strokeDasharray={282}
                strokeDashoffset={282 - (progress / 100) * 282}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center text-white text-lg font-semibold">
              {Math.ceil((100 - progress) / 20)}s
            </div>
          </div>

          <div className="w-[420px] rounded-xl bg-[#0e3a3a]/80 backdrop-blur-md p-6 border border-[#1fb6c9]/30 shadow-lg">
            <h3 className="text-[18px] font-bold text-[#4fd1c5] tracking-wide">
              {typed}
            </h3>
            <p className="mt-3 text-sm text-[#c7e3ec] leading-relaxed">
              {slides[index].text}
            </p>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="text-right max-w-xl">
          <div className="text-xs text-[#4fd1c5] tracking-widest mb-2 uppercase">
            Behavioral Intelligence Command System
          </div>
          <h1 className="text-4xl font-bold text-white leading-tight">
            Clinical Intelligence.<br />
            <span className="text-[#4fd1c5]">Real-World Precision.</span>
          </h1>
          <p className="text-[#c7e3ec] mt-4 text-sm leading-relaxed">
            A real-time platform for detecting, interpreting, and correcting ADHD-related
            behavioral patterns across clinical and real-world environments.
          </p>
          <div className="text-sm text-[#4fd1c5] mt-4 opacity-70">
            6 OF 6 MODULES
          </div>
        </div>

      </div>
    </section>
  );
}
