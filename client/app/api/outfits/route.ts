import { NextResponse } from 'next/server'
import { z } from 'zod'
import { createClient } from '@/lib/supabase/server'

const schema = z.object({ name: z.string().trim().min(1).max(120), occasion: z.string().trim().max(60).optional(), season: z.string().trim().max(30).optional(), notes: z.string().trim().max(1000).optional(), item_ids: z.array(z.string().uuid()).max(30).default([]) })

export async function GET() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Authentication required' }, { status: 401 })
  const { data, error } = await supabase.from('outfits').select('*, outfit_items(wardrobe_item_id)').eq('user_id', user.id).order('created_at', { ascending: false })
  if (error) return NextResponse.json({ error: 'Unable to load outfits' }, { status: 500 })
  return NextResponse.json({ outfits: data })
}

export async function POST(request: Request) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Authentication required' }, { status: 401 })
  const parsed = schema.safeParse(await request.json())
  if (!parsed.success) return NextResponse.json({ error: 'Invalid outfit' }, { status: 400 })
  const { item_ids, ...outfit } = parsed.data
  const { data, error } = await supabase.from('outfits').insert({ ...outfit, user_id: user.id }).select().single()
  if (error) return NextResponse.json({ error: 'Unable to create outfit' }, { status: 500 })
  if (item_ids.length) {
    const { error: itemError } = await supabase.from('outfit_items').insert(item_ids.map((wardrobe_item_id) => ({ outfit_id: data.id, wardrobe_item_id })))
    if (itemError) return NextResponse.json({ error: 'Unable to attach outfit items' }, { status: 500 })
  }
  return NextResponse.json({ outfit: data }, { status: 201 })
}
