import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { full_name, email, attendance_mairie, attendance_domaine, dietary, dietary_other, staying_overnight, message } = body

    // Basic server-side validation
    if (!full_name?.trim() || !attendance_mairie || !attendance_domaine) {
      return NextResponse.json(
        { error: 'Missing required fields: full_name, attendance_mairie, attendance_domaine' },
        { status: 400 }
      )
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

    if (!supabaseUrl || !supabaseKey) {
      return NextResponse.json({ error: 'Supabase not configured' }, { status: 500 })
    }

    const supabase = createClient(supabaseUrl, supabaseKey)

    const { error } = await supabase.from('rsvp_responses').insert({
      full_name: full_name.trim(),
      email: email?.trim() || '',
      attendance_mairie,
      attendance_domaine,
      dietary: Array.isArray(dietary) ? dietary : [],
      dietary_other: dietary_other?.trim() || '',
      staying_overnight: staying_overnight || '',
      message: message?.trim() || '',
      submitted_at: new Date().toISOString(),
    })

    if (error) {
      console.error('Supabase error:', error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ success: true }, { status: 200 })
  } catch (err) {
    console.error('RSVP route error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
