const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY;
const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

if (!SUPABASE_URL || !SUPABASE_ANON_KEY || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
  throw new Error('Set SUPABASE_URL, SUPABASE_ANON_KEY, ADMIN_EMAIL, and ADMIN_PASSWORD.');
}

async function main() {
  const loginRes = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'apikey': SUPABASE_ANON_KEY },
    body: JSON.stringify({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD })
  });
  const loginData = await loginRes.json();
  const token = loginData.access_token;
  console.log('Login success:', !!token);

  // Try RPC exec_sql if available
  const rpcRes = await fetch(`${SUPABASE_URL}/rest/v1/rpc/exec_sql`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'apikey': SUPABASE_ANON_KEY,
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({
      query: `
        ALTER TABLE site_settings 
        ADD COLUMN IF NOT EXISTS whatsapp_number text DEFAULT '01318126412',
        ADD COLUMN IF NOT EXISTS quick_faqs jsonb DEFAULT '[]'::jsonb,
        ADD COLUMN IF NOT EXISTS stats_items jsonb DEFAULT '[]'::jsonb;
      `
    })
  });
  console.log('RPC exec_sql status:', rpcRes.status, await rpcRes.text());
}

main();
