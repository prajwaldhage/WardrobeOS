// Mock wardrobe data service
// In a real implementation, this would be replaced with actual Supabase calls

export interface WardrobeItem {
  id: string
  name: string
  category: string
  subcategory?: string
  brand?: string
  color?: string
  size?: string
  material?: string
  pattern?: string
  season?: string
  occasion?: string
  style?: string
  fit?: string
  condition?: string
  purchasePrice?: number
  purchaseDate?: string
  notes?: string
  imageUrl?: string
  worn: number
  favorite: boolean
}

// Mock data - realistic fictional wardrobe
export const mockWardrobeItems: WardrobeItem[] = [
  {
    id: '1',
    name: 'Black oversized cotton shirt',
    category: 'Tops',
    brand: 'Arket',
    color: 'Black',
    size: 'M',
    material: 'Cotton',
    season: 'All Season',
    occasion: 'Casual',
    style: 'Minimal',
    fit: 'Oversized',
    worn: 12,
    favorite: true,
    purchasePrice: 35,
    purchaseDate: '2024-03-15'
  },
  {
    id: '2',
    name: 'White Oxford shirt',
    category: 'Tops',
    brand: 'Cos',
    color: 'White',
    size: 'M',
    material: 'Cotton',
    season: 'All Season',
    occasion: 'Office',
    style: 'Smart Casual',
    fit: 'Regular',
    worn: 8,
    favorite: false,
    purchasePrice: 45,
    purchaseDate: '2024-02-20'
  },
  {
    id: '3',
    name: 'Navy polo',
    category: 'Tops',
    brand: 'Uniqlo',
    color: 'Navy',
    size: 'L',
    material: 'Polyester',
    season: 'Summer',
    occasion: 'Casual',
    style: 'Sporty',
    fit: 'Regular',
    worn: 15,
    favorite: true,
    purchasePrice: 25,
    purchaseDate: '2024-05-10'
  },
  {
    id: '4',
    name: 'Grey hoodie',
    category: 'Knitwear',
    brand: 'H&M',
    color: 'Grey',
    size: 'L',
    material: 'Cotton blend',
    season: 'Winter',
    occasion: 'Casual',
    style: 'Streetwear',
    fit: 'Regular',
    worn: 20,
    favorite: false,
    purchasePrice: 40,
    purchaseDate: '2023-11-05'
  },
  {
    id: '5',
    name: 'Beige chinos',
    category: 'Bottoms',
    brand: 'Everlane',
    color: 'Beige',
    size: '32',
    material: 'Cotton',
    season: 'All Season',
    occasion: 'Office',
    style: 'Smart Casual',
    fit: 'Straight',
    worn: 10,
    favorite: false,
    purchasePrice: 65,
    purchaseDate: '2024-01-18'
  },
  {
    id: '6',
    name: 'Dark blue straight-fit jeans',
    category: 'Bottoms',
    brand: 'Levi\'s',
    color: 'Blue',
    size: '32',
    material: 'Denim',
    season: 'All Season',
    occasion: 'Casual',
    style: 'Minimal',
    fit: 'Straight',
    worn: 18,
    favorite: true,
    purchasePrice: 80,
    purchaseDate: '2023-12-03'
  },
  {
    id: '7',
    name: 'Black relaxed trousers',
    category: 'Bottoms',
    brand: '& Other Stories',
    color: 'Black',
    size: 'M',
    material: 'Wool blend',
    season: 'All Season',
    occasion: 'Office',
    style: 'Formal',
    fit: 'Relaxed',
    worn: 6,
    favorite: false,
    purchasePrice: 90,
    purchaseDate: '2024-04-22'
  },
  {
    id: '8',
    name: 'Olive overshirt',
    category: 'Outerwear',
    brand: 'Arket',
    color: 'Olive',
    size: 'M',
    material: 'Cotton',
    season: 'Fall',
    occasion: 'Casual',
    style: 'Smart Casual',
    fit: 'Regular',
    worn: 4,
    favorite: false,
    purchasePrice: 75,
    purchaseDate: '2024-10-12'
  },
  {
    id: '9',
    name: 'White sneakers',
    category: 'Shoes',
    brand: 'Common Projects',
    color: 'White',
    size: '42',
    material: 'Leather',
    season: 'All Season',
    occasion: 'Casual',
    style: 'Minimal',
    worn: 25,
    favorite: true,
    purchasePrice: 180,
    purchaseDate: '2023-08-30'
  },
  {
    id: '10',
    name: 'Black sneakers',
    category: 'Shoes',
    brand: 'Nike',
    color: 'Black',
    size: '42',
    material: 'Synthetic',
    season: 'All Season',
    occasion: 'Sporty',
    style: 'Sporty',
    worn: 30,
    favorite: true,
    purchasePrice: 120,
    purchaseDate: '2024-01-15'
  },
  {
    id: '11',
    name: 'Brown loafers',
    category: 'Shoes',
    brand: 'G.H. Bass',
    color: 'Brown',
    size: '42',
    material: 'Leather',
    season: 'All Season',
    occasion: 'Office',
    style: 'Formal',
    worn: 12,
    favorite: false,
    purchasePrice: 110,
    purchaseDate: '2023-09-08'
  },
  {
    id: '12',
    name: 'Minimal silver watch',
    category: 'Accessories',
    brand: 'Daniel Wellington',
    color: 'Silver',
    size: 'One Size',
    material: 'Metal',
    season: 'All Season',
    occasion: 'Office',
    style: 'Minimal',
    worn: 22,
    favorite: true,
    purchasePrice: 95,
    purchaseDate: '2023-07-19'
  },
  {
    id: '13',
    name: 'Black belt',
    category: 'Accessories',
    brand: 'Levi\'s',
    color: 'Black',
    size: 'M',
    material: 'Leather',
    season: 'All Season',
    occasion: 'Casual',
    style: 'Minimal',
    worn: 15,
    favorite: false,
    purchasePrice: 30,
    purchaseDate: '2024-02-10'
  },
  {
    id: '14',
    name: 'Beige cap',
    category: 'Accessories',
    brand: 'Carhartt',
    color: 'Beige',
    size: 'One Size',
    material: 'Cotton',
    season: 'Summer',
    occasion: 'Casual',
    style: 'Streetwear',
    worn: 8,
    favorite: false,
    purchasePrice: 25,
    purchaseDate: '2024-06-01'
  },
  {
    id: '15',
    name: 'Silk slip dress',
    category: 'Tops',
    brand: '& Other Stories',
    color: 'Burgundy',
    size: 'S',
    material: 'Silk',
    season: 'All Season',
    occasion: 'Date',
    style: 'Feminine',
    fit: 'Slip',
    worn: 3,
    favorite: false,
    purchasePrice: 85,
    purchaseDate: '2024-05-03'
  },
  {
    id: '16',
    name: 'Leather biker jacket',
    category: 'Outerwear',
    brand: 'AllSaints',
    color: 'Black',
    size: 'M',
    material: 'Leather',
    season: 'Fall/Winter',
    occasion: 'Casual',
    style: 'Edgy',
    fit: 'Regular',
    worn: 2,
    favorite: false,
    purchasePrice: 220,
    purchaseDate: '2024-01-05'
  }
]

