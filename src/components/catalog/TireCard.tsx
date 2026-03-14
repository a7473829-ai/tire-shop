import Link from 'next/link'
import { Star, Package } from 'lucide-react'
import type { Tire } from '@/types/tire'
import { formatPrice, formatTireSize, getSeasonLabel } from '@/lib/tires'
import TireVisual from './TireVisual'

interface TireCardProps {
  tire: Tire
}

const seasonColors: Record<string, string> = {
  summer: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  winter: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  'all-season': 'bg-green-500/10 text-green-400 border-green-500/20',
}

export default function TireCard({ tire }: TireCardProps) {
  return (
    <Link href={`/product/${tire.id}`} className="block">
      <article className="tire-card bg-carbon-800 border border-white/5 rounded-sm overflow-hidden cursor-pointer">
        {/* Image area */}
        <div className="relative bg-carbon-700 h-52 flex items-center justify-center p-6 overflow-hidden">
          {/* Decorative background */}
          <div className="absolute inset-0 bg-radial-ember opacity-50" />
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-ember-500/30 to-transparent" />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {tire.isNew && (
              <span className="text-display font-bold text-[10px] uppercase tracking-widest bg-ember-500 text-white px-2 py-0.5 rounded-sm">
                Новинка
              </span>
            )}
            {tire.isBestseller && (
              <span className="text-display font-bold text-[10px] uppercase tracking-widest bg-amber-500/20 text-amber-400 border border-amber-500/30 px-2 py-0.5 rounded-sm">
                Хит продаж
              </span>
            )}
          </div>

          {/* Stock badge */}
          <div className="absolute top-3 right-3">
            {tire.inStock ? (
              <span className="flex items-center gap-1 text-[10px] font-mono text-green-400 bg-green-500/10 border border-green-500/20 px-2 py-0.5 rounded-sm">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                В наличии
              </span>
            ) : (
              <span className="flex items-center gap-1 text-[10px] font-mono text-steel-400 bg-white/5 border border-white/10 px-2 py-0.5 rounded-sm">
                Под заказ
              </span>
            )}
          </div>

          <TireVisual season={tire.season} size={96} />
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Brand + season */}
          <div className="flex items-center justify-between mb-2">
            <span className="text-display font-bold text-xs uppercase tracking-widest text-ember-400">
              {tire.brand}
            </span>
            <span className={`text-[10px] font-mono border px-1.5 py-0.5 rounded-sm ${seasonColors[tire.season]}`}>
              {getSeasonLabel(tire.season)}
            </span>
          </div>

          {/* Name */}
          <h3 className="text-display font-bold text-lg text-cream leading-tight mb-2">
            {tire.name}
          </h3>

          {/* Size */}
          <div className="flex items-center gap-2 mb-3">
            <span className="font-mono text-sm text-steel-300 bg-carbon-700 px-2 py-0.5 rounded-sm">
              {formatTireSize(tire)}
            </span>
            <span className="text-xs text-steel-500">
              {tire.speedIndex}{tire.loadIndex}
            </span>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={11}
                  className={i < Math.floor(tire.rating) ? 'text-amber-400 fill-amber-400' : 'text-white/10'}
                />
              ))}
            </div>
            <span className="text-xs text-steel-500 font-mono">
              {tire.rating} ({tire.reviewCount})
            </span>
          </div>

          {/* Price + action */}
          <div className="flex items-center justify-between">
            <div>
              <div className="text-display font-black text-xl text-cream">
                {formatPrice(tire.price)}
              </div>
              <div className="text-xs text-steel-500">за шину</div>
            </div>
            <button className="bg-ember-500 hover:bg-ember-400 text-white text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-sm transition-colors">
              Купить
            </button>
          </div>
        </div>
      </article>
    </Link>
  )
}
