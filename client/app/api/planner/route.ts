import { NextResponse } from 'next/server'
import { z } from 'zod'
import { createClient } from '@/lib/supabase/server'

const schema = z.object({ outfit_id: z.string().uuid().optional(), planned_on: z.string().date(), occasion: z.string().trim().max(60).optional(), notes: z.string().trim().max(500).optional() })

export async function GET() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Authentication required' }, { status: 401 })
  const { data, error } = await supabase.from('planner_entries').select('*, outfits(name)').eq('user_id', user.id).order('planned_on')
  if (error) return NextResponse.json({ error: 'Unable to load planner' }, { status: 500 })
  return NextResponse.json({ entries: data })
}

export async function POST(request: Request) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Authentication required' }, { status: 401 })
  const parsed = schema.safeParse(await request.json())
  if (!parsed.success) return NextResponse.json({ error: 'Invalid planner entry' }, { status: 400 })
  const { data, error } = await supabase.from('planner_entries').upsert({ ...parsed.data, user_id: user.id }, { onConflict: 'user_id,planned_on' }).select().single()
  if (error) return NextResponse.json({ error: 'Unable to save planner entry' }, { status: 500 })
  return NextResponse.json({ entry: data }, { status: 201 })
}
