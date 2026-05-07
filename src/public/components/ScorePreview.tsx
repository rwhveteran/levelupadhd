import { useEffect, useState } from 'react';

interface ScoreData {
  percent: number;
  attention: number;
  execution: number;
  drift: number;
  cognitive: number;
  impulsivity: number;
}

interface ScorePreviewProps {
  data: ScoreData;
}

const getSummary = (percent: number) => {
  if (percent <= 20) {
    return {
      primary: 'Task Execution Failure',
      secondary: 'High Drift Detected',
      tertiary: 'Overload Patterns Present',
    };
  }
  if (percent <= 40) {
    return {
      primary: 'Attention Fragmentation',
      secondary: 'Moderate Drift Detected',
      tertiary: 'Impulse Patterns Active',
    };
  }
  if (percent <= 60) {
    return {
      primary: 'Inconsistent Execution',
      secondary: 'Manageable Drift Levels',
      tertiary: 'Cognitive Load Elevated',
    };
  }
  return {
    primary: 'Strong Baseline Function',
    secondary: 'Low Drift Detected',
    tertiary: 'Optimization Possible',
  };
};

function PulsingRadar({ data }: { data: ScoreData }) {
  const axes = [
    { label: 'Attention', value: data.attention },
    { label: 'Execution', value: data.execution },
    { label: 'Drift', value: data.drift },
    { label: 'Cognitive', value: data.cognitive },
    { label: 'Impulse', value: data.impulsivity },
  ];

  const cx = 110;
  const cy = 110;
  const maxR = 72;
  const maxVal = 10;
  const total = axes.length;
  const angleStep = (2 * Math.PI) / total;
  const startAngle = -Math.PI / 2;

  const toXY = (i: number, r: number) => {
    const angle = startAngle + i * angleStep;
    return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
  };

  const dataPoints = axes.map((a, i) => toXY(i, (a.value / maxVal) * maxR));
  const dataPath =
    dataPoints.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(' ') + ' Z';

  const gridLevels = [0.25, 0.5, 0.75, 1];

  return (
    <div className="animate-radar-pulse">
      <svg width={220} height={220} viewBox="0 0 220 220">
        {gridLevels.map((level) => {
          const pts = axes.map((_, i) => toXY(i, maxR * level));
          const path = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(' ') + ' Z';
          return <path key={level} d={path} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={1} />;
        })}

        {axes.map((_, i) => {
          const outer = toXY(i, maxR);
          return <line key={i} x1={cx} y1={cy} x2={outer.x} y2={outer.y} stroke="rgba(255,255,255,0.08)" strokeWidth={1} />;
        })}

        <path d={dataPath} fill="rgba(28,167,168,0.2)" stroke="#1CA7A8" strokeWidth={1.5} strokeLinejoin="round" />

        {dataPoints.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={3} fill="#1CA7A8" />
        ))}

        {axes.map((a, i) => {
          const pos = toXY(i, maxR + 16);
          return (
            <text
              key={i}
              x={pos.x}
              y={pos.y}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize={8.5}
              fill="rgba(255,255,255,0.4)"
              fontFamily="sans-serif"
            >
              {a.label}
            </text>
          );
        })}
      </svg>
    </div>
  );
}

function LoopingScoreCircle({ percent, summary }: { percent: number; summary: ReturnType<typeof getSummary> }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      i++;
      if (i > percent) i = 0;
      setValue(i);
    }, 40);
    return () => clearInterval(interval);
  }, [percent]);

  const r = 44;
  const circumference = 2 * Math.PI * r;
  const dashOffset = circumference - (circumference * value) / 100;

  return (
    <div className="flex items-center gap-5">
      <div className="relative w-28 h-28 flex-shrink-0">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 112 112">
          <circle cx={56} cy={56} r={r} stroke="rgba(255,255,255,0.08)" strokeWidth={6} fill="none" />
          <circle
            cx={56}
            cy={56}
            r={r}
            stroke="#1CA7A8"
            strokeWidth={6}
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            style={{ transition: 'stroke-dashoffset 0.2s linear' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold text-white leading-none">{value}</span>
          <span className="text-[9px] text-white/35 tracking-widest">%</span>
        </div>
      </div>

      <div>
        <p className="text-[10px] tracking-[0.18em] text-white/40 uppercase mb-1">Functional Capacity</p>
        <p className="text-sm font-semibold text-white leading-snug">{summary.primary}</p>
        <p className="text-xs text-white/50 mt-0.5">{summary.secondary}</p>
        <p className="text-xs text-white/50">{summary.tertiary}</p>
      </div>
    </div>
  );
}

export default function ScorePreview({ data }: ScorePreviewProps) {
  const [chartVisible, setChartVisible] = useState(false);
  const summary = getSummary(data.percent);

  useEffect(() => {
    const t = setTimeout(() => setChartVisible(true), 600);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="space-y-6">
      <LoopingScoreCircle percent={data.percent} summary={summary} />

      <div
        className={`transition-all duration-700 ${
          chartVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <p className="text-[10px] tracking-[0.18em] text-white/30 uppercase mb-2">Behavioral Profile</p>
        <div className="flex justify-center">
          <PulsingRadar data={data} />
        </div>
      </div>
    </div>
  );
}
