import tiresData from '@/data/tires.json'
import type { Tire, FilterState } from '@/types/tire'
import fs from 'fs'
import path from 'path'

export function getAllTires(): Tire[] {
  return tiresData as Tire[]
}

export function getTireById(id: string): Tire | undefined {
  return (tiresData as Tire[]).find(t => t.id === id)
}

export function filterTires(tires: Tire[], filters: Partial<FilterState>): Tire[] {
  return tires.filter(tire => {
    if (filters.priceMin !== undefined && tire.price < filters.priceMin) return false
    if (filters.priceMax !== undefined && tire.price > filters.priceMax) return false
    if (filters.brands && filters.brands.length > 0 && !filters.brands.includes(tire.brand)) return false
    if (filters.widths && filters.widths.length > 0 && !filters.widths.includes(tire.width)) return false
    if (filters.profiles && filters.profiles.length > 0 && !filters.profiles.includes(tire.profile)) return false
    if (filters.diameters && filters.diameters.length > 0 && !filters.diameters.includes(tire.diameter)) return false
    if (filters.seasons && filters.seasons.length > 0 && !filters.seasons.includes(tire.season)) return false
    return true
  })
}

export function getUniqueBrands(tires: Tire[]): string[] {
  return [...new Set(tires.map(t => t.brand))].sort()
}

export function getUniqueWidths(tires: Tire[]): number[] {
  return [...new Set(tires.map(t => t.width))].sort((a, b) => a - b)
}

export function getUniqueProfiles(tires: Tire[]): number[] {
  return [...new Set(tires.map(t => t.profile))].sort((a, b) => a - b)
}

export function getUniqueDiameters(tires: Tire[]): number[] {
  return [...new Set(tires.map(t => t.diameter))].sort((a, b) => a - b)
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    minimumFractionDigits: 0,
  }).format(price)
}

export function formatTireSize(tire: Tire): string {
  return `${tire.width}/${tire.profile} R${tire.diameter}`
}

export function getSeasonLabel(season: string): string {
  const labels: Record<string, string> = {
    summer: 'Летние',
    winter: 'Зимние',
    'all-season': 'Всесезонные',
  }
  return labels[season] || season
}

export function getSeasonEmoji(season: string): string {
  const emojis: Record<string, string> = {
    summer: '☀️',
    winter: '❄️',
    'all-season': '🔄',
  }
  return emojis[season] || ''
}

// Server-side: write new tire to JSON file
export function saveTireToFile(tire: Tire): void {
  const filePath = path.join(process.cwd(), 'src', 'data', 'tires.json')
  const existing: Tire[] = JSON.parse(fs.readFileSync(filePath, 'utf-8'))
  existing.push(tire)
  fs.writeFileSync(filePath, JSON.stringify(existing, null, 2), 'utf-8')
}