// Mock outfit data
export interface OutfitItem {
  id: string
  outfitId: string
  wardrobeItemId: string
  role: 'TOP' | 'BOTTOM' | 'SHOES' | 'OUTERWEAR' | 'ACCESSORIES'
}

export interface Outfit {
  id: string
  name: string
  occasion?: string
  style?: string
  season?: string
  notes?: string
  favorite: boolean
  worn: number
  items: OutfitItem[]
}

export const mockOutfits: Outfit[] = [
  {
    id: '1',
    name: 'Casual Friday',
    occasion: 'Casual',
    style: 'Smart Casual',
    season: 'All Season',
    notes: 'Perfect for casual workdays',
    favorite: true,
    worn: 5,
    items: [
      { id: '1', outfitId: '1', wardrobeItemId: '3', role: 'TOP' }, // Navy polo
      { id: '2', outfitId: '1', wardrobeItemId: '5', role: 'BOTTOM' }, // Beige chinos
      { id: '3', outfitId: '1', wardrobeItemId: '9', role: 'SHOES' }, // White sneakers
      { id: '4', outfitId: '1', wardrobeItemId: '12', role: 'ACCESSORIES' } // Silver watch
    ]
  },
  {
    id: '2',
    name: 'Office Ready',
    occasion: 'Office',
    style: 'Formal',
    season: 'All Season',
    notes: 'Classic office attire',
    favorite: true,
    worn: 8,
    items: [
      { id: '5', outfitId: '2', wardrobeItemId: '2', role: 'TOP' }, // White Oxford shirt
      { id: '6', outfitId: '2', wardrobeItemId: '7', role: 'BOTTOM' }, // Black relaxed trousers
      { id: '7', outfitId: '2', wardrobeItemId: '11', role: 'SHOES' }, // Brown loafers
      { id: '8', outfitId: '2', wardrobeItemId: '12', role: 'ACCESSORIES' } // Silver watch
    ]
  },
  {
    id: '3',
    name: 'Weekend Casual',
    occasion: 'Casual',
    style: 'Minimal',
    season: 'All Season',
    notes: 'Relaxed weekend look',
    favorite: false,
    worn: 12,
    items: [
      { id: '9', outfitId: '3', wardrobeItemId: '1', role: 'TOP' }, // Black oversized cotton shirt
      { id: '10', outfitId: '3', wardrobeItemId: '6', role: 'BOTTOM' }, // Dark blue straight-fit jeans
      { id: '11', outfitId: '3', wardrobeItemId: '10', role: 'SHOES' }, // Black sneakers
      { id: '12', outfitId: '3', wardrobeItemId: '13', role: 'ACCESSORIES' } // Black belt
    ]
  },
  {
    id: '4',
    name: 'Date Night',
    occasion: 'Date',
    style: 'Smart Casual',
    season: 'All Season',
    notes: 'Elevated casual for evenings out',
    favorite: false,
    worn: 4,
    items: [
      { id: '13', outfitId: '4', wardrobeItemId: '15', role: 'TOP' }, // Silk slip dress
      { id: '14', outfitId: '4', wardrobeItemId: '6', role: 'BOTTOM' }, // Dark blue straight-fit jeans
      { id: '15', outfitId: '4', wardrobeItemId: '10', role: 'SHOES' }, // Black sneakers
      { id: '16', outfitId: '4', wardrobeItemId: '12', role: 'ACCESSORIES' } // Silver watch
    ]
  }
]

