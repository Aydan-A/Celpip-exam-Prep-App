// Supabase client: accounts (sign in, sign up, password reset), the user_data
// table and the private "recordings" bucket.
//
// The project URL and the publishable key are public by design: they ship in
// every browser bundle, and the data is protected by row-level security
// (supabase/schema.sql), not by hiding them. So they live here as defaults,
// and .env / the host's environment variables can still override them. This
// keeps sign-in working even if a deploy is built without the variables
// (the Vercel build once had VITE_SUPABASE_ANON_KEY empty).
// Never put the service_role / secret key here or anywhere in the frontend.
import { createClient } from '@supabase/supabase-js';

const DEFAULT_URL = 'https://kcydwmdxvtvdzefyzcsp.supabase.co';
const DEFAULT_KEY = 'sb_publishable_-jCiYGbiDeux6b9fq8Luzg_i8ngvOmq';

const env = import.meta.env;
const url = env.VITE_SUPABASE_URL || DEFAULT_URL;
const key = env.VITE_SUPABASE_ANON_KEY || env.VITE_SUPABASE_PUBLISHABLE_KEY || DEFAULT_KEY;

export const supabaseReady = Boolean(url && key);

export const supabase = supabaseReady ? createClient(url, key) : null;
