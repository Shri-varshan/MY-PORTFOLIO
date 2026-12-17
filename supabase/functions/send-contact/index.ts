import { createClient } from 'npm:@supabase/supabase-js@2.57.4';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return json({ error: 'Method not allowed' }, 405);
  }

  try {
    const payload = (await req.json()) as ContactPayload;
    const name = typeof payload.name === 'string' ? payload.name.trim() : '';
    const email = typeof payload.email === 'string' ? payload.email.trim() : '';
    const message = typeof payload.message === 'string' ? payload.message.trim() : '';

    if (name.length < 2 || name.length > 120) {
      return json({ error: 'Invalid name' }, 400);
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) {
      return json({ error: 'Invalid email' }, 400);
    }
    if (message.length < 10 || message.length > 5000) {
      return json({ error: 'Invalid message' }, 400);
    }

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    );

    const { error } = await supabase.from('contact_messages').insert({ name, email, message });
    if (error) {
      console.error('Insert failed:', error.message);
      return json({ error: 'Could not save message' }, 500);
    }

    return json({ ok: true });
  } catch (err) {
    console.error('send-contact error:', err instanceof Error ? err.message : err);
    return json({ error: 'Unexpected error' }, 500);
  }
});
