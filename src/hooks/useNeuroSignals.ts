import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { neuroSystems, NeuroSystem, NeuroMetric } from '../data/neuroSystems';

export interface LiveMetric extends NeuroMetric {
  prevValue: number;
  driftDelta: number;
  isAlert: boolean;
}

export interface LiveSystem extends Omit<NeuroSystem, 'metrics'> {
  metrics: LiveMetric[];
  avgValue: number;
  isAlertOpen: boolean;
  hasDriftSpike: boolean;
}

interface DbSignal {
  system_key: string;
  metric_label: string;
  value: number;
  prev_value: number;
  alert: boolean;
}

function buildLiveSystems(dbSignals: DbSignal[]): LiveSystem[] {
  return neuroSystems.map(sys => {
    const metrics: LiveMetric[] = sys.metrics.map(m => {
      const db = dbSignals.find(
        s => s.system_key === sys.systemKey && s.metric_label === m.dbKey
      );
      const value = db ? db.value : m.value;
      const prevValue = db ? db.prev_value : m.value;
      const driftDelta = value - prevValue;
      const isAlert = db ? db.alert : value >= sys.alertThreshold;
      return { ...m, value, prevValue, driftDelta, isAlert };
    });

    const avgValue = Math.round(
      metrics.reduce((sum, m) => sum + m.value, 0) / metrics.length
    );
    const isAlertOpen = avgValue >= sys.alertThreshold;
    const hasDriftSpike = metrics.some(m => m.driftDelta >= 10);

    return { ...sys, metrics, avgValue, isAlertOpen, hasDriftSpike };
  });
}

export function useNeuroSignals(userId: string | undefined) {
  const [liveSystems, setLiveSystems] = useState<LiveSystem[]>(() =>
    buildLiveSystems([])
  );
  const [initialized, setInitialized] = useState(false);

  const seedSignals = useCallback(async (uid: string) => {
    const rows = neuroSystems.flatMap(sys =>
      sys.metrics.map(m => ({
        user_id: uid,
        system_key: sys.systemKey,
        metric_label: m.dbKey,
        value: m.value,
        prev_value: m.value,
        alert: m.value >= sys.alertThreshold,
      }))
    );

    await supabase
      .from('neuro_signals')
      .upsert(rows, { onConflict: 'user_id,system_key,metric_label', ignoreDuplicates: true });
  }, []);

  const loadSignals = useCallback(async (uid: string) => {
    const { data } = await supabase
      .from('neuro_signals')
      .select('system_key, metric_label, value, prev_value, alert')
      .eq('user_id', uid);

    if (!data || data.length === 0) {
      await seedSignals(uid);
      const { data: seeded } = await supabase
        .from('neuro_signals')
        .select('system_key, metric_label, value, prev_value, alert')
        .eq('user_id', uid);
      setLiveSystems(buildLiveSystems(seeded ?? []));
    } else {
      setLiveSystems(buildLiveSystems(data));
    }
    setInitialized(true);
  }, [seedSignals]);

  useEffect(() => {
    if (!userId) return;

    loadSignals(userId);

    const channel = supabase
      .channel(`neuro_signals:${userId}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'neuro_signals',
          filter: `user_id=eq.${userId}`,
        },
        () => {
          loadSignals(userId);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [userId, loadSignals]);

  const updateSignal = useCallback(
    async (systemKey: string, metricDbKey: string, newValue: number) => {
      if (!userId) return;

      const current = liveSystems
        .find(s => s.systemKey === systemKey)
        ?.metrics.find(m => m.dbKey === metricDbKey);

      const sys = neuroSystems.find(s => s.systemKey === systemKey);
      const prevValue = current?.value ?? newValue;

      await supabase
        .from('neuro_signals')
        .update({
          prev_value: prevValue,
          value: newValue,
          alert: newValue >= (sys?.alertThreshold ?? 65),
          updated_at: new Date().toISOString(),
        })
        .eq('user_id', userId)
        .eq('system_key', systemKey)
        .eq('metric_label', metricDbKey);
    },
    [userId, liveSystems]
  );

  return { liveSystems, initialized, updateSignal };
}
