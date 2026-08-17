'use client'

import { useEffect, useState } from 'react'
import {
  CalendarDays,
  CheckCircle2,
  DollarSign,
  Heart,
  Loader2,
  Plus,
  Search,
  Shirt,
  Sparkles,
  TrendingUp,
  User,
  X,
  ArrowUpRight,
  BarChart3,
  Clock,
  MapPin,
  Menu,
  Star,
  Zap
} from 'lucide-react'
import Link from 'next/link'
import wardrobeService, { type WardrobeItem, type Outfit } from '@/lib/mockData/wardrobe'

export default function DashboardPage() {
  const [items, setItems] = useState<WardrobeItem[]>([])
  const [outfits, setOutfits] = useState<Outfit[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Load data on mount
  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      try {
        // Load wardrobe items
        const wardrobeItems = await wardrobeService.getAllItems()
        setItems(wardrobeItems)

        // Load outfits
        const outfitList = await wardrobeService.getOutfits()
        setOutfits(outfitList)
      } catch (err) {
        setError('Failed to load dashboard data')
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  if (loading && items.length === 0 && outfits.length === 0) {
    return (
      <div className="flex h-[calc(100vh-64px)] items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 mx-auto mb-4" />
          <p className="text-sm text-muted-foreground">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center py-12">
          <p className="text-xs font-medium text-muted-foreground mb-2">
            {error}
          </p>
          <button
            onClick={() => window.history.back()}
            className="flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-border border-border text-muted-foreground hover:bg-muted"
          >
            <ArrowUpRight size={20} />
            Go back
          </button>
        </div>
      </div>
    )
  }

  // Calculate dashboard metrics
  const totalItems = items.length
  const favoriteItems = items.filter(item => item.favorite).length
  const totalWorn = items.reduce((sum, item) => sum + item.worn, 0)
  const recentlyAdded = [...items].sort((a, b) =>
    new Date(b.purchaseDate || '').getTime() - new Date(a.purchaseDate || '').getTime()
  ).slice(0, 4)

  // Underused items (worn less than 3 times)
  const underusedItems = items
    .filter(item => item.worn < 3)
    .sort((a, b) => a.worn - b.worn)
    .slice(0, 4)

  // Outfit suggestions (outfits worn less than 5 times)
  const outfitSuggestions = outfits
    .filter(outfit => outfit.worn < 5)
    .sort((a, b) => a.worn - b.worn)
    .slice(0, 3)

  // Today's outfit (mock - could be based on calendar/weather)
  const todaysOutfit = outfits[0] || null

  return (
    <div className="min-h-screen bg-background">
      {/* Back Button and Header */}
      <div className="px-4 py-4 bg-background/50 backdrop-blur-sm sticky top-0 z-20 border-b border-border">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="flex-1 text-center font-serif text-2xl tracking-tight">WardrobeOS</h1>
          <div className="flex items-center gap-2">
            <Link href="/stylist" className="p-2 rounded-hover hover:bg-muted">
              <Sparkles className="h-5 w-5" />
            </Link>
            <button
              onClick={() => {
                // Quick add action
                console.log('Quick add clicked')
              }}
              className="p-2 rounded-hover hover:bg-muted"
            >
              <Plus className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="pt-16 pb-8 px-4 md:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Welcome Section */}
          <div className="mb-8">
            <h2 className="font-serif text-xl mb-2">
              Hello, {typeof window !== 'undefined' ? localStorage.getItem('userName') || 'User' : 'User'}
            </h2>
            <p className="text-sm text-muted-foreground">
              Today is {new Date().toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>

          {/* Today's Outfit */}
          <div className="mb-8">
            <h3 className="font-serif text-lg mb-4">Today's Outfit</h3>
            {todaysOutfit ? (
              <div className="bg-card rounded-xl p-6 border border-border">
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 bg-muted rounded-lg flex items-center justify-center">
                    <Shirt size={16} className="text-muted-foreground" />
                  </div>
                  <div>
                    <h4 className="font-serif">{todaysOutfit.name}</h4>
                    <p className="text-xs text-muted-foreground mb-1">
                      {todaysOutfit.occasion} • {todaysOutfit.style}
                    </p>
                    <div className="flex items-start gap-2">
                      <p className="text-xs font-medium">Worn:</p>
                      <p className="text-xs text-muted-foreground">{todaysOutfit.worn} times</p>
                    </div>
                  </div>
                </div>
                <div className="mt-4 flex items-start justify-between">
                  <button
                    onClick={() => {
                      // Wear outfit
                      alert(`Wearing "${todaysOutfit.name}"!`);
                    }}
                    className="px-3 py-1 text-xs font-medium rounded-border bg-primary text-primary-foreground hover:bg-primary/80"
                  >
                    Wear this outfit
                  </button>
                  <Link
                    href={`/outfits/${todaysOutfit.id}`}
                    className="text-xs font-medium text-muted-foreground hover:text-primary"
                  >
                    View details
                  </Link>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-sm text-muted-foreground">
                  No outfit selected for today. Create one in the Outfit Builder!
                </p>
                <Link
                  href="/outfits/new"
                  className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-border border-border text-muted-foreground hover:bg-muted"
                >
                  Create outfit
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            )}
          </div>

          {/* Stats Grid */}
          <div className="grid gap-6 md:grid-cols-4 mb-8">
            <div className="bg-card rounded-xl p-6 border border-border">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-medium text-muted-foreground">Total Items</p>
                  <p className="text-2xl font-semibold">{totalItems}</p>
                </div>
                <Shirt size={24} className="text-muted-foreground" />
              </div>
            </div>
            <div className="bg-card rounded-xl p-6 border border-border">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-medium text-muted-foreground">Favorites</p>
                  <p className="text-2xl font-semibold">{favoriteItems}</p>
                </div>
                <Heart size={24} className="text-muted-foreground" />
              </div>
            </div>
            <div className="bg-card rounded-xl p-6 border border-border">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-medium text-muted-foreground">Total Wears</p>
                  <p className="text-2xl font-semibold">{totalWorn}</p>
                </div>
                <Zap size={24} className="text-muted-foreground" />
              </div>
            </div>
            <div className="bg-card rounded-xl p-6 border border-border">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-medium text-muted-foreground">Outfits</p>
                  <p className="text-2xl font-semibold">{outfits.length}</p>
                </div>
                <Star size={24} className="text-muted-foreground" />
              </div>
            </div>
          </div>

          {/* Sections */}
          <div className="space-y-8">
            {/* Recently Added */}
            <div>
              <h3 className="font-serif text-lg mb-4">Recently Added</h3>
              {recentlyAdded.length > 0 ? (
                <div className="grid gap-4">
                  {recentlyAdded.map(item => (
                    <div
                      key={item.id}
                      className="bg-card rounded-xl p-4 border border-border hover:shadow-lg transition-all"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-serif">{item.name}</h4>
                        <div className="flex items-start gap-2">
                          {item.category && (
                            <span className="px-2 py-0.5 text-xs rounded-full bg-primary text-primary-foreground">
                              {item.category}
                            </span>
                          )}
                          {item.brand && (
                            <span className="px-2 py-0.5 text-xs rounded-full bg-muted text-muted-foreground">
                              {item.brand}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-start gap-4 mt-2 text-xs">
                        {[['Color', item.color], ['Size', item.size], ['Material', item.material]].map(
                          ([label, value]) => (
                            <div key={label} className="flex items-start gap-2">
                              <p className="font-medium">{label}:</p>
                              <p className="text-muted-foreground">{value || '—'}</p>
                            </div>
                          )
                        )}
                      </div>
                      <div className="mt-3 flex items-start gap-2">
                        <p className="font-medium">Worn:</p>
                        <p className="text-muted-foreground">{item.worn} times</p>
                      </div>
                      <Link
                        href={`/wardrobe/${item.id}`}
                        className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-primary"
                      >
                        View details
                      </Link>
                    </div>
                  ))}
                </div>
              ) : (
                <div>
                  <p className="text-sm text-muted-foreground text-center py-8">
                    No items added yet. Start building your wardrobe!
                  </p>
                  <Link
                    href="/wardrobe/new"
                    className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-border border-border text-muted-foreground hover:bg-muted"
                  >
                    Add first item
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              )}
            </div>

            {/* Wear More (Underused Items) */}
            <div>
              <h3 className="font-serif text-lg mb-4">Wear More</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Items you haven't worn much lately
              </p>
              {underusedItems.length > 0 ? (
                <div className="grid gap-4">
                  {underusedItems.map(item => (
                    <div
                      key={item.id}
                      className="bg-card rounded-xl p-4 border border-border hover:shadow-lg transition-all"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-serif">{item.name}</h4>
                        <div className="flex items-start gap-2">
                          {item.category && (
                            <span className="px-2 py-0.5 text-xs rounded-full bg-primary text-primary-foreground">
                              {item.category}
                            </span>
                          )}
                          {item.brand && (
                            <span className="px-2 py-0.5 text-xs rounded-full bg-muted text-muted-foreground">
                              {item.brand}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-start gap-4 mt-2 text-xs">
                        {[['Color', item.color], ['Size', item.size]].map(
                          ([label, value]) => (
                            <div key={label} className="flex items-start gap-2">
                              <p className="font-medium">{label}:</p>
                              <p className="text-muted-foreground">{value || '—'}</p>
                            </div>
                          )
                        )}
                      </div>
                      <div className="mt-3 flex items-start gap-2">
                        <p className="font-medium">Worn:</p>
                        <p className="text-muted-foreground">{item.worn} times</p>
                      </div>
                      <div className="mt-2 flex items-start gap-2">
                        <button
                          onClick={() => {
                            // Mark as worn
                            alert(`You've worn "${item.name}"!`);
                          }}
                          className="px-3 py-1 text-xs font-medium rounded-border bg-primary text-primary-foreground hover:bg-primary/80"
                        >
                          Mark as worn
                        </button>
                      </div>
                      <Link
                        href={`/wardrobe/${item.id}`}
                        className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-primary"
                      >
                        View details
                      </Link>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground text-center py-8">
                  All your items are getting good use!
                </p>
              )}
            </div>

            {/* Outfit Suggestions */}
            <div>
              <h3 className="font-serif text-lg mb-4">Outfit Suggestions</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Outfits you haven't worn much lately
              </p>
              {outfitSuggestions.length > 0 ? (
                <div className="grid gap-4">
                  {outfitSuggestions.map(outfit => (
                    <div
                      key={outfit.id}
                      className="bg-card rounded-xl p-4 border border-border hover:shadow-lg transition-all"
                    >
                      <div className="h-32 w-full mb-3 flex items-center justify-center bg-muted rounded-xl">
                        <div className="flex items-start gap-3">
                          {outfit.items.map((item, index) => {
                            const wrdItem = items.find(i => i.id === item.wardrobeItemId)
                            if (!wrdItem) return null

                            return (
                              <div key={item.id} className="flex-col items-center">
                                <div className="w-8 h-8 bg-muted/50 rounded-lg flex items-center justify-center mb-1">
                                  <Shirt size={6} className="text-muted-foreground" />
                                </div>
                                <p className="text-xs">{wrdItem.category}</p>
                              </div>
                            )
                          }).filter(Boolean)}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-serif">{outfit.name}</h4>
                        <p className="text-xs text-muted-foreground mb-1">
                          {outfit.occasion} • {outfit.style}
                        </p>
                        <div className="flex items-start gap-2">
                          <p className="text-xs font-medium">Worn:</p>
                          <p className="text-xs text-muted-foreground">{outfit.worn} times</p>
                        </div>
                      </div>
                      <div className="mt-3 flex items-start justify-between">
                        <button
                          onClick={() => {
                            // Wear outfit
                            alert(`Wearing "${outfit.name}"!`);
                          }}
                          className="px-3 py-1 text-xs font-medium rounded-border bg-primary text-primary-foreground hover:bg-primary/80"
                        >
                          Wear this outfit
                        </button>
                        <Link
                          href={`/outfits/${outfit.id}`}
                          className="text-xs font-medium text-muted-foreground hover:text-primary"
                        >
                          View details
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div>
                  <p className="text-sm text-muted-foreground text-center py-8">
                    No outfit suggestions available. Create some outfits first!
                  </p>
                  <Link
                    href="/outfits/new"
                    className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-border border-border text-muted-foreground hover:bg-muted"
                  >
                    Create outfit
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}