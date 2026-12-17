/*
# Create public documents storage bucket for resume + certificates

1. Storage changes
- Creates a new Storage bucket named `documents` (public read).
- Holds the site owner's resume PDF and certification documents, organized as:
  - `resume.pdf`
  - `certificates/<name>.pdf`

2. Security
- The bucket is PUBLIC for reads: anyone can view/download files through the
  public URL, which is intentional — these are marketing/portfolio documents
  the owner wants visitors to see.
- Writes stay locked down: no storage policies grant insert/update/delete to
  anon or authenticated, so only the dashboard/service key can upload files.
- This migration only provisions the bucket; no table or RLS changes.

3. Notes
- Idempotent: `on conflict (id) do nothing` makes re-running safe.
- Files are uploaded out-of-band (via the Supabase dashboard) by the owner;
  until then the viewer shows a friendly "not uploaded yet" state.
*/

INSERT INTO storage.buckets (id, name, public)
VALUES ('documents', 'documents', true)
ON CONFLICT (id) DO NOTHING;