// Service functions
export const wardrobeService = {
  getAllItems: (): WardrobeItem[] => {
    // Simulate API delay
    return new Promise(resolve => {
      setTimeout(() => resolve(mockWardrobeItems), 300)
    }) as unknown as WardrobeItem[]
  },

  getItemById: (id: string): WardrobeItem | undefined => {
    return mockWardrobeItems.find(item => item.id === id)
  },

  addItem: (item: Omit<WardrobeItem, 'id'>): WardrobeItem => {
    const newItem = {
      ...item,
      id: Date.now().toString(),
      worn: 0,
      favorite: false
    }
    mockWardrobeItems.unshift(newItem)
    return newItem
  },

  updateItem: (id: string, updates: Partial<WardrobeItem>): WardrobeItem | null => {
    const index = mockWardrobeItems.findIndex(item => item.id === id)
    if (index === -1) return null

    mockWardrobeItems[index] = { ...mockWardrobeItems[index], ...updates }
    return mockWardrobeItems[index]
  },

  deleteItem: (id: string): boolean => {
    const index = mockWardrobeItems.findIndex(item => item.id === id)
    if (index === -1) return false

    mockWardrobeItems.splice(index, 1)
    return true
  },

  getOutfits: (): Outfit[] => {
    return mockOutfits
  },

  getOutfitById: (id: string): Outfit | undefined => {
    return mockOutfits.find(outfit => outfit.id === id)
  },

  addOutfit: (outfit: Omit<Outfit, 'id'>): Outfit => {
    const newOutfit = {
      ...outfit,
      id: Date.now().toString(),
      worn: 0,
      favorite: false
    }
    mockOutfits.unshift(newOutfit)
    return newOutfit
  }
}

// Filtering helpers
export const filters = {
  categories: ['All items', 'Tops', 'Bottoms', 'Shoes', 'Outerwear', 'Accessories', 'Knitwear'],
  colors: ['Black', 'White', 'Blue', 'Beige', 'Grey', 'Brown', 'Olive', 'Navy', 'Burgundy', 'Silver'],
  brands: [...new Set(mockWardrobeItems.map(item => item.brand).filter(Boolean))],
  seasons: ['All Season', 'Spring', 'Summer', 'Fall', 'Winter'],
  occasions: ['Casual', 'Office', 'Date', 'Sporty', 'Formal', 'Travel', 'Party'],
  styles: ['Minimal', 'Streetwear', 'Smart Casual', 'Formal', 'Sporty', 'Traditional', 'Edgy', 'Feminine'],
  fits: ['Oversized', 'Regular', 'Relaxed', 'Straight', 'Slim', 'Loose'],
  conditions: ['New', 'Like New', 'Good', 'Fair', 'Worn'],
  usage: ['Frequently worn', 'Recently worn', 'Rarely worn', 'Never worn']
}

export default wardrobeService