import { createClient as createSupabaseClient } from '@supabase/supabase-js'

let supabaseInstance: any = null;

export const createClient = () => {
    if (supabaseInstance) return supabaseInstance;

    supabaseInstance = createSupabaseClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
            auth: {
                persistSession: true,
                autoRefreshToken: true,
                detectSessionInUrl: true,
                // Disable navigator lock to prevent the "LockManager" timeout error
                // which often happens in restricted browser environments or during rapid re-renders
                storageKey: 'hireflow-auth-token'
            }
        }
    );
    return supabaseInstance;
}
