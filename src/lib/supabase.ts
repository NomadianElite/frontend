import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

if (!supabaseUrl || !supabasePublishableKey) {
    if (import.meta.env.DEV) console.warn('Supabase credentials not configured')
}

export const supabase = createClient(
    supabaseUrl || '',
    supabasePublishableKey || '',
    {
        db: {
            schema: 'api'
        }
    }
)
