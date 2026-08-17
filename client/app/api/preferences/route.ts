import { NextResponse } from 'next/server'
import { z } from 'zod'
import { createClient } from '@/lib/supabase/server'

const schema = z.object({ preferred_styles: z.array(z.string().trim().max(40)).max(20).optional(), preferred_colors: z.array(z.string().trim().max(40)).max(20).optional(), sizes: z.record(z.string(), z.string().max(20)).optional(), budget_range: z.string().trim().max(40).optional(), climate: z.string().trim().max(40).optional() })

export async function GET() {
  const supabase = await createClient(); const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Authentication required' }, { status: 401 })
  const { data, error } = await supabase.from('preferences').select('*').eq('user_id', user.id).maybeSingle()
  if (error) return NextResponse.json({ error: 'Unable to load preferences' }, { status: 500 })
  return NextResponse.json({ preferences: data })
}

export async function PUT(request: Request) {
  const supabase = await createClient(); const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Authentication required' }, { status: 401 })
  const parsed = schema.safeParse(await request.json()); if (!parsed.success) return NextResponse.json({ error: 'Invalid preferences' }, { status: 400 })
  const { data, error } = await supabase.from('preferences').upsert({ ...parsed.data, user_id: user.id }).select().single()
  if (error) return NextResponse.json({ error: 'Unable to save preferences' }, { status: 500 })
  return NextResponse.json({ preferences: data })
}
