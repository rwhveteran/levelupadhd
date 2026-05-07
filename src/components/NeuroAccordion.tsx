import { useState, useEffect, useRef } from "react";
import { ChevronRight, AlertTriangle, TrendingUp, TrendingDown, Minus, Zap, Activity, ChevronDown } from "lucide-react";
import { useEngineState } from "../engine/useLiveEngine";
import { buildSystems, EngineSystem, EngineMetric } from "../engine/buildSystems";
import { AlertCode } from "../engine/engineStore";

export default function NeuroAccordion() {
  const { signals, alerts, tick } = useEngineState();
  const systems = buildSystems(signals);

  return (
    <div className="space-y-2 mt-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs text-emerald-400 font-mono tracking-widest uppercase">Engine Live</span>
          <span className="text-xs text-gray-600 font-mono">tick #{tick}</span>
        </div>
        {alerts.length > 0 && (
          <div className="flex items-center gap-1.5">
            {alerts.map(a => (
              <AlertBadge key={a} code={a} />
            ))}
          </div>
        )}
      </div>
      {systems.map((sys) => (
        <AccordionItem key={sys.id} system={sys} activeAlerts={alerts} />
      ))}
    </div>
  );
}

function AlertBadge({ code }: { code: AlertCode }) {
  const labels: Record<AlertCode, string> = {
    DRIFT_SPIKE: "Drift",
    STRESS_CRITICAL: "Stress",
    EXECUTION_FAILURE: "Exec Fail",
    ATTENTION_LOW: "Attention",
    COGNITIVE_OVERLOAD: "Cognitive",
    REWARD_COLLAPSE: "Reward",
  };
  return (
    <span className="flex items-center gap-1 text-[10px] font-mono px-1.5 py-0.5 rounded bg-red-500/15 text-red-400 border border-red-500/30 animate-pulse">
      <AlertTriangle size={9} />
      {labels[code]}
    </span>
  );
}

