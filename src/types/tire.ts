export type Season = 'summer' | 'winter' | 'all-season'

export interface Tire {
  id: string
  name: string
  brand: string
  price: number
  width: number       // e.g. 205
  profile: number     // e.g. 55
  diameter: number    // e.g. 16
  season: Season
  description: string
  inStock: boolean
  stockCount: number
  rating: number
  reviewCount: number
  image: string
  features: string[]
  speedIndex: string
  loadIndex: number
  isNew?: boolean
  isBestseller?: boolean
}

export interface FilterState {
  priceMin: number
  priceMax: number
  brands: string[]
  widths: number[]
  profiles: number[]
  diameters: number[]
  seasons: Season[]
}
