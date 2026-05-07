/*
  # Create engine_tasks table

  ## Summary
  Adds the `engine_tasks` table for the Behavioral Intelligence Engine feature.

  ## New Tables
  - `engine_tasks`
    - `id` (uuid, primary key)
    - `user_id` (uuid, FK to auth.users)
    - `name` (text) - task description
    - `completed` (boolean, default false)
    - `created_at` (timestamptz, default now())
    - `completed_at` (timestamptz, nullable)

  ## Security
  - RLS enabled
  - Users can only read, insert, update, and delete their own tasks
*/

CREATE TABLE IF NOT EXISTS engine_tasks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL DEFAULT '',
  completed boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  completed_at timestamptz
);

CREATE INDEX IF NOT EXISTS engine_tasks_user_id_idx ON engine_tasks (user_id);

ALTER TABLE engine_tasks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own tasks"
  ON engine_tasks FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own tasks"
  ON engine_tasks FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own tasks"
  ON engine_tasks FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own tasks"
  ON engine_tasks FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);
