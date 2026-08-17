'use client'

import { useEffect, useState } from 'react'
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Frame,
  Heart,
  Loader2,
  Plus,
  Search,
  Shirt,
    User,
  UserPlus,
  X,
  MapPin,
  CheckCheck,
  UserRound,
  Menu,
  Trash2,
  Edit,
  Search as SearchIcon,
  SlidersHorizontal
} from 'lucide-react'
import wardrobeService, { type WardrobeItem, type Outfit } from '@/lib/mockData/wardrobe'

export default function NewOutfitPage() {
  const [wrdItems, setWrdItems] = useState<WardrobeItem[]>([])
  const [filteredItems, setFilteredItems] = useState<WardrobeItem[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Tops' | 'Bottoms' | 'Shoes' | 'Outerwear' | 'Accessories' | 'Traditional' | 'Other'>('All')
  const [outfitSlots, setOutfitSlots] = useState<Record<string, WardrobeItem | null>>({
    tops: null,
    bottoms: null,
    shoes: null,
    outerwear: null,
    accessories: null
  })
  const [outfitData, setOutfitData] = useState<{
    name: string
    occasion: string
    style: string
    notes: string
    season: string
    favorite: boolean
  }>({
    name: '',
    occasion: '',
    style: '',
    notes: '',
    season: '',
    favorite: false
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showItemModal, setShowItemModal] = useState(false)
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null)
  const [showSaveConfirmation, setShowSaveConfirmation] = useState(false)

  // Load wardrobe items on mount
  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      try {
        const items = await wardrobeService.getAllItems()
        setWrdItems(items)
        applyFilters()
      } catch (err) {
        setError('Failed to load wardrobe items')
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  // Apply filters based on search and category
  const applyFilters = () => {
    let filtered = [...wrdItems]

    // Apply category filter
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(item => item.category === selectedCategory)
    }

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim()
      filtered = filtered.filter(item =>
        item.name.toLowerCase().includes(query) ||
        (item.brand || '').toLowerCase().includes(query) ||
        (item.color || '').toLowerCase().includes(query)
      )
    }

    setFilteredItems(filtered)
  }

  // Watch for changes to searchQuery or selectedCategory
  useEffect(() => {
    applyFilters()
  }, [searchQuery, selectedCategory, wrdItems])

  // Handle item selection for a slot
  const handleItemSelect = (item: WardrobeItem) => {
    if (selectedSlot) {
      setOutfitSlots(prev => ({
        ...prev,
        [selectedSlot]: item
      }))
      setShowItemModal(false)
      setSelectedSlot(null)
    }
  }

  // Handle removing an item from a slot
  const handleRemoveItem = (slot: keyof typeof outfitSlots) => {
    setOutfitSlots(prev => ({
      ...prev,
      [slot]: null
    }))
  }

  // Handle saving the outfit
  const handleSaveOutfit = async () => {
    // Validate that we have at least some items selected
    const selectedItems = Object.values(outfitSlots).filter(item => item !== null)
    if (selectedItems.length === 0) {
      setError('Please select at least one item for your outfit')
      return
    }

    // Validate required fields
    if (!outfitData.name || !outfitData.name.trim()) {
      setError('Please give your outfit a name')
      return
    }

    setLoading(true)
    try {
      // Convert outfitSlots to OutfitItem[] format
      const outfitItems: { id: string; outfitId: string; wardrobeItemId: string; role: 'TOP' | 'BOTTOM' | 'SHOES' | 'OUTERWEAR' | 'ACCESSORIES' }[] = []

      // Add each non-null slot to the outfit items
      const slotMapping: Record<string, 'TOP' | 'BOTTOM' | 'SHOES' | 'OUTERWEAR' | 'ACCESSORIES'> = {
        tops: 'TOP',
        bottoms: 'BOTTOM',
        shoes: 'SHOES',
        outerwear: 'OUTERWEAR',
        accessories: 'ACCESSORIES'
      }

      Object.entries(outfitSlots).forEach(([slot, item]) => {
        if (item) {
          // Safely access the slot mapping
          const role = slotMapping[slot as keyof typeof slotMapping];
          outfitItems.push({
            id: `${outfitData.name || 'outfit'}-${slot}-${Date.now()}`, // Temporary ID
            outfitId: 'temp-outfit-id', // Will be replaced by actual ID after saving
            wardrobeItemId: item.id,
            role: role
          })
        }
      })

      // Create the outfit object
      const newOutfit: Omit<Outfit, 'id'> = {
        name: outfitData.name,
        occasion: outfitData.occasion || undefined,
        style: outfitData.style || undefined,
        season: outfitData.season || undefined,
        notes: outfitData.notes || undefined,
        favorite: outfitData.favorite || false,
        worn: 0, // New outfit starts with 0 wears
        items: outfitItems
      }

      // Save the outfit using the wardrobe service
      const savedOutfit = await wardrobeService.addOutfit(newOutfit)

      // Reset form
      setOutfitSlots({
        tops: null,
        bottoms: null,
        shoes: null,
        outerwear: null,
        accessories: null
      })
      setOutfitData({
        name: '',
        occasion: '',
        style: '',
        notes: '',
        season: '',
        favorite: false
      })
      setShowSaveConfirmation(true)

      // Hide confirmation after 3 seconds
      setTimeout(() => {
        setShowSaveConfirmation(false)
      }, 3000)
    } catch (err) {
      setError('Failed to save outfit. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  // Helper function to get slot label
  const getSlotLabel = (slot: keyof typeof outfitSlots): string => {
    switch (slot) {
      case 'tops': return 'Top'
      case 'bottoms': return 'Bottom'
      case 'shoes': return 'Shoes'
      case 'outerwear': return 'Outerwear'
      case 'accessories': return 'Accessories'
      default: return slot
    }
  }

  // Helper function to get slot icon
  const getSlotIcon = (slot: keyof typeof outfitSlots) => {
    switch (slot) {
      case 'tops': return Shirt
      case 'bottoms': return User // Using User as pants placeholder
      case 'shoes': return MapPin // Using MapPin as shoes placeholder
      case 'outerwear': return CheckCheck // Using CheckCheck as jacket placeholder
      case 'accessories': return UserRound // Using UserRound as accessory placeholder
      default: return Shirt
    }
  }

  // Calculate completion percentage
  const completionPercentage = Math.floor(
    (Object.values(outfitSlots).filter(item => item !== null).length / 5) * 100
  )

  if (loading && wrdItems.length === 0) {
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
          <h1 className="flex-1 text-center font-serif text-2xl tracking-tight">Create New Outfit</h1>
          <div className="flex items-center gap-2">
            <button
              onClick={handleSaveOutfit}
              disabled={loading}
              className="px-4 py-2 text-sm font-medium rounded-border bg-primary text-primary-foreground hover:bg-primary/80"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4" />
                  Saving...
                </>
              ) : (
                <>
                  <Plus className="mr-2" />
                  Save Outfit
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="pt-16 pb-8 px-4 md:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Three-pane layout */}
          <div className="grid grid-cols-[250px_1fr_300px] gap-6 h-[calc(100vh-160px)]">
            {/* Left Pane: Wardrobe Selection */}
            <div className="space-y-4">
              <h2 className="font-serif text-xl">Wardrobe</h2>
              <div className="space-y-3">
                {/* Search */}
                <div className="relative">
                  <SearchIcon className="absolute inset-y-0 left-3 flex h-5 w-5 items-center justify-center text-muted-foreground" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by name, brand, or color..."
                    className="w-full pl-10 pr-4 py-2 rounded-border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>

                {/* Category Filter */}
                <div className="relative">
                  <Menu className="absolute inset-y-0 left-3 flex h-5 w-5 items-center justify-center text-muted-foreground" />
                  <button
                    onClick={() => {
                      // In a real implementation, this would open a dropdown
                      // For simplicity, we'll just cycle through categories for demo
                      const categories = ['All', 'Tops', 'Bottoms', 'Shoes', 'Outerwear', 'Accessories', 'Traditional', 'Other'] as const
                      const currentIndex = categories.indexOf(selectedCategory)
                      const nextIndex = (currentIndex + 1) % categories.length
                      setSelectedCategory(categories[nextIndex])
                    }}
                    className="w-full pl-10 pr-4 py-2 text-left text-sm rounded-border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    {selectedCategory}
                    <ChevronDown className="ml-auto h-4 w-4" />
                  </button>
                </div>

                {/* Items Grid */}
                <div className="grid gap-3">
                  {filteredItems.length > 0 ? (
                    filteredItems.map(item => (
                      <div
                        key={item.id}
                        onClick={() => {
                          // This would open item detail or quick select
                          // For now, we'll just show it's selectable
                        }}
                        className={`cursor-pointer p-3 bg-card rounded-xl border border-border hover:shadow-md transition-colors`}
                      >
                        <div className="flex items-start justify-between">
                          <h3 className="font-serif">{item.name}</h3>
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
                        <div className="mt-2 flex items-start gap-2">
                          <p className="text-xs">Color:</p>
                          <p className="text-xs text-muted-foreground">{item.color || '—'}</p>
                        </div>
                        <div className="mt-2 flex items-start gap-2">
                          <p className="text-xs">Size:</p>
                          <p className="text-xs text-muted-foreground">{item.size || '—'}</p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-muted-foreground text-center py-8">
                      No items found
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Center Pane: Outfit Canvas */}
            <div className="space-y-6">
              <h2 className="font-serif text-xl">Your Outfit</h2>
              <div className="space-y-4">
                {/* Completion Indicator */}
                <div className="space-y-3">
                  <p className="text-sm font-medium text-muted-foreground">
                    {completionPercentage}% complete
                  </p>
                  <div className="w-full bg-muted/50 rounded-full h-2.5">
                    <div
                      className={`bg-primary h-2.5 rounded-full transition-all duration-500`}
                      style={{ width: `${completionPercentage}%` }}
                    ></div>
                  </div>
                  {completionPercentage < 100 && (
                    <p className="text-xs text-muted-foreground mt-1 text-center">
                      Add {5 - Object.values(outfitSlots).filter(item => item !== null).length} more item{
                        Object.values(outfitSlots).filter(item => item !== null).length === 4 ? '' : 's'
                      } to complete your outfit
                    </p>
                  )}
                </div>

                {/* Outfit Slots */}
                <div className="space-y-6">
                  {[
                    { id: 'tops', label: 'Top', icon: Shirt },
                    { id: 'bottoms', label: 'Bottom', icon: User },
                    { id: 'shoes', label: 'Shoes', icon: MapPin },
                    { id: 'outerwear', label: 'Outerwear', icon: CheckCheck },
                    { id: 'accessories', label: 'Accessories', icon: UserRound }
                  ].map(slot => (
                    <div key={slot.id} className="border border-border rounded-xl p-4">
                      <div className="flex items-start justify-between mb-3">
                        <h3 className="font-serif">{slot.label}</h3>
                        <button
                          onClick={() => {
                            setSelectedSlot(slot.id)
                            setShowItemModal(true)
                          }}
                          className="p-1 rounded-hover hover:bg-muted"
                        >
                          {outfitSlots[slot.id as keyof typeof outfitSlots] ? (
                            <X size={18} className="text-destructive" />
                          ) : (
                            <Plus size={18} />
                          )}
                        </button>
                      </div>
                      <div className="flex items-center justify-center h-40 bg-muted/50 rounded-xl relative">
                        {outfitSlots[slot.id as keyof typeof outfitSlots] ? (
                          <div className="flex items-center">
                            <div className="relative w-16 h-24">
                              {/* Item Background */}
                              <div className="absolute inset-0 flex items-center justify-center bg-muted/50">
                                {getSlotIcon(slot.id as keyof typeof outfitSlots)({ className: 'text-muted-foreground/50', size: 24 })}
                              </div>
                              {/* Item Image Placeholder */}
                              <div className="absolute inset-0 flex items-center justify-center">
                                {getSlotIcon(slot.id as keyof typeof outfitSlots)({ className: 'text-muted-foreground', size: 20 })}
                              </div>
                              {/* Category Label */}
                              <div className="absolute bottom-0 left-0 right-0 flex items-center justify-center px-2 py-0.5 text-xs font-medium bg-black/50 text-white">
                                {outfitSlots[slot.id as keyof typeof outfitSlots]?.category}
                              </div>
                            </div>
                            <div className="ml-3">
                              <p className="text-xs font-medium">{outfitSlots[slot.id as keyof typeof outfitSlots]?.name}</p>
                              <p className="text-xs text-muted-foreground">
                                {outfitSlots[slot.id as keyof typeof outfitSlots]?.brand || '—'}
                              </p>
                            </div>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center">
                            {getSlotIcon(slot.id as keyof typeof outfitSlots)({ className: 'h-8 w-8 text-muted-foreground/50 mb-2' })}
                            <p className="text-xs text-muted-foreground">Tap to add</p>
                          </div>
                        )}
                      </div>
                      {outfitSlots[slot.id as keyof typeof outfitSlots] && (
                        <div className="mt-3 flex items-start gap-2">
                          <p className="text-xs font-medium">Worn with this outfit:</p>
                          <p className="text-xs text-muted-foreground">
                            {/* This would ideally show how many times this specific item has been worn in outfits */}
                            {/* For now, we'll show the item's total wear count */}
                            {outfitSlots[slot.id as keyof typeof outfitSlots]?.worn} times
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Pane: Outfit Info */}
            <div className="space-y-4">
              <h2 className="font-serif text-xl">Outfit Details</h2>
              <div className="space-y-4">
                {/* Outfit Name */}
                <div className="space-y-3">
                  <label className="block text-sm font-medium mb-1">Outfit Name</label>
                  <input
                    type="text"
                    value={outfitData.name || ''}
                    onChange={(e) => setOutfitData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="e.g., Casual Friday, Date Night, Weekend Hike"
                    className="w-full px-4 py-3 text-sm rounded-border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>

                {/* Occasion */}
                <div className="space-y-3">
                  <label className="block text-sm font-medium mb-1">Occasion</label>
                  <input
                    type="text"
                    value={outfitData.occasion || ''}
                    onChange={(e) => setOutfitData(prev => ({ ...prev, occasion: e.target.value }))}
                    placeholder="e.g., Work, Party, Gym, Brunch"
                    className="w-full px-4 py-3 text-sm rounded-border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>

                {/* Style */}
                <div className="space-y-3">
                  <label className="block text-sm font-medium mb-1">Style</label>
                  <input
                    type="text"
                    value={outfitData.style || ''}
                    onChange={(e) => setOutfitData(prev => ({ ...prev, style: e.target.value }))}
                    placeholder="e.g., Casual, Formal, Sporty, Boho"
                    className="w-full px-4 py-3 text-sm rounded-border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>

                {/* Season */}
                <div className="space-y-3">
                  <label className="block text-sm font-medium mb-1">Season</label>
                  <select
                    value={outfitData.season || ''}
                    onChange={(e) => setOutfitData(prev => ({ ...prev, season: e.target.value }))}
                    className="w-full px-4 py-3 text-sm rounded-border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="">Select season (optional)</option>
                    <option value="Spring">Spring</option>
                    <option value="Summer">Summer</option>
                    <option value="Fall">Fall</option>
                    <option value="Winter">Winter</option>
                  </select>
                </div>

                {/* Notes */}
                <div className="space-y-3">
                  <label className="block text-sm font-medium mb-1">Notes (optional)</label>
                  <textarea
                    value={outfitData.notes || ''}
                    onChange={(e) => setOutfitData(prev => ({ ...prev, notes: e.target.value }))}
                    placeholder="Any special notes about this outfit..."
                    className="w-full px-4 py-3 text-sm rounded-border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                    rows={4}
                  />
                </div>

                {/* Favorite Toggle */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setOutfitData(prev => ({ ...prev, favorite: !prev.favorite }))}
                    className="flex items-center gap-2 p-2 rounded-border border-border hover:bg-muted"
                  >
                    <Heart size={20} fill={outfitData.favorite ? 'currentColor' : 'none'} />
                    <span className="text-sm font-medium">
                      {outfitData.favorite ? 'Favorite' : 'Add to favorites'}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Item Selection Modal */}
      {showItemModal && selectedSlot && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/50 backdrop-blur-sm">
          <div className="bg-card p-6 w-full max-w-md mx-4 rounded-xl shadow-lg">
            <div className="flex items-start justify-between mb-4">
              <h2 className="font-serif text-xl">Select {getSlotLabel(selectedSlot as keyof typeof outfitSlots)}</h2>
              <button
                onClick={() => {
                  setShowItemModal(false)
                  setSelectedSlot(null)
                }}
                className="p-1 rounded-hover hover:bg-muted"
              >
                <X size={20} />
              </button>
            </div>
            <div className="space-y-4">
              <div className="relative">
                <SearchIcon className="absolute inset-y-0 left-3 flex h-5 w-5 items-center justify-center text-muted-foreground" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value)
                    // Apply filters immediately for modal
                    applyFilters()
                  }}
                  placeholder="Search items..."
                  className="w-full pl-10 pr-4 py-2 rounded-border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <div className="space-y-3">
                <p className="text-xs text-muted-foreground">
                  {filteredItems.length} items found
                </p>
              </div>
              <div className="space-y-1">
                <div className="grid gap-3">
                  {filteredItems.length > 0 ? (
                    filteredItems.map(item => (
                      <div
                        key={item.id}
                        onClick={() => handleItemSelect(item)}
                        className={`cursor-pointer p-4 bg-card rounded-xl border border-border hover:shadow-lg transition-all`}
                      >
                        <div className="flex items-start justify-between">
                          <h3 className="font-serif">{item.name}</h3>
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
                        <div className="mt-3 grid gap-4">
                          <div>
                            <p className="text-xs font-medium">Color</p>
                            <p className="text-xs text-muted-foreground">{item.color || '—'}</p>
                          </div>
                          <div>
                            <p className="text-xs font-medium">Size</p>
                            <p className="text-xs text-muted-foreground">{item.size || '—'}</p>
                          </div>
                          <div>
                            <p className="text-xs font-medium">Brand</p>
                            <p className="text-xs text-muted-foreground">{item.brand || '—'}</p>
                          </div>
                          <div>
                            <p className="text-xs font-medium">Worn</p>
                            <p className="text-xs text-muted-foreground">{item.worn} times</p>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-muted-foreground text-center py-8">
                      No items match your search
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Save Confirmation */}
      {showSaveConfirmation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/50 backdrop-blur-sm">
          <div className="bg-card p-6 text-center rounded-xl shadow-lg">
            <h2 className="font-serif text-xl mb-4">Outfit Saved!</h2>
            <p className="text-sm text-muted-foreground mb-6">
              Your outfit has been saved to your collection.
            </p>
            <div className="flex items-center justify-center space-x-4">
              <button
                onClick={() => {
                  setShowSaveConfirmation(false)
                  window.history.back()
                }}
                className="px-4 py-2 text-sm font-medium rounded-border border-border text-muted-foreground hover:bg-muted"
              >
                <ArrowUpRight size={20} />
                Back to outfits
              </button>
              <button
                onClick={() => {
                  setShowSaveConfirmation(false)
                  // Reset form to create another outfit
                  setOutfitSlots({
                    tops: null,
                    bottoms: null,
                    shoes: null,
                    outerwear: null,
                    accessories: null
                  })
                  setOutfitData({
                    name: '',
                    occasion: '',
                    style: '',
                    notes: '',
                    season: '',
                    favorite: false
                  })
                }}
                className="px-4 py-2 text-sm font-medium rounded-border bg-primary text-primary-foreground hover:bg-primary/80"
              >
                <Plus className="mr-2" />
                Create another
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}