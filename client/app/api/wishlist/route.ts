import { NextResponse } from 'next/server'
import { z } from 'zod'
import { createClient } from '@/lib/supabase/server'

const schema = z.object({ name: z.string().trim().min(1).max(120), brand: z.string().trim().max(80).optional(), url: z.string().url().max(500).optional(), price: z.number().nonnegative().max(100000).optional(), image_url: z.string().url().max(500).optional(), priority: z.enum(['low', 'medium', 'high']).default('medium') })

export async function GET() {
  const supabase = await createClient(); const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Authentication required' }, { status: 401 })
  const { data, error } = await supabase.from('wishlist_items').select('*').eq('user_id', user.id).order('created_at', { ascending: false })
  if (error) return NextResponse.json({ error: 'Unable to load wishlist' }, { status: 500 })
  return NextResponse.json({ items: data })
}

export async function POST(request: Request) {
  const supabase = await createClient(); const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Authentication required' }, { status: 401 })
  const parsed = schema.safeParse(await request.json()); if (!parsed.success) return NextResponse.json({ error: 'Invalid wishlist item' }, { status: 400 })
  const { data, error } = await supabase.from('wishlist_items').insert({ ...parsed.data, user_id: user.id }).select().single()
  if (error) return NextResponse.json({ error: 'Unable to create wishlist item' }, { status: 500 })
  return NextResponse.json({ item: data }, { status: 201 })
}
