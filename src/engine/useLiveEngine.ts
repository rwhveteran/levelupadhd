import { useEffect } from "react";
import { useSyncExternalStore } from "react";
import { engineStore, EngineState } from "./engineStore";

export function useLiveEngine(intervalMs = 3000) {
  useEffect(() => {
    const id = setInterval(() => engineStore.tick(), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
}

export function useEngineState(): EngineState {
  return useSyncExternalStore(engineStore.subscribe, engineStore.getSnapshot);
}
