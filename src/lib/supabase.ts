import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const getProducts = async (filters = {}) => {
  let query = supabase.from('products').select('*').eq('is_active', true);
  // Add filter logic
  return query;
};
