'use client'

import { useState } from 'react'
import {
  Plus,
  X,
  Camera,
  Image,
  Heart,
  MapPin,
  Clock,
  DollarSign,
  CheckCheck,
  AlertTriangle,
  Loader2,
} from 'lucide-react'

export default function AddClothesPage() {
  const [step, setStep] = useState<'method' | 'manual' | 'photo'>('method')
  const [manualData, setManualData] = useState({
    name: '',
    category: '',
    subcategory: '',
    brand: '',
    color: '',
    size: '',
    material: '',
    season: '',
    occasion: '',
    style: '',
    fit: '',
    condition: '',
    notes: '',
    purchasePrice: '',
    purchaseDate: ''
  })
  const [photoData, setPhotoData] = useState({
    previewUrl: null as string | null,
    isAnalyzing: false,
    suggestedAttributes: {
      category: '',
      color: '',
      brand: '',
      material: '',
      season: '',
      occasion: '',
      style: ''
    }
  })
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const handleMethodSelect = (method: 'manual' | 'photo') => {
    setStep(method)
  }

  const handleManualChange = (field: keyof typeof manualData, value: string) => {
    setManualData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Simulate photo upload and analysis
    setPhotoData(prev => ({
      ...prev,
      previewUrl: URL.createObjectURL(file),
      isAnalyzing: true
    }))

    // Simulate AI analysis delay
    setTimeout(() => {
      // In a real implementation, this would call an AI service
      // For now, we'll provide mock suggestions based on the filename or random selection
      const mockCategories = ['Tops', 'Bottoms', 'Shoes', 'Outerwear', 'Accessories', 'Knitwear']
      const mockColors = ['Black', 'White', 'Blue', 'Beige', 'Grey', 'Brown', 'Olive', 'Navy', 'Red', 'Green']
      const mockBrands = ['Arket', 'Cos', 'Uniqlo', 'H&M', 'Everlane', 'Levi\'s', '& Other Stories', 'Nike', 'Adidas', 'Daniel Wellington']
      const mockMaterials = ['Cotton', 'Polyester', 'Wool', 'Denim', 'Leather', 'Silk', 'Linen', 'Rayon', 'Nylon', 'Spandex']
      const mockSeasons = ['All Season', 'Spring', 'Summer', 'Fall', 'Winter']
      const mockOccasions = ['Casual', 'Office', 'Date', 'Sporty', 'Formal', 'Travel', 'Party']
      const mockStyles = ['Minimal', 'Streetwear', 'Smart Casual', 'Formal', 'Sporty', 'Traditional']

      setPhotoData(prev => ({
        ...prev,
        isAnalyzing: false,
        suggestedAttributes: {
          category: mockCategories[Math.floor(Math.random() * mockCategories.length)],
          color: mockColors[Math.floor(Math.random() * mockColors.length)],
          brand: mockBrands[Math.floor(Math.random() * mockBrands.length)],
          material: mockMaterials[Math.floor(Math.random() * mockMaterials.length)],
          season: mockSeasons[Math.floor(Math.random() * mockSeasons.length)],
          occasion: mockOccasions[Math.floor(Math.random() * mockOccasions.length)],
          style: mockStyles[Math.floor(Math.random() * mockStyles.length)]
        }
      }))
    }, 1500)
  }

  const handleAttributeChange = (field: keyof typeof photoData.suggestedAttributes, value: string) => {
    setPhotoData(prev => ({
      ...prev,
      suggestedAttributes: {
        ...prev.suggestedAttributes,
        [field]: value
      }
    }))
  }

  const handleSaveManual = async () => {
    // Basic validation
    if (!manualData.name.trim() || !manualData.category.trim()) {
      setError('Please fill in at least the name and category')
      return
    }

    setIsSaving(true)
    setError(null)

    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))

      // In a real implementation, this would call the wardrobe service
      // For now, we'll just simulate success
      setSuccess(true)
      setIsSaving(false)

      // Reset form after delay
      setTimeout(() => {
        setManualData({
          name: '',
          category: '',
          subcategory: '',
          brand: '',
          color: '',
          size: '',
          material: '',
          season: '',
          occasion: '',
          style: '',
          fit: '',
          condition: '',
          notes: '',
          purchasePrice: '',
          purchaseDate: ''
        })
        setStep('method')
        setSuccess(false)
      }, 2000)
    } catch (err) {
      setError('Failed to save item. Please try again.')
      setIsSaving(false)
    }
  }

  const handleSavePhoto = async () => {
    setIsSaving(true)
    setError(null)

    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))

      // In a real implementation, this would call the wardrobe service
      // For now, we'll just simulate success
      setSuccess(true)
      setIsSaving(false)

      // Reset form after delay
      setTimeout(() => {
        setPhotoData({
          previewUrl: null,
          isAnalyzing: false,
          suggestedAttributes: {
            category: '',
            color: '',
            brand: '',
            material: '',
            season: '',
            occasion: '',
            style: ''
          }
        })
        setStep('method')
        setSuccess(false)
      }, 2000)
    } catch (err) {
      setError('Failed to save item. Please try again.')
      setIsSaving(false)
    }
  }

  const categories = ['Tops', 'Bottoms', 'Shoes', 'Outerwear', 'Accessories', 'Knitwear']
  const seasons = ['All Season', 'Spring', 'Summer', 'Fall', 'Winter']
  const occasions = ['Casual', 'Office', 'Date', 'Sporty', 'Formal', 'Travel', 'Party']
  const styles = ['Minimal', 'Streetwear', 'Smart Casual', 'Formal', 'Sporty', 'Traditional']
  const fits = ['Oversized', 'Regular', 'Relaxed', 'Straight', 'Slim', 'Loose']
  const conditions = ['New', 'Like New', 'Good', 'Fair', 'Worn']

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="w-full max-w-md space-y-6 p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h1 className="font-serif text-2xl">Add clothing</h1>
          <button
            onClick={() => {
              // In a real implementation, this would navigate back
              // For now, we'll just reset
              setStep('method')
            }}
            className="p-1 rounded-hover hover:bg-muted"
          >
            <X size={20} />
          </button>
        </div>

        {/* Method Selection */}
        {step === 'method' && (
          <>
            <p className="text-sm text-muted-foreground mb-4">
              How would you like to add your clothing item?
            </p>
            <div className="grid gap-4">
              <button
                onClick={() => handleMethodSelect('manual')}
                className="flex flex-col items-center justify-center p-6 rounded-border border-border hover:bg-muted"
              >
                <Plus size={24} />
                <p className="mt-2 text-sm font-medium">Add manually</p>
                <p className="text-xs text-muted-foreground">
                  Enter all details yourself
                </p>
              </button>
              <button
                onClick={() => handleMethodSelect('photo')}
                className="flex flex-col items-center justify-center p-6 rounded-border border-border hover:bg-muted"
              >
                <Camera size={24} />
                <p className="mt-2 text-sm font-medium">Add with photo</p>
                <p className="text-xs text-muted-foreground">
                  Upload a photo and we\'ll suggest details
                </p>
              </button>
            </div>
          </>
        )}

        {/* Manual Entry Form */}
        {step === 'manual' && (
          <form onSubmit={handleSaveManual} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium mb-1">Name *</label>
                <input
                  type="text"
                  value={manualData.name}
                  onChange={(e) => handleManualChange('name', e.target.value)}
                  className="w-full px-3 py-2 rounded-border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="e.g. Black oversized cotton shirt"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Category *</label>
                <select
                  value={manualData.category}
                  onChange={(e) => handleManualChange('category', e.target.value)}
                  className="w-full px-3 py-2 rounded-border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                  required
                >
                  <option value="">Select category</option>
                  {categories.map(category => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium mb-1">Subcategory</label>
                <input
                  type="text"
                  value={manualData.subcategory}
                  onChange={(e) => handleManualChange('subcategory', e.target.value)}
                  className="w-full px-3 py-2 rounded-border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="e.g. Overshirt, Polo, Jeans"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium mb-1">Brand</label>
                <input
                  type="text"
                  value={manualData.brand}
                  onChange={(e) => handleManualChange('brand', e.target.value)}
                  className="w-full px-3 py-2 rounded-border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="e.g. Arket, Cos, Uniqlo"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Color</label>
                <input
                  type="text"
                  value={manualData.color}
                  onChange={(e) => handleManualChange('color', e.target.value)}
                  className="w-full px-3 py-2 rounded-border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="e.g. Black, White, Blue"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Size</label>
                <input
                  type="text"
                  value={manualData.size}
                  onChange={(e) => handleManualChange('size', e.target.value)}
                  className="w-full px-3 py-2 rounded-border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="e.g. M, 32, L"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Material</label>
                <input
                  type="text"
                  value={manualData.material}
                  onChange={(e) => handleManualChange('material', e.target.value)}
                  className="w-full px-3 py-2 rounded-border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="e.g. Cotton, Polyester, Wool"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium mb-1">Season</label>
                <select
                  value={manualData.season}
                  onChange={(e) => handleManualChange('season', e.target.value)}
                  className="w-full px-3 py-2 rounded-border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="">Select season</option>
                  {seasons.map(season => (
                    <option key={season} value={season}>
                      {season}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Occasion</label>
                <select
                  value={manualData.occasion}
                  onChange={(e) => handleManualChange('occasion', e.target.value)}
                  className="w-full px-3 py-2 rounded-border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="">Select occasion</option>
                  {occasions.map(occasion => (
                    <option key={occasion} value={occasion}>
                      {occasion}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium mb-1">Style</label>
                <select
                  value={manualData.style}
                  onChange={(e) => handleManualChange('style', e.target.value)}
                  className="w-full px-3 py-2 rounded-border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="">Select style</option>
                  {styles.map(style => (
                    <option key={style} value={style}>
                      {style}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium mb-1">Fit</label>
                <select
                  value={manualData.fit}
                  onChange={(e) => handleManualChange('fit', e.target.value)}
                  className="w-full px-3 py-2 rounded-border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="">Select fit</option>
                  {fits.map(fit => (
                    <option key={fit} value={fit}>
                      {fit}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Condition</label>
                <select
                  value={manualData.condition}
                  onChange={(e) => handleManualChange('condition', e.target.value)}
                  className="w-full px-3 py-2 rounded-border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="">Select condition</option>
                  {conditions.map(condition => (
                    <option key={condition} value={condition}>
                      {condition}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium mb-1">Notes</label>
                <textarea
                  value={manualData.notes}
                  onChange={(e) => handleManualChange('notes', e.target.value)}
                  className="w-full px-3 py-2 rounded-border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                  rows={3}
                  placeholder="Any additional details about the item..."
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium mb-1">Purchase price (optional)</label>
                <input
                  type="number"
                  value={manualData.purchasePrice}
                  onChange={(e) => handleManualChange('purchasePrice', e.target.value)}
                  className="w-full px-3 py-2 rounded-border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="e.g. 35.00"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Purchase date (optional)</label>
                <input
                  type="date"
                  value={manualData.purchaseDate}
                  onChange={(e) => handleManualChange('purchaseDate', e.target.value)}
                  className="w-full px-3 py-2 rounded-border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            </div>

            <div className="flex justify-end pt-4">
              {error && (
                <span className="mr-2 text-xs text-destructive">
                  <AlertTriangle size={16} className="mr-1" />
                  {error}
                </span>
              )}
              {success && (
                <span className="mr-2 text-xs text-success">
                  <CheckCheck size={16} className="mr-1" />
                  Item saved successfully!
                </span>
              )}
              <button
                type="button"
                onClick={() => setStep('method')}
                className="px-4 py-2 text-sm font-medium rounded-border border-border text-muted-foreground hover:bg-muted"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="ml-2 px-4 py-2 text-sm font-medium rounded-border bg-primary text-primary-foreground hover:bg-primary/80"
              >
                {isSaving ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2" />
                    Saving...
                  </>
                ) : (
                  <>
                    <CheckCheck size={20} className="mr-2" />
                    Save item
                  </>
                )}
              </button>
            </div>
          </form>
        )}

        {/* Photo Upload */}
        {step === 'photo' && (
          <form onSubmit={e => e.preventDefault()} className="space-y-4">
            <div className="text-center">
              <label className="inline-flex cursor-pointer items-center justify-center w-32 h-32 rounded-border border-border hover:bg-muted">
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handlePhotoUpload}
                >
                  <Camera size={24} />
                </input>
                <p className="mt-2 text-xs text-muted-foreground block">
                  Click to upload or drag and drop
                </p>
              </label>
              <p className="mt-1 text-xs text-muted-foreground">
                Supported formats: JPG, PNG, HEIC
              </p>
            </div>

            {photoData.previewUrl && (
              <div className="relative">
                <img
                  src={photoData.previewUrl}
                  alt="Preview"
                  className="w-full h-64 object-contain rounded-border bg-muted"
                />
                {photoData.isAnalyzing && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                    <Loader2 className="h-6 w-6 text-white" />
                    <span className="ml-2 text-sm text-white">Analyzing clothing...</span>
                  </div>
                )}
              </div>
            )}

            {!photoData.isAnalyzing && photoData.previewUrl && (
              <div className="space-y-4">
                <h2 className="font-serif text-lg">Review suggested details</h2>
                <p className="text-sm text-muted-foreground mb-4">
                  You can edit any of the suggested attributes below
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-medium mb-1">Category</label>
                    <input
                      type="text"
                      value={photoData.suggestedAttributes.category}
                      onChange={(e) => handleAttributeChange('category', e.target.value)}
                      className="w-full px-3 py-2 rounded-border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Color</label>
                    <input
                      type="text"
                      value={photoData.suggestedAttributes.color}
                      onChange={(e) => handleAttributeChange('color', e.target.value)}
                      className="w-full px-3 py-2 rounded-border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Brand</label>
                    <input
                      type="text"
                      value={photoData.suggestedAttributes.brand}
                      onChange={(e) => handleAttributeChange('brand', e.target.value)}
                      className="w-full px-3 py-2 rounded-border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Material</label>
                    <input
                      type="text"
                      value={photoData.suggestedAttributes.material}
                      onChange={(e) => handleAttributeChange('material', e.target.value)}
                      className="w-full px-3 py-2 rounded-border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-medium mb-1">Season</label>
                    <input
                      type="text"
                      value={photoData.suggestedAttributes.season}
                      onChange={(e) => handleAttributeChange('season', e.target.value)}
                      className="w-full px-3 py-2 rounded-border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Occasion</label>
                    <input
                      type="text"
                      value={photoData.suggestedAttributes.occasion}
                      onChange={(e) => handleAttributeChange('occasion', e.target.value)}
                      className="w-full px-3 py-2 rounded-border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Style</label>
                    <input
                      type="text"
                      value={photoData.suggestedAttributes.style}
                      onChange={(e) => handleAttributeChange('style', e.target.value)}
                      className="w-full px-3 py-2 rounded-border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-end pt-4">
              {error && (
                <span className="mr-2 text-xs text-destructive">
                  <AlertTriangle size={16} className="mr-1" />
                  {error}
                </span>
              )}
              {success && (
                <span className="mr-2 text-xs text-success">
                  <CheckCheck size={16} className="mr-1" />
                  Item saved successfully!
                </span>
              )}
              <button
                type="button"
                onClick={() => setStep('method')}
                className="px-4 py-2 text-sm font-medium rounded-border border-border text-muted-foreground hover:bg-muted"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSavePhoto}
                disabled={isSaving || !photoData.previewUrl || photoData.isAnalyzing}
                className="ml-2 px-4 py-2 text-sm font-medium rounded-border bg-primary text-primary-foreground hover:bg-primary/80"
              >
                {isSaving ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2" />
                    Saving...
                  </>
                ) : (
                  <>
                    <CheckCheck size={20} className="mr-2" />
                    Save item
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}