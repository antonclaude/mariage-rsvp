import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export interface RSVPPayload {
  full_name: string
  attendance: string
  dietary: string[]
  dietary_other: string
  staying_overnight: string
  message: string
}
