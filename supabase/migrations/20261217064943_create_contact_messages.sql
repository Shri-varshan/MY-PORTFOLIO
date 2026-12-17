/*
# Create contact_messages table for portfolio contact form

1. New Tables
- `contact_messages`
  - `id` (uuid, primary key, default gen_random_uuid())
  - `name` (text, not null) — sender's name from the contact form
  - `email` (text, not null) — sender's email for replies
  - `message` (text, not null) — the message body
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `contact_messages`.
- The table is write-only from the public site: no anon SELECT/UPDATE/DELETE
  policies are created, so visitors can only INSERT (via the edge function)
  and nobody can read other people's submissions through the Data API.
- Grant INSERT (id, name, email, message columns only) to anon and
  authenticated, matching the insert the edge function performs.
- Grant SELECT, INSERT on the table to service_role, which the edge function
  uses to persist messages and read them back for notification purposes.
  service_role bypasses RLS but still needs explicit grants.

3. Notes
- Single-tenant portfolio: no sign-in, no user_id column, no auth.uid() usage.
- Messages are intended to be read by the site owner out-of-band (e.g. via
  email notification from the edge function or the Supabase dashboard).
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

GRANT INSERT (id, name, email, message) ON contact_messages TO anon, authenticated;

GRANT SELECT, INSERT ON contact_messages TO service_role;
