import { createClient } from '@supabase/supabase-js';

// Suporta variáveis de ambiente da Vercel (VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY)
// e inclui a Publishable Key fornecida como fallback seguro
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  'sb_publishable_zOm8YnOkuQbqAPJhVdbXlQ_ss2pEkZj';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;
