'use client'

import { useEffect, useState } from 'react'
import {
  Archive,
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  ChevronDown,
  CircleHelp,
  Heart,
  LayoutDashboard,
  Plus,
  Search,
  Shirt,
  Sparkles,
  UserRound,
  X,
  LogIn,
  Loader2,
  AlertTriangle,
  UserPlus,
  Menu,
  CheckCheck,
  X as XIcon,
  MapPin,
  Clock,
  DollarSign,
  Settings,
  Trash2,
  Edit,
  Heart as HeartIcon,
  Flag,
  User
} from 'lucide-react'
import wardrobeService, { type Outfit, type WardrobeItem } from '@/lib/mockData/wardrobe'

export default function OutfitDetailPage({ params }: { params: { id: string } }) {
  const [outfit, setOutfit] = useState<Outfit | null>(null)
  const [items, setItems] = useState<WardrobeItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showEdit, setShowEdit] = useState(false)
  const [editData, setEditData] = useState<Partial<Outfit>>({})

  // Load outfit data on mount
  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      setError(null)
      try {
        // Load outfit
        const outfitData = await wardrobeService.getOutfitById(params.id)
        if (outfitData) {
          setOutfit(outfitData)
          setEditData({
            name: outfitData.name,
            occasion: outfitData.occasion || '',
            style: outfitData.style || '',
            notes: outfitData.notes || ''
          })
        } else {
          setError('Outfit not found')
        }

        // Load items that are in this outfit
        if (outfitData) {
          const itemPromises = outfitData.items.map(itemItem =>
            wardrobeService.getItemById(itemItem.wardrobeItemId)
          )
          const itemResults = await Promise.all(itemPromises)
          const validItems = itemResults.filter((item): item is WardrobeItem => item !== null)
          setItems(validItems)
        }
      } catch (err) {
        setError('Failed to load outfit data')
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [params.id])

  if (loading && !outfit) {
    return (
      <div className="flex h-[calc(100vh-64px)] items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 mx-auto mb-4" />
          <p className="text-sm text-muted-foreground">Loading outfit details...</p>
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

  if (!outfit) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center py-12">
          <p className="text-xs font-medium text-muted-foreground mb-2">
            Outfit not found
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

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      // In a real implementation, this would call the wardrobe service
      await new Promise(resolve => setTimeout(resolve, 1000))

      // Update local state
      setOutfit(prev => prev ? { ...prev, ...editData } : null)
      setShowEdit(false)
      setLoading(false)
    } catch (err) {
      setError('Failed to update outfit')
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this outfit? This action cannot be undone.')) return

    setLoading(true)
    try {
      // In a real implementation, this would call the wardrobe service
      await new Promise(resolve => setTimeout(resolve, 1000))

      // In a real app, we'd redirect to outfits page
      // For now, we'll just go back
      window.history.back()
    } catch (err) {
      setError('Failed to delete outfit')
      setLoading(false)
    }
  }

  // Helper function to get category icon
  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'tops':
        return Shirt
      case 'bottoms':
        return User // Using User as pants placeholder
      case 'shoes':
        return MapPin // Using MapPin as shoes placeholder
      case 'outerwear':
        return CheckCheck // Using CheckCheck as jacket placeholder
      case 'accessories':
        return UserRound // Using UserRound as accessory placeholder
      default:
        return Shirt
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Back Button and Header */}
      <div className="px-4 py-4 bg-background/50 backdrop-blur-sm sticky top-0 z-20 border-b border-border">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button
            onClick={() => window.history.back()}
            className="flex items-center gap-2 p-2 rounded-hover hover:bg-muted"
          >
            <ArrowUpRight size={20} />
            <span className="hidden md:inline">Back to outfits</span>
          </button>
          <div className="flex-1 text-center">
            <h1 className="font-serif text-2xl tracking-tight">{outfit.name}</h1>
            <p className="mt-1 text-sm text-muted-foreground">{outfit.occasion} • {outfit.style}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowEdit(!showEdit)}
              className="p-2 rounded-hover hover:bg-muted"
            >
              <Edit size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="pt-16 pb-8 px-4 md:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid gap-8 md:grid-cols-[3fr_2fr]">
          {/* Outfit Visualization */}
          <div className="sticky top-16">
            <div className="h-80 w-full flex items-center justify-center bg-muted rounded-xl mb-4">
              <div className="relative h-full w-full">
                {/* Outfit Items Visualization */}
                <div className="space-x-4">
                  {items.map((item, index) => (
                    <div key={item.id} className="flex items-end">
                      <div className="relative w-16 h-24 bg-gradient-to-t from-muted/50 to-muted/100 rounded-xl overflow-hidden border border-border/50">
                        {/* Category Background */}
                        <div className="absolute inset-0 flex items-center justify-center bg-muted/50">
                          <Shirt size={24} className="text-muted-foreground/50" />
                        </div>
                        {/* Item Image Placeholder */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Shirt size={20} className="text-muted-foreground" />
                        </div>
                        {/* Category Label */}
                        <div className="absolute bottom-0 left-0 right-0 flex items-center justify-center px-2 py-0.5 text-xs font-medium bg-black/50 text-white">
                          {item.category}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Outfit Info Badges */}
              <div className="flex flex-wrap gap-2 mt-4">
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
                <span className="px-2 py-0.5 text-xs rounded-full bg-muted text-muted-foreground">
                  Worn {outfit.worn} times
                </span>
              </div>
            </div>
          </div>

          {/* Outfit Details */}
          <div className="space-y-6">
            {/* Basic Info */}
            <div className="space-y-4">
              <h2 className="font-serif text-xl">Outfit Information</h2>
              <div className="space-y-4">
                <div className="grid gap-4">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">Occasion</p>
                    <p className="text-sm font-semibold">{outfit.occasion || '—'}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">Style</p>
                    <p className="text-sm font-semibold">{outfit.style || '—'}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">Season</p>
                    <p className="text-sm font-semibold">{outfit.season || '—'}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">Notes</p>
                    <p className="text-sm text-muted-foreground">{outfit.notes || '—'}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Items in Outfit */}
            <div className="space-y-4">
              <h2 className="font-serif text-xl">Items in Outfit ({items.length})</h2>
              {items.length > 0 ? (
                <div className="grid gap-4">
                  {items.map((item) => (
                    <div key={item.id} className="p-4 bg-card rounded-xl border border-border">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-serif text-lg">{item.name}</h3>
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
                      <div className="flex items-start gap-4 mt-2">
                        {[
                          { label: 'Color', value: item.color },
                          { label: 'Size', value: item.size },
                          { label: 'Material', value: item.material }
                        ].map((field) => (
                          <div key={field.label} className="flex items-start gap-2">
                            <p className="text-xs font-medium">{field.label}:</p>
                            <p className="text-xs text-muted-foreground">{field.value || '—'}</p>
                          </div>
                        ))}
                      </div>
                      <div className="mt-3 flex items-start gap-2">
                        <p className="text-xs font-medium">Worn with this outfit:</p>
                        <p className="text-xs text-muted-foreground">{outfit.worn} times</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground text-center py-8">
                  No items in this outfit
                </p>
              )}
            </div>

            {/* Statistics */}
            <div className="space-y-4">
              <h2 className="font-serif text-xl">Outfit Statistics</h2>
              <div className="grid gap-4">
                <div>
                  <p className="text-xs font-medium text-muted-foreground">Times worn</p>
                  <p className="text-sm font-semibold">{outfit.worn}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">Favorite</p>
                  <p className="text-sm font-semibold">{outfit.favorite ? 'Yes' : 'No'}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">Created</p>
                  <p className="text-sm font-semibold">
                    {new Date(outfit.id).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      {showEdit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/50 backdrop-blur-sm">
          <form onSubmit={handleEditSubmit} className="bg-card p-6 w-full max-w-md rounded-xl shadow-lg">
            <div className="flex items-start justify-between mb-4">
              <h2 className="font-serif text-xl">Edit outfit</h2>
              <button
                onClick={() => setShowEdit(false)}
                className="p-1 rounded-hover hover:bg-muted"
              >
                <X size={20} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Name</label>
                <input
                  type="text"
                  value={editData.name || ''}
                  onChange={(e) => setEditData(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-3 py-2 rounded-border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                  required
                />
              </div>
              <div className="grid gap-2">
                <div>
                  <label className="block text-sm font-medium mb-1">Occasion</label>
                  <input
                    type="text"
                    value={editData.occasion || ''}
                    onChange={(e) => setEditData(prev => ({ ...prev, occasion: e.target.value }))}
                    className="w-full px-3 py-2 rounded-border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Style</label>
                  <input
                    type="text"
                    value={editData.style || ''}
                    onChange={(e) => setEditData(prev => ({ ...prev, style: e.target.value }))}
                    className="w-full px-3 py-2 rounded-border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Notes</label>
                <textarea
                  value={editData.notes || ''}
                  onChange={(e) => setEditData(prev => ({ ...prev, notes: e.target.value }))}
                  className="w-full px-3 py-2 rounded-border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                  rows={4}
                />
              </div>
            </div>
            <div className="flex items-end pt-4 space-x-3">
              <button
                onClick={() => setShowEdit(false)}
                className="px-4 py-2 text-sm font-medium rounded-border border-border text-muted-foreground hover:bg-muted"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-sm font-medium rounded-border bg-primary text-primary-foreground hover:bg-primary/80"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Action Buttons */}
      <div className="fixed bottom-0 left-0 right-0 px-4 pb-4 lg:px-6 lg:pb-6">
        <div className="max-w-7xl mx-auto grid gap-4 md:grid-cols-3">
          <button
            onClick={() => {
              // Wear outfit
              alert('Wear outfit - would connect to API in real implementation')
            }}
            className="flex items-center justify-center px-4 py-3 text-sm font-medium rounded-border bg-primary text-primary-foreground hover:bg-primary/80"
          >
            <ArrowUpRight className="mr-2" />
            Wear outfit
          </button>
          <button
            onClick={() => {
              // Favorite outfit
              setLoading(true)
              setTimeout(() => {
                setOutfit(prev => prev ? { ...prev, favorite: !prev.favorite } : null)
                setLoading(false)
              }, 500)
            }}
            className="flex items-center justify-center px-4 py-3 text-sm font-medium rounded-border border-border text-muted-foreground hover:bg-muted"
          >
            <Heart size={20} fill={outfit.favorite ? 'currentColor' : 'none'} />
            {outfit.favorite ? 'Unfavorite' : 'Favorite'}
          </button>
          <button
            onClick={handleDelete}
            className="flex items-center justify-center px-4 py-3 text-sm font-medium rounded-border border-border text-destructive hover:bg-destructive/10"
          >
            <Trash2 size={20} className="mr-2" />
            Delete outfit
          </button>
        </div>
      </div>
    </div>
  )
}