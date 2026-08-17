'use client'

import { useState, useEffect } from 'react'
import {
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Circle,
  Clock,
  DollarSign,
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
  SlidersHorizontal,
  MessageCircle,
  Sparkles,
  Watch,
  Target,
  List
} from 'lucide-react'
import wardrobeService, { type WardrobeItem, type Outfit } from '@/lib/mockData/wardrobe'

export default function StylistPage() {
  const [wrdItems, setWrdItems] = useState<WardrobeItem[]>([])
  const [outfits, setOutfits] = useState<Outfit[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [quickPrompts, setQuickPrompts] = useState<Array<{id: string; title: string; description: string; icon: React.ComponentType<any>}>>([])
  const [recommendations, setRecommendations] = useState<Array<{id: string; outfit: Outfit; reasoning: string; confidence: number}>>([])
  const [selectedRecommendation, setSelectedRecommendation] = useState<any>(null)
  const [chatInput, setChatInput] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)

  // Load data on mount
  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      try {
        // Load wardrobe items
        const items = await wardrobeService.getAllItems()
        setWrdItems(items)

        // Load outfits
        const outfitList = await wardrobeService.getOutfits()
        setOutfits(outfitList)

        // Initialize quick prompts
        setQuickPrompts([
          {
            id: 'casual-day',
            title: 'Casual Day Out',
            description: 'Create a comfortable, everyday look',
            icon: Shirt
          },
          {
            id: 'office-ready',
            title: 'Office Ready',
            description: 'Professional attire for work',
            icon: Target
          },
          {
            id: 'date-night',
            title: 'Date Night',
            description: 'Something special for evenings out',
            icon: Heart
          },
          {
            id: 'weekend-casual',
            title: 'Weekend Casual',
            description: 'Relaxed weekend attire',
            icon: Watch
          },
          {
            id: 'formal-event',
            title: 'Formal Event',
            description: 'Elegant attire for special occasions',
            icon: Bot
          },
          {
            id: 'workout-gear',
            title: 'Workout Gear',
            description: 'Athleisure and activewear',
            icon: DollarSign
          }
        ])

        // Generate initial recommendations
        await generateRecommendations('casual day out')
      } catch (err) {
        setError('Failed to load stylist data')
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  // Generate outfit recommendations based on prompt
  const generateRecommendations = async (prompt: string) => {
    setIsGenerating(true)
    try {
      // In a real implementation, this would call an AI service
      // For now, we'll simulate with mock data based on the prompt
      await new Promise(resolve => setTimeout(resolve, 1500))

      // Mock recommendations based on prompt
      const mockRecs: Array<{id: string; outfit: Outfit; reasoning: string; confidence: number}> = []

      // Filter outfits based on prompt keywords
      const filteredOutfits = outfits.filter(outfit =>
        prompt.toLowerCase().split(' ').some(word =>
          outfit.name.toLowerCase().includes(word) ||
          (outfit.occasion && outfit.occasion.toLowerCase().includes(word)) ||
          (outfit.style && outfit.style.toLowerCase().includes(word))
        )
      )

      // If we have matching outfits, use them; otherwise use all outfits
      const outfitsToUse = filteredOutfits.length > 0 ? filteredOutfits : outfits

      // Create 3 mock recommendations
      for (let i = 0; i < Math.min(3, outfitsToUse.length); i++) {
        const outfit = outfitsToUse[i]
        let reasoning = ''
        let confidence = 0

        if (prompt.includes('casual') || prompt.includes('everyday')) {
          reasoning = 'This outfit combines comfortable basics with stylish accessories for a relaxed yet put-together look perfect for daily activities.'
          confidence = 0.85 + Math.random() * 0.1
        } else if (prompt.includes('office') || prompt.includes('work') || prompt.includes('professional')) {
          reasoning = 'Professional attire that balances comfort with workplace appropriateness, featuring classic pieces that mix and match easily.'
          confidence = 0.8 + Math.random() * 0.15
        } else if (prompt.includes('date') || prompt.includes('evening') || prompt.includes('special')) {
          reasoning = 'Elevated evening attire with sophisticated pieces that create a polished, date-worthy impression.'
          confidence = 0.75 + Math.random() * 0.2
        } else if (prompt.includes('weekend') || prompt.includes('relaxed')) {
          reasoning = 'Relaxed weekend ensemble prioritizing comfort without sacrificing style, ideal for leisure activities.'
          confidence = 0.8 + Math.random() * 0.15
        } else if (prompt.includes('formal') || prompt.includes('elegant')) {
          reasoning = 'Formal attire featuring refined pieces suitable for special occasions and dressy events.'
          confidence = 0.7 + Math.random() * 0.25
        } else if (prompt.includes('workout') || prompt.includes('active') || prompt.includes('athletic')) {
          reasoning = 'Comfortable athleisure look that transitions seamlessly from workout to casual activities.'
          confidence = 0.85 + Math.random() * 0.1
        } else {
          reasoning = 'A versatile outfit combination that works well for various occasions based on your wardrobe preferences.'
          confidence = 0.7 + Math.random() * 0.25
        }

        mockRecs.push({
          id: `rec-${Date.now()}-${i}`,
          outfit,
          reasoning,
          confidence
        })
      }

      setRecommendations(mockRecs)
    } catch (err) {
      setError('Failed to generate recommendations')
    } finally {
      setIsGenerating(false)
    }
  }

  // Handle quick prompt click
  const handleQuickPromptClick = async (prompt: {id: string; title: string; description: string}) => {
    await generateRecommendations(prompt.title.toLowerCase())
  }

  // Handle chat submission
  const handleChatSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!chatInput.trim() || isGenerating) return

    const input = chatInput
    setChatInput('')
    await generateRecommendations(input)
  }

  // Handle saving an outfit
  const handleSaveOutfit = (outfit: Outfit) => {
    // In a real implementation, this might save to a "saved" collection
    // For now, we'll just show a confirmation
    alert(`Outfit "${outfit.name}" saved to your collection!`)
  }

  // Handle wearing an outfit
  const handleWearOutfit = (outfit: Outfit) => {
    // In a real implementation, this would update the wear count
    alert(`You've worn "${outfit.name}"! Wear count updated.`)
  }

  // Handle trying another outfit (generate new recommendations)
  const handleTryAnother = async () => {
    // Use a random prompt to get different recommendations
    const prompts = ['casual day out', 'office ready', 'date night', 'weekend casual', 'formal event']
    const randomPrompt = prompts[Math.floor(Math.random() * prompts.length)]
    await generateRecommendations(randomPrompt)
  }

  // Handle styling differently (modify current recommendation)
  const handleStyleDifferently = () => {
    // In a real implementation, this might open a customization interface
    alert('Style customization feature would open here in a full implementation')
  }

  if (loading && wrdItems.length === 0 && outfits.length === 0) {
    return (
      <div className="flex h-[calc(100vh-64px)] items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 mx-auto mb-4" />
          <p className="text-sm text-muted-foreground">Loading your stylist...</p>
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
            <span className="hidden md:inline">Back to home</span>
          </button>
          <h1 className="flex-1 text-center font-serif text-2xl tracking-tight">AI Stylist</h1>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                // New stylist session
                setChatInput('')
                setRecommendations([])
                setSelectedRecommendation(null)
              }}
              className="p-2 rounded-hover hover:bg-muted"
            >
              <Circle />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="pt-16 pb-8 px-4 md:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Quick Prompts */}
          <div className="space-y-6">
            <h2 className="font-serif text-xl">Get Started</h2>
            <p className="text-sm text-muted-foreground mb-4">
              Quickly generate outfit ideas for common scenarios
            </p>
            <div className="grid gap-4 md:grid-cols-3">
              {quickPrompts.map(prompt => (
                <div
                  key={prompt.id}
                  onClick={() => handleQuickPromptClick(prompt)}
                  className={`cursor-pointer p-4 bg-card rounded-xl border border-border hover:shadow-lg transition-all`}
                >
                  <div className="flex items-center justify-start mb-3">
                    <prompt.icon className="h-5 w-5 mr-3" />
                    <h3 className="font-serif">{prompt.title}</h3>
                  </div>
                  <p className="text-xs text-muted-foreground">{prompt.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Chat Input */}
          <div className="space-y-6">
            <h2 className="font-serif text-xl">Ask for Style Advice</h2>
            <form onSubmit={handleChatSubmit} className="space-y-4">
              <div className="relative">
                <SearchIcon className="absolute inset-y-0 left-3 flex h-5 w-5 items-center justify-center text-muted-foreground" />
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="e.g., 'What should I wear to a summer wedding?' or 'Show me casual weekend outfits'"
                  disabled={isGenerating}
                  className="w-full pl-10 pr-4 py-3 text-sm rounded-border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                />
                {isGenerating && (
                  <div className="absolute inset-y-0 right-3 flex h-5 w-5 items-center justify-center">
                    <Loader2 className="h-4 w-4" />
                  </div>
                )}
              </div>
              <button
                type="submit"
                disabled={isGenerating || !chatInput.trim()}
                className="w-full flex items-center justify-center px-4 py-3 text-sm font-medium rounded-border bg-primary text-primary-foreground hover:bg-primary/80"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4" />
                    Generating...
                  </>
                ) : (
                  <>
                    <ArrowUpRight className="mr-2 h-4 w-4" />
                    Get Recommendations
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Recommendations */}
          {recommendations.length > 0 && (
            <div className="space-y-6">
              <h2 className="font-serif text-xl">Style Recommendations</h2>
              <p className="text-sm text-muted-foreground mb-4">
                AI-generated outfit suggestions based on your request
              </p>
              <div className="space-y-6">
                {recommendations.map(rec => (
                  <div
                    key={rec.id}
                    className={`
                      p-6 bg-card rounded-xl border border-border
                      ${selectedRecommendation === rec.id ? 'ring-2 ring-primary' : ''}
                      cursor-pointer hover:shadow-lg transition-all
                    `}
                    onClick={() => setSelectedRecommendation(rec.id)}
                  >
                    {/* Outfit Preview */}
                    <div className="h-48 w-full mb-4 flex items-center justify-center bg-muted rounded-xl">
                      <div className="flex items-start gap-3">
                        {rec.outfit.items.map((item, index) => {
                          const wrdItem = wrdItems.find(i => i.id === item.wardrobeItemId)
                          if (!wrdItem) return null

                          return (
                            <div key={item.id} className="flex-col items-center">
                              <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center mb-1">
                                <Shirt size={8} className="text-muted-foreground" />
                              </div>
                              <p className="text-xs text-center">{wrdItem.name}</p>
                            </div>
                          )
                        }).filter(Boolean)}
                      </div>
                    </div>

                    {/* Outfit Info */}
                    <div className="mt-4">
                      <div className="flex items-start justify-between">
                        <h3 className="font-serif text-lg">{rec.outfit.name}</h3>
                        <div className="flex items-start gap-2">
                          {rec.outfit.occasion && (
                            <span className="px-2 py-0.5 text-xs rounded-full bg-primary text-primary-foreground">
                              {rec.outfit.occasion}
                            </span>
                          )}
                          {rec.outfit.style && (
                            <span className="px-2 py-0.5 text-xs rounded-full bg-muted text-muted-foreground">
                              {rec.outfit.style}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="mt-2 flex items-start gap-2">
                        <p className="text-xs font-medium">Worn:</p>
                        <p className="text-xs text-muted-foreground">{rec.outfit.worn} times</p>
                      </div>
                    </div>

                    {/* Reasoning */}
                    {selectedRecommendation === rec.id && (
                      <div className="mt-6 pt-4 border-t border-muted/50">
                        <p className="text-xs font-medium text-muted-foreground mb-2">Why this works</p>
                        <p className="text-sm text-muted-foreground">{rec.reasoning}</p>
                        <div className="mt-3 flex items-start gap-2">
                          <p className="text-xs font-medium">Confidence:</p>
                          <p className="text-xs font-semibold">
                            {(rec.confidence * 100).toFixed(0)}%
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="mt-4 pt-3 border-t border-muted/50">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3">
                          <button
                            onClick={() => handleSaveOutfit(rec.outfit)}
                            className="p-2 rounded-hover hover:bg-muted"
                          >
                            <CheckCircle2 className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleWearOutfit(rec.outfit)}
                            className="p-2 rounded-hover hover:bg-muted"
                          >
                            <ArrowUpRight size={20} />
                          </button>
                        </div>
                        <div className="flex items-end gap-3">
                          <button
                            onClick={handleTryAnother}
                            className="text-xs font-medium text-muted-foreground hover:text-primary"
                          >
                            Try another
                          </button>
                          <button
                            onClick={handleStyleDifferently}
                            className="text-xs font-medium text-muted-foreground hover:text-primary"
                          >
                            Style differently
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Empty State for Recommendations */}
          {recommendations.length === 0 && !isGenerating && (
            <div className="text-center py-12">
              <p className="text-sm text-muted-foreground mb-4">
                No recommendations yet. Try a quick prompt or ask for style advice above.
              </p>
              <div className="flex flex-col items-center">
                <Bot className="h-10 w-10 mb-3 text-muted-foreground" />
                <p className="text-xs text-muted-foreground">
                  Your AI stylist is ready to help you create the perfect outfit
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}