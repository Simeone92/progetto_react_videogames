import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;


console.log("Supabase URL:", supabaseUrl ? "OK" : "MANCANTE");
console.log("Supabase ANON KEY:", supabaseAnonKey ? "OK" : "MANCANTE");

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error("Variabili d'ambiente mancanti (VITE_SUPABASE_URL o VITE_SUPABASE_ANON_KEY)");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);