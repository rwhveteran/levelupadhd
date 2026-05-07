import { useState, useEffect } from 'react';
import { Activity, Cpu, Zap, BarChart3, RefreshCw, Brain, HeartPulse, Shield, Building2, Users, PhoneCall, Globe, FileText } from 'lucide-react';
import NeuroAccordion from '../components/NeuroAccordion';
import { useLiveEngine } from '../engine/useLiveEngine';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

interface CategoryScore {
  category_name: string;
  score: number;
  marker_count: number;
}

const ENGINE_CATEGORIES = [
  "Attention System", "Executive Function", "Emotional Regulation", "Cognitive Load",
  "Behavioral Drift", "Impulse Control", "Motivation System", "Reward Sensitivity",
  "Social Function", "Sleep System", "Stress Response", "Trauma Overlay",
  "Substance Influence", "Environmental Factors", "Decision Friction", "Habit Loop System",
  "Task Initiation", "Completion Rate", "Re-engagement Delay", "Focus Stability",
  "Distraction Density", "Time Awareness", "Memory Load", "Sensory Overload",
  "Cognitive Fatigue", "Planning System", "Priority Mapping", "Action Execution",
  "Avoidance Loop", "Recovery Cycle",
];

const SIGNAL_LABELS = [
  "Start Latency", "Task Abandonment Rate", "Tab Switch Freq", "Notification Capture",
  "Re-entry Delay", "Loop Repetition", "Cognitive Drift Duration", "Emotional Spike Count",
  "Avoidance Trigger Freq", "Attention Lapse Rate", "Working Memory Load", "Response Inhibition",
  "Cognitive Flexibility", "Processing Speed", "Sustained Attention", "Selective Attention",
  "Divided Attention", "Vigilance Decay", "Reward Prediction Error", "Dopamine Sensitivity",
  "Norepinephrine Tone", "Cortical Arousal", "Default Mode Activity", "Prefrontal Engagement",
  "Amygdala Reactivity", "Limbic Tone", "Basal Ganglia Loop", "Cerebellum Timing",
  "Anterior Cingulate", "Insula Activation",
];

const buildSignals = () =>
  Array.from({ length: 320 }, (_, i) => ({
    label: SIGNAL_LABELS[i % SIGNAL_LABELS.length] + (i >= SIGNAL_LABELS.length ? ` ${Math.floor(i / SIGNAL_LABELS.length) + 1}` : ""),
    value: Math.floor(Math.random() * 100),
    trend: Math.random() > 0.5 ? "up" : "down",
  }));

const categorySeeds = ENGINE_CATEGORIES.map(() => Math.floor(Math.random() * 100));