function AccordionItem({
  system,
  activeAlerts,
}: {
  system: EngineSystem;
  activeAlerts: AlertCode[];
}) {
  const shouldAutoOpen = system.triggeredBy.some(a => activeAlerts.includes(a));
  const [open, setOpen] = useState(shouldAutoOpen);
  const prevAlerts = useRef<AlertCode[]>(activeAlerts);

  useEffect(() => {
    const wasTriggered = system.triggeredBy.some(a => prevAlerts.current.includes(a));
    const isTriggered = system.triggeredBy.some(a => activeAlerts.includes(a));
    if (!wasTriggered && isTriggered) {
      setOpen(true);
    }
    prevAlerts.current = activeAlerts;
  }, [activeAlerts, system.triggeredBy]);

  const riskColor =
    system.risk >= 70 ? "text-red-400 border-red-500/30 bg-red-500/10" :
    system.risk >= 50 ? "text-amber-400 border-amber-500/30 bg-amber-500/10" :
    "text-emerald-400 border-emerald-500/30 bg-emerald-500/10";

  const borderColor =
    shouldAutoOpen ? "border-red-500/40" :
    system.risk >= 65 ? "border-amber-500/30" :
    "border-blue-500/20";

  return (
    <div className={`bg-[#0F2948] border rounded-lg overflow-hidden transition-all duration-300 ${borderColor}`}>
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between px-4 py-3 cursor-pointer hover:bg-blue-500/10 transition-colors text-left"
      >
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div className={`w-2 h-2 rounded-full flex-shrink-0 transition-colors ${
            shouldAutoOpen ? "bg-red-400 animate-pulse" :
            system.risk >= 65 ? "bg-amber-400 animate-pulse" :
            "bg-blue-400"
          }`} />

          <span className="text-white text-sm font-medium truncate">{system.title}</span>

          <span className="text-xs bg-blue-500/20 px-2 py-0.5 rounded text-blue-300 flex-shrink-0">
            {system.count} signals
          </span>

          <span className={`text-xs border px-2 py-0.5 rounded flex-shrink-0 ${riskColor}`}>
            risk {system.risk}
          </span>

          {shouldAutoOpen && (
            <span className="flex items-center gap-1 text-xs text-red-400 flex-shrink-0">
              <AlertTriangle size={10} />
              Alert
            </span>
          )}

          {system.risk >= 65 && !shouldAutoOpen && (
            <span className="flex items-center gap-1 text-xs text-amber-400 flex-shrink-0">
              <Zap size={10} />
              Elevated
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 flex-shrink-0 ml-2">
          <RiskBar value={system.risk} />
          <ChevronRight
            size={14}
            className={`text-blue-300 transition-transform duration-200 ${open ? "rotate-90" : ""}`}
          />
        </div>
      </button>

      <div
        className={`overflow-hidden transition-all duration-300 ${
          open ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 pb-4 border-t border-blue-500/10">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mt-3">
            {system.metrics.map((m, i) => (
              <MetricCard key={i} metric={m} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function RiskBar({ value }: { value: number }) {
  const color =
    value >= 70 ? "bg-red-500" :
    value >= 50 ? "bg-amber-500" :
    "bg-emerald-500";
  return (
    <div className="w-16 h-1.5 bg-gray-800 rounded-full overflow-hidden hidden sm:block">
      <div
        className={`h-full rounded-full transition-all duration-700 ${color}`}
        style={{ width: `${value}%` }}
      />
    </div>
  );
}

function MetricCard({ metric }: { metric: EngineMetric }) {
  const [open, setOpen] = useState(false);
  const v = metric.value;
  const prev = metric.prevValue ?? v;
  const delta = v - prev;

  const status =
    v >= 70 ? "High" :
    v >= 50 ? "Moderate" :
    "Low";

  const textColor =
    v >= 70 ? "text-red-400" :
    v >= 50 ? "text-amber-400" :
    "text-emerald-400";

  const statusBg =
    v >= 70 ? "bg-red-500/10 text-red-400 border-red-500/20" :
    v >= 50 ? "bg-amber-500/10 text-amber-400 border-amber-500/20" :
    "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";

  const barColor =
    v >= 70 ? "bg-red-500" :
    v >= 50 ? "bg-amber-500" :
    "bg-emerald-500";

  const DriftIcon =
    delta > 5 ? TrendingUp :
    delta < -5 ? TrendingDown :
    Math.abs(delta) === 0 ? Activity :
    Minus;

  const driftColor =
    delta > 5 ? "text-red-400" :
    delta < -5 ? "text-emerald-400" :
    "text-gray-600";

  const weightedAvg = metric.integers.length > 0
    ? Math.round(metric.integers.reduce((s, i) => s + i.value, 0) / metric.integers.length)
    : v;

  return (
    <div className="bg-[#020617] border border-white/5 rounded-lg group hover:border-white/10 transition-colors overflow-hidden">
      <div className="p-3">
        <div className="flex items-start justify-between mb-2">
          <div className="text-[11px] text-gray-400 leading-tight pr-1 font-medium">
            {metric.label}
          </div>
          <DriftIcon size={10} className={`flex-shrink-0 mt-0.5 ${driftColor}`} />
        </div>

        <div className={`text-lg font-bold ${textColor}`}>{v}%</div>

        <div className="h-1 mt-1.5 mb-2 bg-gray-800 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-700 ${barColor}`}
            style={{ width: `${v}%` }}
          />
        </div>

        <span className={`inline-flex items-center text-[10px] font-mono px-1.5 py-0.5 rounded border ${statusBg}`}>
          {status}
        </span>

        {metric.explanation && (
          <p className="text-[10px] text-gray-500 mt-2 leading-relaxed">
            {metric.explanation}
          </p>
        )}

        {metric.integers.length > 0 && (
          <button
            onClick={() => setOpen(o => !o)}
            className="flex items-center gap-1 text-[10px] text-blue-400 hover:text-blue-300 mt-2 transition-colors"
          >
            <ChevronDown
              size={10}
              className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
            />
            {open ? "Hide" : "View"} {metric.integers.length} signals
          </button>
        )}
      </div>

      {open && metric.integers.length > 0 && (
        <div className="border-t border-white/5 px-3 pb-3 pt-2">
          <div className="space-y-1.5">
            {metric.integers.map((int, idx) => (
              <div key={idx} className="flex items-center justify-between gap-2">
                <span className="text-[10px] text-gray-500 truncate flex-1">{int.name}</span>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <div className="w-12 h-0.5 bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        int.value >= 70 ? "bg-red-500" :
                        int.value >= 50 ? "bg-amber-500" :
                        "bg-emerald-500"
                      }`}
                      style={{ width: `${int.value}%` }}
                    />
                  </div>
                  <span className={`text-[10px] font-mono w-7 text-right ${
                    int.value >= 70 ? "text-red-400" :
                    int.value >= 50 ? "text-amber-400" :
                    "text-emerald-400"
                  }`}>{int.value}%</span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-2 pt-2 border-t border-white/5 flex justify-between items-center">
            <span className="text-[10px] text-gray-600">Weighted avg</span>
            <span className={`text-[10px] font-mono font-semibold ${textColor}`}>{weightedAvg}%</span>
          </div>
        </div>
      )}
    </div>
  );
}
