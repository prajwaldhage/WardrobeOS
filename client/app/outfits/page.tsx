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
import wardrobeService, { type Outfit, type WardrobeItem } from '@/lib/mockData/wardrobe'

export default function OutfitsPage() {
  const [outfits, setOutfits] = useState<Outfit[]>([])
  const [items, setItems] = useState<WardrobeItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedOccasion, setSelectedOccasion] = useState('All occasions')

  // Load data on mount
  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      try {
        // Load outfits
        const outfitList = await wardrobeService.getOutfits()
        setOutfits(outfitList)

        // Load wardrobe items for displaying item names in outfit cards
        const wardrobeItems = await wardrobeService.getAllItems()
        setItems(wardrobeItems)
      } catch (err) {
        setError('Failed to load outfits')
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  if (loading && outfits.length === 0) {
    return (
      <div className="flex h-[calc(100vh-64px)] items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 mx-auto mb-4" />
          <p className="text-sm text-muted-foreground">Loading your outfits...</p>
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

  // Filter outfits based on search and occasion
  const filteredOutfits = outfits.filter(outfit => {
    const matchesSearch =
      outfit.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (outfit.occasion && outfit.occasion.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (outfit.style && outfit.style.toLowerCase().includes(searchTerm.toLowerCase()))

    const matchesOccasion =
      selectedOccasion === 'All occasions' ||
      outfit.occasion === selectedOccasion

    return matchesSearch && matchesOccasion
  })

  return (
    <div className="min-h-screen bg-background">
      {/* Back Button and Header */}
      <div className="px-4 py-4 bg-background/50 backdrop-blur-sm sticky top-0 z-20 border-b border-border">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="flex-1 text-center font-serif text-2xl tracking-tight">Outfits</h1>
          <div className="flex items-center gap-2">
            <Link
              href="/outfits/new"
              className="p-2 rounded-hover hover:bg-muted"
            >
              <Plus className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="pt-16 pb-8 px-4 md:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Search and Filters */}
          <div className="mb-8">
            <div className="flex flex-col space-y-4">
              {/* Search */}
              <div className="relative">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search by name, occasion, or style..."
                  className="w-full px-4 py-2 text-sm rounded-border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                />
                <Search className="absolute inset-y-0 left-3 flex h-4 w-4 items-center justify-center text-muted-foreground" />
              </div>

              {/* Filters */}
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => setSelectedOccasion('All occasions')}
                  className={`px-3 py-1 text-xs font-medium rounded-border ${
                    selectedOccasion === 'All occasions'
                      ? 'bg-primary text-primary-foreground'
                      : 'border-border text-muted-foreground hover:bg-muted'
                  }`}
                >
                  All occasions
                </button>
                {([...new Set(outfits.map(outfit => outfit.occasion).filter(Boolean))] as string[]).map(occasion => (
                  <button
                    key={occasion}
                    onClick={() => setSelectedOccasion(occasion)}
                    className={`px-3 py-1 text-xs font-medium rounded-border ${
                      selectedOccasion === occasion
                        ? 'bg-primary text-primary-foreground'
                        : 'border-border text-muted-foreground hover:bg-muted'
                    }`}
                  >
                    {occasion}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Outfits Grid */}
          <div className="grid gap-6 md:grid-cols-3">
            {filteredOutfits.length > 0 ? (
              filteredOutfits.map(outfit => (
                <Link
                  key={outfit.id}
                  href={`/outfits/${outfit.id}`}
                  className="group"
                >
                  <div className="bg-card rounded-xl p-4 border border-border hover:shadow-lg transition-all">
                    {/* Outfit Visualization */}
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

                    {/* Outfit Info */}
                    <div className="space-y-2">
                      <h4 className="font-serif">{outfit.name}</h4>
                      <div className="flex items-start gap-2 mb-1">
                        {outfit.occasion && (
                          <span className="px-2 py-0.5 text-xs rounded-full bg-primary text-primary-foreground">
                            {outfit.occasion}
                          </span>
                        )}
                        {outfit.style && (
                          <span className="px-2 py-0.5 text-xs rounded-full bg-muted text-muted-foreground">
                            {outfit.style}
                          </span>
                        )}
                      </div>
                      <div className="flex items-start gap-4 text-xs">
                        {[['Season', outfit.season], ['Notes', outfit.notes]].map(
                          ([label, value]) => (
                            <div key={label} className="flex items-start gap-2">
                              <p className="font-medium">{label}:</p>
                              <p className="text-muted-foreground">{value || '—'}</p>
                            </div>
                          )
                        )}
                      </div>
                      <div className="mt-2 flex items-start gap-2">
                        <p className="font-medium">Worn:</p>
                        <p className="text-muted-foreground">{outfit.worn} times</p>
                      </div>
                      {outfit.favorite && (
                        <div className="mt-2 flex items-start gap-2">
                          <Heart size={12} className="text-primary-foreground" />
                          <p className="text-xs font-medium">Favorite</p>
                        </div>
                      )}
                    </div>
                  </div>
                </Link>
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <p className="text-sm text-muted-foreground mb-4">
                  No outfits found. Try adjusting your filters or create new outfits.
                </p>
                <Link
                  href="/outfits/new"
                  className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-border border-border text-muted-foreground hover:bg-muted"
                >
                  Create first outfit
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            )}
          </div>

          {/* Pagination placeholder */}
          {filteredOutfits.length > 0 && (
            <div className="mt-8 text-center">
              <p className="text-xs text-muted-foreground">
                Showing {filteredOutfits.length} of {outfits.length} outfits
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}