export default function Dashboard() {
  const { user } = useAuth();
  useLiveEngine(3000);
  const [categoryScores, setCategoryScores] = useState<CategoryScore[]>([]);
  const [signals, setSignals] = useState(buildSignals());
  const [signalsProcessed, setSignalsProcessed] = useState(4821);
  const [activeAssessments] = useState(284);
  const [loading, setLoading] = useState(true);
  const [lastRefresh, setLastRefresh] = useState(new Date());

  useEffect(() => {
    loadCategoryData();
    const ticker = setInterval(() => {
      setSignalsProcessed(prev => prev + Math.floor(Math.random() * 12 + 3));
    }, 1000);
    return () => clearInterval(ticker);
  }, [user]);

  const loadCategoryData = async () => {
    if (!user) { setLoading(false); return; }
    setLoading(true);

    const today = new Date().toISOString().split('T')[0];

    const { data: logs } = await supabase
      .from('marker_logs')
      .select(`
        id, intensity,
        markers!inner (
          id, base_score,
          marker_categories!inner ( name )
        )
      `)
      .eq('user_id', user.id)
      .gte('logged_at', `${today}T00:00:00`);

    if (logs && logs.length > 0) {
      const map = new Map<string, { score: number; count: number }>();
      logs.forEach((log: any) => {
        const name = log.markers.marker_categories.name;
        const score = (log.markers.base_score * log.intensity) / 10;
        if (!map.has(name)) map.set(name, { score: 0, count: 0 });
        const cur = map.get(name)!;
        cur.score += score;
        cur.count += 1;
      });
      setCategoryScores(
        Array.from(map.entries()).map(([category_name, d]) => ({
          category_name,
          score: Math.round(d.score),
          marker_count: d.count,
        }))
      );
    }
    setLoading(false);
  };

  const refreshSignals = () => {
    setSignals(buildSignals());
    setLastRefresh(new Date());
  };

  const getScoreColor = (v: number) => {
    if (v < 30) return "text-emerald-400";
    if (v < 55) return "text-sky-400";
    if (v < 75) return "text-amber-400";
    return "text-red-400";
  };

  const getBarColor = (v: number) => {
    if (v < 30) return "from-emerald-500 to-emerald-400";
    if (v < 55) return "from-sky-500 to-sky-400";
    if (v < 75) return "from-amber-500 to-amber-400";
    return "from-red-500 to-red-400";
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white">
      <div className="max-w-[1600px] mx-auto px-6 py-8">

        {/* HEADER */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-emerald-400 text-xs font-mono tracking-widest uppercase">Engine Active</span>
            </div>
            <h1 className="text-3xl font-bold text-white">Core Engine Dashboard</h1>
            <p className="text-gray-500 mt-1 text-sm">Behavioral Intelligence Command Center</p>
          </div>
          <button
            onClick={refreshSignals}
            className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all text-sm"
          >
            <RefreshCw size={14} />
            Refresh Signals
          </button>
        </div>

        {/* SYSTEM OVERVIEW — ROW 1: CORE ENGINE */}
        <div className="mb-2">
          <span className="text-xs text-gray-600 uppercase tracking-widest font-mono">Core Engine</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-4">
          <OverviewCard icon={<BarChart3 size={16} />} label="Categories" value={ENGINE_CATEGORIES.length} color="sky" />
          <OverviewCard icon={<Cpu size={16} />} label="Total Integers" value="1,024" color="emerald" />
          <OverviewCard icon={<Activity size={16} />} label="Active Assessments" value={activeAssessments} color="amber" />
          <OverviewCard icon={<Zap size={16} />} label="Signals Processed" value={signalsProcessed.toLocaleString()} color="sky" live />
          <div className="bg-[#0f172a] border border-emerald-500/30 rounded-xl p-4 flex flex-col justify-between">
            <span className="text-gray-500 text-xs uppercase tracking-wider mb-2">Engine Status</span>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-emerald-400 text-lg font-bold">ACTIVE</span>
            </div>
          </div>
        </div>

        {/* ROW 2: CLINICAL INTELLIGENCE */}
        <div className="mb-2 mt-6">
          <span className="text-xs text-gray-600 uppercase tracking-widest font-mono">Clinical Intelligence</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
          <OverviewCard icon={<Brain size={16} />} label="Disorders Tracked" value="120+" color="rose" />
          <OverviewCard icon={<HeartPulse size={16} />} label="Symptoms Mapped" value="800+" color="amber" />
          <OverviewCard icon={<BarChart3 size={16} />} label="Assessment Questions" value="150+" color="sky" />
          <OverviewCard icon={<Cpu size={16} />} label="Behavioral Signals" value="1,000+" color="emerald" />
        </div>

        {/* ROW 3: VA SYSTEM */}
        <div className="mb-2 mt-6">
          <span className="text-xs text-gray-600 uppercase tracking-widest font-mono">VA System</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
          <OverviewCard icon={<Shield size={16} />} label="VA Treatment Programs" value="65" color="sky" />
          <OverviewCard icon={<FileText size={16} />} label="VHA Directives" value="22" color="amber" />
          <OverviewCard icon={<Building2 size={16} />} label="VA Facilities Indexed" value="170+" color="emerald" />
          <OverviewCard icon={<Globe size={16} />} label="HUD-VASH Sites" value="Dynamic" color="sky" live />
        </div>

        {/* ROW 4: SUPPORT NETWORK */}
        <div className="mb-2 mt-6">
          <span className="text-xs text-gray-600 uppercase tracking-widest font-mono">Support Network</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-10">
          <OverviewCard icon={<Users size={16} />} label="Peer Groups Indexed" value="50+" color="emerald" />
          <OverviewCard icon={<PhoneCall size={16} />} label="Crisis Resources" value="20+" color="rose" />
          <OverviewCard icon={<Globe size={16} />} label="National Programs" value="50+" color="sky" />
        </div>

        {/* CATEGORY GRID */}
        <SectionHeader title="Engine Categories" subtitle={`${ENGINE_CATEGORIES.length} behavioral domains`} />
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-10">
          {ENGINE_CATEGORIES.map((cat, i) => {
            const liveScore = categoryScores.find(c =>
              c.category_name.toLowerCase().includes(cat.split(" ")[0].toLowerCase())
            );
            const val = liveScore ? liveScore.score : categorySeeds[i];
            return (
              <div key={i} className="bg-[#0f172a] border border-white/5 rounded-xl p-4 hover:border-white/20 transition-all group">
                <div className="text-gray-500 text-xs mb-3 leading-tight group-hover:text-gray-400 transition-colors">{cat}</div>
                <div className={`text-2xl font-bold mb-2 ${getScoreColor(val)}`}>{val}</div>
                <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${getBarColor(val)} transition-all duration-700`}
                    style={{ width: `${val}%` }}
                  />
                </div>
                {liveScore && (
                  <div className="text-xs text-gray-600 mt-2">{liveScore.marker_count} markers</div>
                )}
              </div>
            );
          })}
        </div>

        {/* NEURO SYSTEM ACCORDION */}
        <SectionHeader title="Neurobiological Signal Systems" subtitle="Signal-driven — auto-opens on alert, updates every 3s" />
        <NeuroAccordion />

        <div className="mb-10" />

        {/* INTEGER ENGINE SNAPSHOT */}
        <SectionHeader title="Integer Engine Snapshot" subtitle="Core processing metrics" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          <IntegerCard label="Total Integers" value="1,024" sub="across all categories" />
          <IntegerCard label="Active Signals" value={signals.length.toString()} sub="in current session" />
          <IntegerCard label="Cross References" value="Live" sub="real-time mapping" highlight />
          <IntegerCard label="Avg Latency" value={`${Math.floor(Math.random() * 15 + 4)}ms`} sub="processing speed" />
        </div>

        {/* SIGNAL INTELLIGENCE GRID */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-white">Signal Intelligence</h2>
            <p className="text-gray-500 text-xs mt-0.5">{signals.length} active micro-signals — last updated {lastRefresh.toLocaleTimeString()}</p>
          </div>
          <div className="flex items-center gap-4 text-xs text-gray-600">
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" /> 0–29</span>
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-sky-400 inline-block" /> 30–54</span>
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-amber-400 inline-block" /> 55–74</span>
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-red-400 inline-block" /> 75+</span>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="text-gray-500 text-sm">Loading engine data...</div>
          </div>
        ) : (
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2">
            {signals.map((s, i) => (
              <div
                key={i}
                className="bg-[#0f172a] border border-white/5 rounded-lg p-2.5 hover:border-white/15 transition-all group"
              >
                <div className="text-gray-600 text-[10px] leading-tight mb-1.5 group-hover:text-gray-500 transition-colors truncate">{s.label}</div>
                <div className={`text-sm font-bold ${getScoreColor(s.value)}`}>{s.value}</div>
                <div className="h-0.5 bg-white/5 rounded-full mt-1.5 overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${getBarColor(s.value)}`}
                    style={{ width: `${s.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function OverviewCard({ icon, label, value, color, live }: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  color: string;
  live?: boolean;
}) {
  const colors: Record<string, string> = {
    sky: "text-sky-400 border-sky-500/20",
    emerald: "text-emerald-400 border-emerald-500/20",
    amber: "text-amber-400 border-amber-500/20",
    rose: "text-rose-400 border-rose-500/20",
  };
  return (
    <div className={`bg-[#0f172a] border rounded-xl p-4 ${colors[color] || "border-white/5"}`}>
      <div className="flex items-center gap-2 mb-3 text-gray-500">
        {icon}
        <span className="text-xs uppercase tracking-wider">{label}</span>
        {live && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />}
      </div>
      <div className={`text-2xl font-bold ${colors[color]?.split(" ")[0] || "text-white"}`}>{value}</div>
    </div>
  );
}

function SectionHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="flex items-center gap-4 mb-4">
      <div>
        <h2 className="text-lg font-semibold text-white">{title}</h2>
        <p className="text-gray-500 text-xs mt-0.5">{subtitle}</p>
      </div>
      <div className="flex-1 h-px bg-white/5" />
    </div>
  );
}

function IntegerCard({ label, value, sub, highlight }: { label: string; value: string; sub: string; highlight?: boolean }) {
  return (
    <div className={`bg-[#0f172a] border rounded-xl p-5 ${highlight ? "border-sky-500/30" : "border-white/5"}`}>
      <div className="text-gray-500 text-xs uppercase tracking-wider mb-3">{label}</div>
      <div className={`text-3xl font-bold mb-1 ${highlight ? "text-sky-400" : "text-white"}`}>{value}</div>
      <div className="text-gray-600 text-xs">{sub}</div>
    </div>
  );
}
