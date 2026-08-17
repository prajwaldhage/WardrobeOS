import { NextResponse } from 'next/server'
import { z } from 'zod'
import { createClient } from '@/lib/supabase/server'

const wearLogSchema = z.object({
  wardrobe_item_id: z.string().uuid().optional(),
  outfit_id: z.string().uuid().optional(),
  worn_on: z.string().date().optional(),
  notes: z.string().trim().max(500).optional(),
})

export async function GET() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Authentication required' }, { status: 401 })
  const { data, error } = await supabase.from('wear_logs').select('*, wardrobe_items(name), outfits(name)').eq('user_id', user.id).order('worn_on', { ascending: false }).limit(100)
  if (error) return NextResponse.json({ error: 'Unable to load wear history' }, { status: 500 })
  return NextResponse.json({ logs: data })
}

export async function POST(request: Request) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Authentication required' }, { status: 401 })
  const parsed = wearLogSchema.safeParse(await request.json())
  if (!parsed.success) return NextResponse.json({ error: 'Invalid wear log' }, { status: 400 })
  const { data, error } = await supabase.from('wear_logs').insert({ ...parsed.data, user_id: user.id }).select().single()
  if (error) return NextResponse.json({ error: 'Unable to log wear' }, { status: 500 })
  return NextResponse.json({ log: data }, { status: 201 })
}
