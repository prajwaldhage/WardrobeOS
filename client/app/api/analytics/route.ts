import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET() {
  const supabase = await createClient(); const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Authentication required' }, { status: 401 })
  const [{ data: items, error: itemsError }, { data: wears, error: wearsError }, { data: wishlist, error: wishlistError }] = await Promise.all([
    supabase.from('wardrobe_items').select('id,name,category,color,wear_count,purchase_price').eq('user_id', user.id),
    supabase.from('wear_logs').select('wardrobe_item_id,worn_on').eq('user_id', user.id),
    supabase.from('wishlist_items').select('id,price,purchased').eq('user_id', user.id),
  ])
  if (itemsError || wearsError || wishlistError) return NextResponse.json({ error: 'Unable to calculate insights' }, { status: 500 })
  const totalValue = (items ?? []).reduce((sum, item) => sum + Number(item.purchase_price ?? 0), 0)
  const mostWorn = [...(items ?? [])].sort((a, b) => (b.wear_count ?? 0) - (a.wear_count ?? 0)).slice(0, 5)
  return NextResponse.json({ summary: { item_count: items?.length ?? 0, total_value: totalValue, wear_count: wears?.length ?? 0, wishlist_count: wishlist?.length ?? 0 }, most_worn: mostWorn })
}
