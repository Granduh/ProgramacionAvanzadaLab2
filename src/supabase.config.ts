import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://supabaseurl.supabase.co';
const SUPABASE_KEY = 'supabasekey';

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
