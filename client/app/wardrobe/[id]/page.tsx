'use client'

import { useEffect, useState, useMemo } from 'react'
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
  Shirt,
  Sparkles,
  UserRound,
  X,
  LogIn,
  Loader2,
  AlertTriangle,
  UserPlus,
  MapPin,
  Clock,
  DollarSign,
  Edit,
  Settings,
} from 'lucide-react'
import wardrobeService, { type WardrobeItem, type Outfit } from '@/lib/mockData/wardrobe'

export default function WardrobeDetailPage({ params }: { params: { id: string } }) {
  const [item, setItem] = useState<WardrobeItem | null>(null)
  const [outfits, setOutfits] = useState<Outfit[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showEdit, setShowEdit] = useState(false)

  // Edit form data - purchasePrice as string for form handling
  interface EditFormData {
    id?: string
    name?: string
    category?: string
    subcategory?: string | undefined
    brand?: string | undefined
    color?: string | undefined
    size?: string | undefined
    material?: string | undefined
    pattern?: string | undefined
    season?: string | undefined
    occasion?: string | undefined
    style?: string | undefined
    fit?: string | undefined
    condition?: string | undefined
    purchasePrice?: string
    purchaseDate?: string | undefined
    notes?: string | undefined
    imageUrl?: string | undefined
    worn?: number
    favorite?: boolean
  }
  const [editData, setEditData] = useState<EditFormData>({})

  // Load item data on mount
  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      setError(null)
      try {
        // Load wardrobe item
        const wardrobeItem = await wardrobeService.getItemById(params.id)
        if (wardrobeItem) {
          setItem(wardrobeItem)
          setEditData({
            name: wardrobeItem.name,
            category: wardrobeItem.category,
            subcategory: wardrobeItem.subcategory || '',
            brand: wardrobeItem.brand || '',
            color: wardrobeItem.color || '',
            size: wardrobeItem.size || '',
            material: wardrobeItem.material || '',
            season: wardrobeItem.season || '',
            occasion: wardrobeItem.occasion || '',
            style: wardrobeItem.style || '',
            fit: wardrobeItem.fit || '',
            notes: wardrobeItem.notes || '',
            purchasePrice: wardrobeItem.purchasePrice ? wardrobeItem.purchasePrice.toString() : '',
            purchaseDate: wardrobeItem.purchaseDate || ''
          })
        } else {
          setError('Item not found')
        }

        // Load outfits that include this item
        const allOutfits = await wardrobeService.getOutfits()
        const itemOutfits = allOutfits.filter(outfit =>
          outfit.items.some(item => item.wardrobeItemId === params.id)
        )
        setOutfits(itemOutfits)
      } catch (err) {
        setError('Failed to load item data')
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [params.id])

  if (loading && !item) {
    return (
      <div className="flex h-[calc(100vh-64px)] items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 mx-auto mb-4" />
          <p className="text-sm text-muted-foreground">Loading item details...</p>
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

  if (!item) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center py-12">
          <p className="text-xs font-medium text-muted-foreground mb-2">
            Item not found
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

  // Calculate usage stats
  const timesWorn = item.worn
  const addedDate = new Date(item.id)
  const daysSinceAdded = Math.floor((Date.now() - addedDate.getTime()) / (1000 * 60 * 60 * 24))
  const wearFrequency = daysSinceAdded > 0 ? (timesWorn / daysSinceAdded) : 0

  // Get outfit suggestions using this item (mock)
  const outfitSuggestions = useMemo(() => {
    // In a real implementation, this would come from an AI service or recommendation engine
    // For now, we'll return some mock suggestions
    return [
      {
        id: 'sugg-1',
        name: 'Casual Day Out',
        items: [
          { id: '1', name: 'Black oversized cotton shirt', category: 'Tops', color: 'Black' },
          { id: '2', name: 'Beige chinos', category: 'Bottoms', color: 'Beige' },
          { id: '3', name: 'White sneakers', category: 'Shoes', color: 'White' }
        ].filter(i => i.id !== item.id) as Array<{id: string; name: string; category: string; color: string}>
      },
      {
        id: 'sugg-2',
        name: 'Office Look',
        items: [
          { id: '4', name: 'White Oxford shirt', category: 'Tops', color: 'White' },
          { id: '5', name: 'Black relaxed trousers', category: 'Bottoms', color: 'Black' },
          { id: '6', name: 'Brown loafers', category: 'Shoes', color: 'Brown' }
        ].filter(i => i.id !== item.id) as Array<{id: string; name: string; category: string; color: string}>
      }
    ].filter(suggestion => suggestion.items.length > 0)
  }, [item.id])

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      // In a real implementation, this would call the wardrobe service
      await new Promise(resolve => setTimeout(resolve, 1000))

      // Update local state - convert purchasePrice back to number
      setItem(prev => {
        if (!prev) return null

        // Start with the previous item and overwrite with form values
        const updatedItem: WardrobeItem = { ...prev }

        // Update each field if it exists in editData
        if (editData.name !== undefined) updatedItem.name = editData.name
        if (editData.category !== undefined) updatedItem.category = editData.category
        if (editData.subcategory !== undefined) updatedItem.subcategory = editData.subcategory
        if (editData.brand !== undefined) updatedItem.brand = editData.brand
        if (editData.color !== undefined) updatedItem.color = editData.color
        if (editData.size !== undefined) updatedItem.size = editData.size
        if (editData.material !== undefined) updatedItem.material = editData.material
        if (editData.pattern !== undefined) updatedItem.pattern = editData.pattern
        if (editData.season !== undefined) updatedItem.season = editData.season
        if (editData.occasion !== undefined) updatedItem.occasion = editData.occasion
        if (editData.style !== undefined) updatedItem.style = editData.style
        if (editData.fit !== undefined) updatedItem.fit = editData.fit
        if (editData.condition !== undefined) updatedItem.condition = editData.condition
        if (editData.purchasePrice !== undefined && editData.purchasePrice !== '') {
          updatedItem.purchasePrice = parseFloat(editData.purchasePrice)
        }
        if (editData.purchaseDate !== undefined) updatedItem.purchaseDate = editData.purchaseDate
        if (editData.notes !== undefined) updatedItem.notes = editData.notes
        if (editData.imageUrl !== undefined) updatedItem.imageUrl = editData.imageUrl
        // Note: worn and favorite are not editable in this form, so we don't update them

        return updatedItem
      })

      setShowEdit(false)
      setLoading(false)
    } catch (err) {
      setError('Failed to update item')
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this item? This action cannot be undone.')) return

    setLoading(true)
    try {
      // In a real implementation, this would call the wardrobe service
      await new Promise(resolve => setTimeout(resolve, 1000))

      // In a real app, we'd redirect to wardrobe page
      // For now, we'll just go back
      window.history.back()
    } catch (err) {
      setError('Failed to delete item')
      setLoading(false)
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
            <span className="hidden md:inline">Back to wardrobe</span>
          </button>
          <div className="flex-1 text-center">
            <h1 className="font-serif text-2xl tracking-tight">{item.name}</h1>
            <p className="mt-1 text-sm text-muted-foreground">{item.brand} • {item.category}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowEdit(!showEdit)}
              className="p-2 rounded-hover hover:bg-muted"
            >
              <Settings size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="pt-16 pb-8 px-4 md:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid gap-8 md:grid-cols-[2fr_1fr]">
          {/* Item Image */}
          <div className="sticky top-16">
            <div className="h-96 w-full flex items-center justify-center bg-muted rounded-xl mb-4">
              <Shirt size={48} className="text-muted-foreground opacity-75" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex space-x-2">
                  {/* Category Badge */}
                  <span className="px-2 py-0.5 text-xs rounded-full bg-primary text-primary-foreground">
                    {item.category}
                  </span>
                  {/* Favorite Badge */}
                  {item.favorite && (
                    <span className="px-2 py-0.5 text-xs rounded-full bg-warning text-warning-foreground">
                      <Heart size={12} />
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Item Info Badges */}
            <div className="flex flex-wrap gap-2 mb-4">
              {item.season && (
                <span className="px-2 py-0.5 text-xs rounded-full bg-muted text-muted-foreground">
                  {item.season}
                </span>
              )}
              {item.occasion && (
                <span className="px-2 py-0.5 text-xs rounded-full bg-muted text-muted-foreground">
                  {item.occasion}
                </span>
              )}
            </div>
          </div>

          {/* Item Details */}
          <div className="space-y-8">
            {/* Basic Info */}
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 h-10 w-10 rounded bg-primary/10 flex items-center justify-center">
                  <LayoutDashboard size={24} className="text-primary" />
                </div>
                <div>
                  <h2 className="font-semibold text-lg">Overview</h2>
                  <p className="text-muted-foreground">
                    {item.notes || 'No notes available'}
                  </p>
                </div>
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <h3 className="font-medium text-sm mb-2">Category</h3>
                <p className="text-muted-foreground">{item.category}</p>
              </div>
              <div>
                <h3 className="font-medium text-sm mb-2">Subcategory</h3>
                <p className="text-muted-foreground">{item.subcategory || 'N/A'}</p>
              </div>
              <div>
                <h3 className="font-medium text-sm mb-2">Brand</h3>
                <p className="text-muted-foreground">{item.brand || 'N/A'}</p>
              </div>
              <div>
                <h3 className="font-medium text-sm mb-2">Color</h3>
                <p className="text-muted-foreground">{item.color || 'N/A'}</p>
              </div>
              <div>
                <h3 className="font-medium text-sm mb-2">Size</h3>
                <p className="text-muted-foreground">{item.size || 'N/A'}</p>
              </div>
              <div>
                <h3 className="font-medium text-sm mb-2">Material</h3>
                <p className="text-muted-foreground">{item.material || 'N/A'}</p>
              </div>
              <div>
                <h3 className="font-medium text-sm mb-2">Season</h3>
                <p className="text-muted-foreground">{item.season || 'N/A'}</p>
              </div>
              <div>
                <h3 className="font-medium text-sm mb-2">Occasion</h3>
                <p className="text-muted-foreground">{item.occasion || 'N/A'}</p>
              </div>
              <div>
                <h3 className="font-medium text-sm mb-2">Style</h3>
                <p className="text-muted-foreground">{item.style || 'N/A'}</p>
              </div>
              <div>
                <h3 className="font-medium text-sm mb-2">Fit</h3>
                <p className="text-muted-foreground">{item.fit || 'N/A'}</p>
              </div>
            </div>

            {/* Purchase Info */}
            <div className="border-t pt-6">
              <h2 className="font-semibold text-lg mb-4">Purchase Information</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 h-10 w-10 rounded bg-primary/10 flex items-center justify-center">
                    <DollarSign size={24} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium text-sm">Purchase Price</h3>
                    <p className="text-muted-foreground">
                      {item.purchasePrice ? `$${item.purchasePrice.toFixed(2)}` : 'Not specified'}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 h-10 w-10 rounded bg-primary/10 flex items-center justify-center">
                    <CalendarDays size={24} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium text-sm">Purchase Date</h3>
                    <p className="text-muted-foreground">
                      {item.purchaseDate ? new Date(item.purchaseDate).toLocaleDateString() : 'Not specified'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Notes */}
            {item.notes && (
              <div className="border-t pt-6">
                <h2 className="font-semibold text-lg mb-4">Notes</h2>
                <p className="text-muted-foreground">{item.notes}</p>
              </div>
            )}

            {/* Tags */}
                      </div>
        </div>
      </div>

      {/* Outfits Section */}
      <div className="px-4 pb-8 md:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-2xl tracking-tight mb-6">Outfits Featuring This Item</h2>
          {outfits.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {outfits.map((outfit) => (
                <div key={outfit.id} className="bg-muted rounded-xl p-4">
                  <h3 className="font-medium mb-3">{outfit.name}</h3>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {outfit.items.map((outfitItem) => {
                      // Create a lookup array of wardrobe items with their names
                      const wardrobeItemsWithNames = [
                        ...(outfits?.flatMap(o => o.items)
                            .map(oi => ({
                              wardrobeItemId: oi.wardrobeItemId,
                              // Try to find the name from the main item or from outfits
                              name: (
                                // First check if it's the current item
                                item && oi.wardrobeItemId === item.id
                                  ? item.name
                                  // Then check if it's in any outfit
                                  : outfits?.flatMap(o => o.items)
                                      .find(itemInOutfit => itemInOutfit.wardrobeItemId === oi.wardrobeItemId)
                                      ?. wardrobeItemId === oi.wardrobeItemId && item // This doesn't work
                                      ? null // We need a better approach
                                      : ''
                              )
                            })) ?? []),
                        // Add the current item if it exists
                        ...(item ? [{ wardrobeItemId: item.id, name: item.name }] : [])
                      ];

                      // Find the item by ID
                      const foundItem = wardrobeItemsWithNames.find(
                        wi => wi.wardrobeItemId === outfitItem.wardrobeItemId
                      );

                      // If we still don't have a name, try to get it from the mock data directly
                      // This is a fallback since we're in a dev environment with mock data
                      let itemName = foundItem?.name;
                      if (!itemName) {
                        // Try to get from the main item
                        if (item && outfitItem.wardrobeItemId === item.id) {
                          itemName = item.name;
                        } else {
                          // Try to find in outfits
                          const outfitItemFound = outfits?.flatMap(o => o.items)
                            .find(oi => oi.wardrobeItemId === outfitItem.wardrobeItemId);
                          if (outfitItemFound && item && outfitItemFound.wardrobeItemId === item.id) {
                            itemName = item.name;
                          }
                        }
                      }

                      // Final fallback: if we still don't have a name, skip rendering
                      return itemName ? (
                        <span key={outfitItem.id} className="px-2 py-0.5 text-xs rounded-full bg-primary text-primary-foreground">
                          {itemName}
                        </span>
                      ) : null;
                    }).filter(Boolean)}
                  </div>
                  <p className="text-sm text-muted-foreground">{outfit.notes || 'No notes available'}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center py-8 text-muted-foreground">
              This item hasn't been added to any outfits yet.
            </p>
          )}
        </div>
      </div>

      {/* Outfit Suggestions */}
      <div className="px-4 pb-8 md:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-2xl tracking-tight mb-6">Outfit Suggestions</h2>
          {outfitSuggestions.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2">
              {outfitSuggestions.map((suggestion) => (
                <div key={suggestion.id} className="bg-muted rounded-xl p-4">
                  <h3 className="font-medium mb-3">{suggestion.name}</h3>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {suggestion.items.map((item) => (
                      <span key={item.id} className="px-2 py-0.5 text-xs rounded-full bg-primary text-primary-foreground">
                        {item.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center py-8 text-muted-foreground">
              No outfit suggestions available.
            </p>
          )}
        </div>
      </div>

      {/* Stats Section */}
      <div className="px-4 pb-8 md:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-2xl tracking-tight mb-6">Item Statistics</h2>
          <div className="grid gap-6 sm:grid-cols-3">
            <div className="bg-muted rounded-xl p-4 text-center">
              <h3 className="font-medium mb-2">Times Worn</h3>
              <p className="text-2xl font-bold">{timesWorn}</p>
            </div>
            <div className="bg-muted rounded-xl p-4 text-center">
              <h3 className="font-medium mb-2">Days Owned</h3>
              <p className="text-2xl font-bold">{daysSinceAdded}</p>
            </div>
            <div className="bg-muted rounded-xl p-4 text-center">
              <h3 className="font-medium mb-2">Wear Frequency</h3>
              <p className="text-2xl font-bold">
                {wearFrequency > 0 ? (wearFrequency * 100).toFixed(1) + '%' : '0%'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="px-4 pb-8 md:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row gap-4">
          <button
            onClick={handleDelete}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-border border-border text-destructive hover:bg-destructive/50"
          >
            <Archive size={20} />
            Delete Item
          </button>
          <button
            onClick={() => setShowEdit(true)}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-border border-border text-muted-foreground hover:bg-muted"
          >
            <Edit size={20} />
            Edit Item
          </button>
        </div>
      </div>

      {/* Edit Modal */}
      {showEdit && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center">
          <div className="bg-background rounded-xl p-6 w-full max-w-md">
            <div className="flex justify-between items-start mb-4">
              <h2 className="font-serif text-xl">Edit Item</h2>
              <button
                onClick={() => setShowEdit(false)}
                className="p-2 rounded-hover hover:bg-muted"
              >
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleEditSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Name</label>
                <input
                  type="text"
                  value={editData.name || ''}
                  onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-border border-input bg-background/50 focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Category</label>
                <select
                  value={editData.category || ''}
                  onChange={(e) => setEditData({ ...editData, category: e.target.value })}
                  className="w-full px-3 py-2 rounded-border border-input bg-background/50 focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                >
                  <option value="">Select category</option>
                  <option value="Tops">Tops</option>
                  <option value="Bottoms">Bottoms</option>
                  <option value="Shoes">Shoes</option>
                  <option value="Accessories">Accessories</option>
                  <option value="Outerwear">Outerwear</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Brand</label>
                <input
                  type="text"
                  value={editData.brand || ''}
                  onChange={(e) => setEditData({ ...editData, brand: e.target.value })}
                  className="w-full px-3 py-2 rounded-border border-input bg-background/50 focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Color</label>
                <input
                  type="text"
                  value={editData.color || ''}
                  onChange={(e) => setEditData({ ...editData, color: e.target.value })}
                  className="w-full px-3 py-2 rounded-border border-input bg-background/50 focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Size</label>
                <input
                  type="text"
                  value={editData.size || ''}
                  onChange={(e) => setEditData({ ...editData, size: e.target.value })}
                  className="w-full px-3 py-2 rounded-border border-input bg-background/50 focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium mb-2">Purchase Price</label>
                  <input
                    type="number"
                    step="0.01"
                    value={editData.purchasePrice || ''}
                    onChange={(e) => setEditData({ ...editData, purchasePrice: e.target.value })}
                    className="w-full px-3 py-2 rounded-border border-input bg-background/50 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Purchase Date</label>
                  <input
                    type="date"
                    value={editData.purchaseDate || ''}
                    onChange={(e) => setEditData({ ...editData, purchaseDate: e.target.value })}
                    className="w-full px-3 py-2 rounded-border border-input bg-background/50 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Notes</label>
                <textarea
                  value={editData.notes || ''}
                  onChange={(e) => setEditData({ ...editData, notes: e.target.value })}
                  className="w-full px-3 py-2 rounded-border border-input bg-background/50 focus:outline-none focus:ring-2 focus:ring-primary"
                  rows={4}
                />
              </div>
              <div className="flex justify-end pt-4">
                <button
                  type="button"
                  onClick={() => setShowEdit(false)}
                  className="px-4 py-2 text-sm font-medium rounded-border border-border text-muted-foreground hover:bg-muted"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="ml-2 px-4 py-2 text-sm font-medium rounded-border border-primary text-primary-foreground hover:bg-primary/90"
                  disabled={loading}
                >
                  {loading ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}