// Supabase client: accounts (sign in, sign up, password reset), the user_data
// table and the private "recordings" bucket. Keys come from .env locally and
// from the host's environment variables in production (see .env.example).
import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabaseReady = Boolean(url && key);

export const supabase = supabaseReady ? createClient(url, key) : null;
