import { NextResponse } from 'next/server'
import { z } from 'zod'
import { createClient } from '@/lib/supabase/server'

const wardrobeItemSchema = z.object({
  name: z.string().trim().min(1).max(120),
  category: z.string().trim().min(1).max(50),
  subcategory: z.string().trim().max(50).optional(),
  brand: z.string().trim().max(80).optional(),
  color: z.string().trim().max(50).optional(),
  size: z.string().trim().max(30).optional(),
  season: z.string().trim().max(30).optional(),
  occasion: z.string().trim().max(50).optional(),
  condition: z.string().trim().max(30).optional(),
  notes: z.string().trim().max(1000).optional(),
})

export async function GET() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Authentication required' }, { status: 401 })

  const { data, error } = await supabase.from('wardrobe_items').select('*').eq('user_id', user.id).order('created_at', { ascending: false })
  if (error) return NextResponse.json({ error: 'Unable to load wardrobe' }, { status: 500 })
  return NextResponse.json({ items: data })
}

export async function POST(request: Request) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Authentication required' }, { status: 401 })

  const parsed = wardrobeItemSchema.safeParse(await request.json())
  if (!parsed.success) return NextResponse.json({ error: 'Invalid wardrobe item', issues: parsed.error.flatten() }, { status: 400 })

  const { data, error } = await supabase.from('wardrobe_items').insert({ ...parsed.data, user_id: user.id }).select().single()
  if (error) return NextResponse.json({ error: 'Unable to create wardrobe item' }, { status: 500 })
  return NextResponse.json({ item: data }, { status: 201 })
}
