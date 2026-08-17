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
import wardrobeService, { type WardrobeItem } from '@/lib/mockData/wardrobe'

export default function WardrobePage() {
  const [items, setItems] = useState<WardrobeItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All items')

  // Load data on mount
  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      try {
        // Load wardrobe items
        const wardrobeItems = await wardrobeService.getAllItems()
        setItems(wardrobeItems)
      } catch (err) {
        setError('Failed to load wardrobe items')
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  if (loading && items.length === 0) {
    return (
      <div className="flex h-[calc(100vh-64px)] items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 mx-auto mb-4" />
          <p className="text-sm text-muted-foreground">Loading your wardrobe...</p>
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

  // Filter items based on search and category
  const filteredItems = items.filter(item => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.brand?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.color?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesCategory =
      selectedCategory === 'All items' ||
      item.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-background">
      {/* Back Button and Header */}
      <div className="px-4 py-4 bg-background/50 backdrop-blur-sm sticky top-0 z-20 border-b border-border">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="flex-1 text-center font-serif text-2xl tracking-tight">My Wardrobe</h1>
          <div className="flex items-center gap-2">
            <Link
              href="/wardrobe/new"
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
                  placeholder="Search by name, brand, color, or category..."
                  className="w-full px-4 py-2 text-sm rounded-border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                />
                <Search className="absolute inset-y-0 left-3 flex h-4 w-4 items-center justify-center text-muted-foreground" />
              </div>

              {/* Filters */}
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => setSelectedCategory('All items')}
                  className={`px-3 py-1 text-xs font-medium rounded-border ${
                    selectedCategory === 'All items'
                      ? 'bg-primary text-primary-foreground'
                      : 'border-border text-muted-foreground hover:bg-muted'
                  }`}
                >
                  All items
                </button>
                {[...new Set(items.map(item => item.category))].map(category => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3 py-1 text-xs font-medium rounded-border ${
                      selectedCategory === category
                        ? 'bg-primary text-primary-foreground'
                        : 'border-border text-muted-foreground hover:bg-muted'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Items Grid */}
          <div className="grid gap-6 md:grid-cols-4 lg:grid-cols-5">
            {filteredItems.length > 0 ? (
              filteredItems.map(item => (
                <Link
                  key={item.id}
                  href={`/wardrobe/${item.id}`}
                  className="group"
                >
                  <div className="bg-card rounded-xl p-4 border border-border hover:shadow-lg transition-all">
                    {/* Item Image Placeholder */}
                    <div className="h-32 w-full mb-3 flex items-center justify-center bg-muted rounded-xl">
                      <Shirt size={20} className="text-muted-foreground" />
                    </div>

                    {/* Item Info */}
                    <div className="space-y-2">
                      <h4 className="font-serif">{item.name}</h4>
                      <div className="flex items-start gap-2 mb-1">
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
                      <div className="flex items-start gap-4 text-xs">
                        {[['Color', item.color], ['Size', item.size]].map(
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
                        <p className="text-muted-foreground">{item.worn} times</p>
                      </div>
                      {item.favorite && (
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
                  No items found. Try adjusting your filters or add new items.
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

          {/* Pagination placeholder */}
          {filteredItems.length > 0 && (
            <div className="mt-8 text-center">
              <p className="text-xs text-muted-foreground">
                Showing {filteredItems.length} of {items.length} items
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}