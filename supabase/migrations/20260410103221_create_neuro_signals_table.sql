/*
  # Create neuro_signals table

  ## Summary
  Stores live neurobiological signal readings per user, keyed by system and metric label.
  These power the real-time accordion expansion on the Dashboard.

  ## New Tables
  - `neuro_signals`
    - `id` (uuid, PK)
    - `user_id` (uuid, FK → auth.users)
    - `system_key` (text) — slug identifier for the neurobiological subsystem (e.g. "attention")
    - `metric_label` (text) — human-readable signal name
    - `value` (integer 0–100) — current signal intensity
    - `prev_value` (integer) — previous reading for drift detection
    - `alert` (boolean) — true when value crosses threshold requiring attention
    - `updated_at` (timestamptz) — last write timestamp

  ## Security
  - RLS enabled
  - Authenticated users can only read/write their own signals
*/

CREATE TABLE IF NOT EXISTS neuro_signals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  system_key text NOT NULL DEFAULT '',
  metric_label text NOT NULL DEFAULT '',
  value integer NOT NULL DEFAULT 0 CHECK (value >= 0 AND value <= 100),
  prev_value integer NOT NULL DEFAULT 0 CHECK (prev_value >= 0 AND prev_value <= 100),
  alert boolean NOT NULL DEFAULT false,
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS neuro_signals_user_system_idx ON neuro_signals (user_id, system_key);
CREATE UNIQUE INDEX IF NOT EXISTS neuro_signals_user_metric_idx ON neuro_signals (user_id, system_key, metric_label);

ALTER TABLE neuro_signals ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can select own neuro signals"
  ON neuro_signals FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own neuro signals"
  ON neuro_signals FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own neuro signals"
  ON neuro_signals FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own neuro signals"
  ON neuro_signals FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);
