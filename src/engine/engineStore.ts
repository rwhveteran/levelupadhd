export type AlertCode =
  | "DRIFT_SPIKE"
  | "STRESS_CRITICAL"
  | "EXECUTION_FAILURE"
  | "ATTENTION_LOW"
  | "COGNITIVE_OVERLOAD"
  | "REWARD_COLLAPSE";

export interface EngineSignals {
  attention: number;
  drift: number;
  stress: number;
  execution: number;
  cognitive: number;
  reward: number;
  sleep: number;
}

export interface EngineState {
  signals: EngineSignals;
  alerts: AlertCode[];
  tick: number;
}

type Listener = () => void;

function computeAlerts(s: EngineSignals): AlertCode[] {
  const out: AlertCode[] = [];
  if (s.drift > 70) out.push("DRIFT_SPIKE");
  if (s.stress > 75) out.push("STRESS_CRITICAL");
  if (s.execution < 40) out.push("EXECUTION_FAILURE");
  if (s.attention < 35) out.push("ATTENTION_LOW");
  if (s.cognitive > 72) out.push("COGNITIVE_OVERLOAD");
  if (s.reward < 38) out.push("REWARD_COLLAPSE");
  return out;
}

const INITIAL_SIGNALS: EngineSignals = {
  attention: 61,
  drift: 54,
  stress: 46,
  execution: 68,
  cognitive: 59,
  reward: 52,
  sleep: 43,
};

let state: EngineState = {
  signals: INITIAL_SIGNALS,
  alerts: computeAlerts(INITIAL_SIGNALS),
  tick: 0,
};

const listeners = new Set<Listener>();

function notify() {
  listeners.forEach(fn => fn());
}

export const engineStore = {
  getSnapshot(): EngineState {
    return state;
  },

  subscribe(listener: Listener): () => void {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },

  updateSignal(key: keyof EngineSignals, value: number) {
    const newSignals = { ...state.signals, [key]: Math.max(0, Math.min(100, value)) };
    state = {
      signals: newSignals,
      alerts: computeAlerts(newSignals),
      tick: state.tick + 1,
    };
    notify();
  },

  tick() {
    const prev = state.signals;

    const nudge = (v: number) => {
      const delta = Math.floor(Math.random() * 15) - 7;
      return Math.max(0, Math.min(100, v + delta));
    };

    const newSignals: EngineSignals = {
      attention: nudge(prev.attention),
      drift: nudge(prev.drift),
      stress: nudge(prev.stress),
      execution: nudge(prev.execution),
      cognitive: nudge(prev.cognitive),
      reward: nudge(prev.reward),
      sleep: nudge(prev.sleep),
    };

    state = {
      signals: newSignals,
      alerts: computeAlerts(newSignals),
      tick: state.tick + 1,
    };
    notify();
  },
};
