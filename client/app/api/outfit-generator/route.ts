import { NextResponse } from 'next/server'
import { generateText, gateway } from 'ai'
import { z } from 'zod'
import { createClient } from '@/lib/supabase/server'

const requestSchema = z.object({ occasion: z.string().trim().max(100).default('everyday'), weather: z.string().trim().max(100).optional() })

export async function POST(request: Request) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Authentication required' }, { status: 401 })
  const parsed = requestSchema.safeParse(await request.json())
  if (!parsed.success) return NextResponse.json({ error: 'Invalid outfit request' }, { status: 400 })
  const { data: items, error } = await supabase.from('wardrobe_items').select('id,name,category,color,season,occasion,wear_count').eq('user_id', user.id).limit(100)
  if (error) return NextResponse.json({ error: 'Unable to load wardrobe' }, { status: 500 })
  if (!items?.length) return NextResponse.json({ error: 'Add a few wardrobe pieces before generating an outfit' }, { status: 422 })

  const result = await generateText({
    model: gateway('openai/gpt-5-mini'),
    system: 'You are a thoughtful personal stylist. Only recommend pieces from the supplied wardrobe. Be concise and practical. Return a title, one sentence of rationale, and a bullet list of pieces.',
    prompt: `Create one ${parsed.data.occasion} outfit${parsed.data.weather ? ` for ${parsed.data.weather}` : ''} from this wardrobe:\n${items.map((item) => `- ${item.name} | ${item.category} | ${item.color ?? 'unknown color'} | ${item.season ?? 'any season'}`).join('\n')}`,
  })
  return NextResponse.json({ recommendation: result.text })
}
