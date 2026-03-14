import { Suspense } from 'react'
import { getAllTires } from '@/lib/tires'
import CatalogClient from './CatalogClient'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Каталог шин — летние, зимние, всесезонные',
  description: 'Большой выбор автомобильных шин: Michelin, Continental, Pirelli, Bridgestone, Goodyear, Hankook. Фильтры по размеру, бренду, сезону и цене.',
}

export default function CatalogPage() {
  const tires = getAllTires()

  return (
    <div className="min-h-screen bg-carbon-950 pt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-px w-8 bg-ember-500" />
            <span className="text-display font-bold text-xs uppercase tracking-[0.25em] text-ember-400">
              Каталог
            </span>
          </div>
          <h1 className="text-display font-black text-5xl sm:text-6xl text-cream uppercase">
            Все шины
          </h1>
        </div>

        <Suspense fallback={<div className="text-steel-400">Загрузка...</div>}>
          <CatalogClient tires={tires} />
        </Suspense>
      </div>
    </div>
  )
}
