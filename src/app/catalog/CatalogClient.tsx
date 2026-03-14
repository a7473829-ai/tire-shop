'use client'

import { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import CatalogFilters from '@/components/catalog/CatalogFilters'
import TireCard from '@/components/catalog/TireCard'
import { filterTires, getUniqueBrands, getUniqueDiameters, getUniqueProfiles, getUniqueWidths } from '@/lib/tires'
import type { Tire, FilterState, Season } from '@/types/tire'
import { SortAsc, Grid3X3, List } from 'lucide-react'

interface CatalogClientProps {
  tires: Tire[]
}

type SortKey = 'price-asc' | 'price-desc' | 'rating' | 'name'

export default function CatalogClient({ tires }: CatalogClientProps) {
  const searchParams = useSearchParams()
  const [filters, setFilters] = useState<Partial<FilterState>>(() => {
    const season = searchParams.get('season') as Season | null
    const brand = searchParams.get('brand')
    const width = searchParams.get('width')
    const profile = searchParams.get('profile')
    const diameter = searchParams.get('diameter')
    return {
      ...(season ? { seasons: [season] } : {}),
      ...(brand ? { brands: [brand] } : {}),
      ...(width ? { widths: [Number(width)] } : {}),
      ...(profile ? { profiles: [Number(profile)] } : {}),
      ...(diameter ? { diameters: [Number(diameter)] } : {}),
    }
  })
  const [sort, setSort] = useState<SortKey>('rating')

  const brands = useMemo(() => getUniqueBrands(tires), [tires])
  const widths = useMemo(() => getUniqueWidths(tires), [tires])
  const profiles = useMemo(() => getUniqueProfiles(tires), [tires])
  const diameters = useMemo(() => getUniqueDiameters(tires), [tires])
  const maxPrice = useMemo(() => Math.max(...tires.map((t) => t.price)), [tires])

  const filtered = useMemo(() => {
    const result = filterTires(tires, filters)
    return result.sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price
      if (sort === 'price-desc') return b.price - a.price
      if (sort === 'rating') return b.rating - a.rating
      if (sort === 'name') return a.name.localeCompare(b.name)
      return 0
    })
  }, [tires, filters, sort])

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      <CatalogFilters
        brands={brands}
        widths={widths}
        profiles={profiles}
        diameters={diameters}
        maxPrice={maxPrice}
        filters={filters}
        onChange={setFilters}
      />

      <div className="flex-1 min-w-0">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div className="text-steel-400 text-sm">
            Найдено: <span className="text-cream font-medium">{filtered.length}</span> шин
          </div>
          <div className="flex items-center gap-2">
            <SortAsc size={14} className="text-steel-500" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="bg-carbon-800 border border-white/10 text-cream text-sm px-3 py-1.5 rounded-sm focus:border-ember-500 focus:outline-none"
            >
              <option value="rating">По рейтингу</option>
              <option value="price-asc">Цена: по возрастанию</option>
              <option value="price-desc">Цена: по убыванию</option>
              <option value="name">По названию</option>
            </select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-24 text-steel-500">
            <div className="text-5xl mb-4">🔍</div>
            <div className="text-display font-bold text-xl text-cream mb-2">Ничего не найдено</div>
            <div className="text-sm">Попробуйте изменить или сбросить фильтры</div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {filtered.map((tire) => (
              <TireCard key={tire.id} tire={tire} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
