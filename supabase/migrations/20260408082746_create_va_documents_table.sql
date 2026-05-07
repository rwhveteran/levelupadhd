/*
  # VA Program Documents Table

  ## Summary
  Creates the infrastructure for storing and managing VA program documents and PDFs.

  ## New Tables
  - `va_documents`
    - `id` (uuid, PK) - unique document identifier
    - `user_id` (uuid, FK to auth.users) - owner of the document
    - `title` (text) - document display title
    - `description` (text) - optional description of the document
    - `file_name` (text) - original file name
    - `file_path` (text) - storage path in Supabase Storage
    - `file_size` (bigint) - file size in bytes
    - `mime_type` (text) - file MIME type (application/pdf, etc.)
    - `category` (text) - document category (e.g., 'HUD-VASH', 'Medical', 'Benefits', 'Housing', 'General')
    - `tags` (text[]) - searchable tags array
    - `is_public` (boolean) - whether document is shared across all users
    - `created_at` (timestamptz) - upload timestamp
    - `updated_at` (timestamptz) - last update timestamp

  ## Security
  - RLS enabled: users can only access their own documents or public documents
  - Separate policies for SELECT, INSERT, UPDATE, DELETE

  ## Storage
  - Creates 'va-documents' storage bucket for file storage
*/

-- Create va_documents table
CREATE TABLE IF NOT EXISTS va_documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  title text NOT NULL,
  description text DEFAULT '',
  file_name text NOT NULL,
  file_path text NOT NULL,
  file_size bigint DEFAULT 0,
  mime_type text DEFAULT 'application/pdf',
  category text DEFAULT 'General',
  tags text[] DEFAULT '{}',
  is_public boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS va_documents_user_id_idx ON va_documents(user_id);
CREATE INDEX IF NOT EXISTS va_documents_category_idx ON va_documents(category);
CREATE INDEX IF NOT EXISTS va_documents_created_at_idx ON va_documents(created_at DESC);

-- Enable RLS
ALTER TABLE va_documents ENABLE ROW LEVEL SECURITY;

-- SELECT: users can view their own documents or public documents
CREATE POLICY "Users can view own or public documents"
  ON va_documents FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id OR is_public = true);

-- INSERT: users can upload their own documents
CREATE POLICY "Users can insert own documents"
  ON va_documents FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- UPDATE: users can update their own documents
CREATE POLICY "Users can update own documents"
  ON va_documents FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- DELETE: users can delete their own documents
CREATE POLICY "Users can delete own documents"
  ON va_documents FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Auto-update updated_at on changes
CREATE OR REPLACE FUNCTION update_va_documents_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER va_documents_updated_at
  BEFORE UPDATE ON va_documents
  FOR EACH ROW EXECUTE FUNCTION update_va_documents_updated_at();

-- Create storage bucket for VA documents (if storage extension is available)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'va-documents',
  'va-documents',
  false,
  52428800,
  ARRAY['application/pdf', 'image/png', 'image/jpeg', 'image/jpg', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
)
ON CONFLICT (id) DO NOTHING;

-- Storage policies for va-documents bucket
CREATE POLICY "Users can upload their own VA documents"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'va-documents' AND (storage.foldername(name))[1] = auth.uid()::text);

CREATE POLICY "Users can view their own VA documents"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (bucket_id = 'va-documents' AND (storage.foldername(name))[1] = auth.uid()::text);

CREATE POLICY "Users can delete their own VA documents"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'va-documents' AND (storage.foldername(name))[1] = auth.uid()::text);
