/*
  # Behavior Tracking Database Schema

  ## New Tables
  
  ### `ideas`
  - `id` (uuid, primary key)
  - `user_id` (uuid, references auth.users)
  - `content` (text, the idea content)
  - `created_at` (timestamptz, default now())
  
  ### `thoughts`
  - `id` (uuid, primary key)
  - `user_id` (uuid, references auth.users)
  - `content` (text, the thought content)
  - `created_at` (timestamptz, default now())
  
  ## Security
  
  - Enable RLS on both tables
  - Add policies for authenticated users to:
    - Read their own ideas and thoughts
    - Insert their own ideas and thoughts
    - Update their own ideas and thoughts
    - Delete their own ideas and thoughts
*/

CREATE TABLE IF NOT EXISTS ideas (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  content text NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS thoughts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  content text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE ideas ENABLE ROW LEVEL SECURITY;
ALTER TABLE thoughts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own ideas"
  ON ideas
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own ideas"
  ON ideas
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own ideas"
  ON ideas
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own ideas"
  ON ideas
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can read own thoughts"
  ON thoughts
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own thoughts"
  ON thoughts
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own thoughts"
  ON thoughts
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own thoughts"
  ON thoughts
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);