import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;
const adminEmail = process.env.ADMIN_EMAIL;
const adminPassword = process.env.ADMIN_PASSWORD;

if (!supabaseUrl || !supabaseKey || !adminEmail || !adminPassword) {
  throw new Error('Set SUPABASE_URL, SUPABASE_ANON_KEY, ADMIN_EMAIL, and ADMIN_PASSWORD.');
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function debugAll() {
  console.log('1. Signing in with configured admin email...');
  const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
    email: adminEmail,
    password: adminPassword,
  });

  if (authError) {
    console.error('CRITICAL AUTH ERROR:', authError);
    return;
  }
  console.log('Auth Successful! User UID:', authData.user.id);
  console.log('Session access_token present:', Boolean(authData.session.access_token));

  console.log('\n2. Testing RPC is_site_admin()...');
  const rpcRes = await supabase.rpc('is_site_admin');
  console.log('is_site_admin RPC:', rpcRes);

  console.log('\n3. Testing site_settings upsert...');
  const settingsRes = await supabase.from('site_settings').upsert({
    singleton: true,
    brand_name: 'Mentorio Pirojpur Test',
    hero_title: 'Test Title',
    hero_description: 'Test Desc',
    contact_email: 'miros.scarface.lab@gmail.com',
    contact_phone: '+880 1318126412',
    location: 'Dhaka',
    footer_description: 'Footer test',
    updated_at: new Date().toISOString(),
  }, { onConflict: 'singleton' });
  console.log('site_settings upsert:', settingsRes.error ? settingsRes.error : 'SUCCESS');

  console.log('\n4. Testing tutors insert...');
  const tutorRes = await supabase.from('tutors').insert({
    name: 'Debug Tutor',
    headline: 'Physics Specialist',
    subjects: ['Physics'],
    location: 'Dhaka',
    avatar_url: '',
    rating: 5,
    is_verified: true,
    is_featured: true,
  }).select();
  console.log('tutors insert:', tutorRes.error ? tutorRes.error : 'SUCCESS, ID: ' + tutorRes.data?.[0]?.id);

  if (tutorRes.data?.[0]?.id) {
    const id = tutorRes.data[0].id;
    console.log('\n5. Testing tutors update...');
    const updateRes = await supabase.from('tutors').update({ is_verified: false }).eq('id', id);
    console.log('tutors update:', updateRes.error ? updateRes.error : 'SUCCESS');

    console.log('\n6. Testing tutors delete...');
    const delRes = await supabase.from('tutors').delete().eq('id', id);
    console.log('tutors delete:', delRes.error ? delRes.error : 'SUCCESS');
  }
}

debugAll().catch(console.error);
