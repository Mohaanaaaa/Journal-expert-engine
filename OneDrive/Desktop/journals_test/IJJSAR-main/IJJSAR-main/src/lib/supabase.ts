// src/lib/supabaseClient.ts
import { createClient } from '@supabase/supabase-js';

// Ensure your environment variables are correctly loaded (Step 2)
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error("Supabase environment variables not loaded!");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);