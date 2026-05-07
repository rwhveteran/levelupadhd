/*
  # ADHD Marker System Database Schema

  1. New Tables
    - `marker_categories`
      - `id` (uuid, primary key)
      - `name` (text) - Category name (e.g., "Thought Patterns")
      - `primary_focus` (text) - What the category focuses on
      - `description` (text) - Detailed description
      - `display_order` (integer) - For consistent ordering
      - `created_at` (timestamptz)

    - `markers`
      - `id` (uuid, primary key)
      - `category_id` (uuid, foreign key to marker_categories)
      - `marker_id` (text) - Unique identifier (e.g., "TP001")
      - `name` (text) - Marker name
      - `description` (text) - What this marker tracks
      - `base_score` (integer) - Base severity score (0-100)
      - `created_at` (timestamptz)

    - `marker_logs`
      - `id` (uuid, primary key)
      - `user_id` (uuid, foreign key to auth.users)
      - `marker_id` (uuid, foreign key to markers)
      - `intensity` (integer) - User-reported intensity (1-10)
      - `notes` (text) - Optional user notes
      - `logged_at` (timestamptz)
      - `created_at` (timestamptz)

    - `daily_scores`
      - `id` (uuid, primary key)
      - `user_id` (uuid, foreign key to auth.users)
      - `date` (date) - The day being scored
      - `category_id` (uuid, foreign key to marker_categories)
      - `score` (integer) - Calculated daily score (0-100)
      - `marker_count` (integer) - Number of markers logged
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Users can only read/write their own marker logs and scores
    - Marker categories and markers are public (read-only for users)

  3. Indexes
    - Index on user_id for fast user data queries
    - Index on logged_at for time-based queries
    - Index on category_id for filtering
*/

-- Create marker_categories table
CREATE TABLE IF NOT EXISTS marker_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  primary_focus text NOT NULL,
  description text NOT NULL,
  display_order integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create markers table
CREATE TABLE IF NOT EXISTS markers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid REFERENCES marker_categories(id) ON DELETE CASCADE,
  marker_id text UNIQUE NOT NULL,
  name text NOT NULL,
  description text NOT NULL,
  base_score integer DEFAULT 10 CHECK (base_score >= 0 AND base_score <= 100),
  created_at timestamptz DEFAULT now()
);

-- Create marker_logs table
CREATE TABLE IF NOT EXISTS marker_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  marker_id uuid REFERENCES markers(id) ON DELETE CASCADE NOT NULL,
  intensity integer DEFAULT 5 CHECK (intensity >= 1 AND intensity <= 10),
  notes text DEFAULT '',
  logged_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

-- Create daily_scores table
CREATE TABLE IF NOT EXISTS daily_scores (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  date date NOT NULL,
  category_id uuid REFERENCES marker_categories(id) ON DELETE CASCADE,
  score integer DEFAULT 0 CHECK (score >= 0 AND score <= 100),
  marker_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(user_id, date, category_id)
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_marker_logs_user_id ON marker_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_marker_logs_logged_at ON marker_logs(logged_at);
CREATE INDEX IF NOT EXISTS idx_marker_logs_marker_id ON marker_logs(marker_id);
CREATE INDEX IF NOT EXISTS idx_daily_scores_user_id ON daily_scores(user_id);
CREATE INDEX IF NOT EXISTS idx_daily_scores_date ON daily_scores(date);
CREATE INDEX IF NOT EXISTS idx_markers_category_id ON markers(category_id);

-- Enable RLS
ALTER TABLE marker_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE markers ENABLE ROW LEVEL SECURITY;
ALTER TABLE marker_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_scores ENABLE ROW LEVEL SECURITY;

-- RLS Policies for marker_categories (public read)
CREATE POLICY "Anyone can view marker categories"
  ON marker_categories FOR SELECT
  TO authenticated
  USING (true);

-- RLS Policies for markers (public read)
CREATE POLICY "Anyone can view markers"
  ON markers FOR SELECT
  TO authenticated
  USING (true);

-- RLS Policies for marker_logs
CREATE POLICY "Users can view own marker logs"
  ON marker_logs FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own marker logs"
  ON marker_logs FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own marker logs"
  ON marker_logs FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own marker logs"
  ON marker_logs FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- RLS Policies for daily_scores
CREATE POLICY "Users can view own daily scores"
  ON daily_scores FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own daily scores"
  ON daily_scores FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own daily scores"
  ON daily_scores FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own daily scores"
  ON daily_scores FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Insert marker categories
INSERT INTO marker_categories (name, primary_focus, description, display_order) VALUES
  ('Thought Patterns', 'Cognitive generation and flow', 'Tracks idea velocity, expansion, and fragmentation of thoughts in real time', 1),
  ('Execution Behavior', 'Task completion', 'Measures ability to initiate, continue, and complete tasks', 2),
  ('Project Patterns', 'Workflow behavior', 'Captures project lifecycle and completion patterns', 3),
  ('Drift Detection', 'Focus stability', 'Identifies breakdown in attention and task continuity', 4),
  ('Overload Signals', 'Cognitive capacity', 'Detects when workload exceeds mental capacity', 5)
ON CONFLICT DO NOTHING;

-- Insert Thought Patterns markers
DO $$
DECLARE
  category_id uuid;
BEGIN
  SELECT id INTO category_id FROM marker_categories WHERE name = 'Thought Patterns';
  
  IF category_id IS NOT NULL THEN
    INSERT INTO markers (category_id, marker_id, name, description, base_score) VALUES
      (category_id, 'TP001', 'Rapid idea generation spike', 'Sudden increase in idea output', 15),
      (category_id, 'TP002', 'Thought chaining', 'Continuous idea linking without closure', 20),
      (category_id, 'TP003', 'Repeating concepts', 'Revisiting same ideas repeatedly', 18),
      (category_id, 'TP004', 'Over-expansion', 'Simple ideas become overly complex', 22),
      (category_id, 'TP005', 'Topic switching', 'Jumping topics mid-thought', 25)
    ON CONFLICT (marker_id) DO NOTHING;
  END IF;
END $$;

-- Insert Execution Behavior markers
DO $$
DECLARE
  category_id uuid;
BEGIN
  SELECT id INTO category_id FROM marker_categories WHERE name = 'Execution Behavior';
  
  IF category_id IS NOT NULL THEN
    INSERT INTO markers (category_id, marker_id, name, description, base_score) VALUES
      (category_id, 'EB001', 'Task started but not completed', 'Initiation without follow-through', 30),
      (category_id, 'EB002', 'Task restarted repeatedly', 'Multiple attempts without completion', 28),
      (category_id, 'EB003', 'Switching tasks early', 'Leaving tasks unfinished', 25),
      (category_id, 'EB004', 'Delayed initiation', 'Difficulty starting tasks', 20),
      (category_id, 'EB005', 'Completion under pressure', 'Tasks only completed when urgent', 22)
    ON CONFLICT (marker_id) DO NOTHING;
  END IF;
END $$;