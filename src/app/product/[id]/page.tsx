import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getAllTires, getTireById, formatPrice, formatTireSize, getSeasonLabel } from '@/lib/tires'
import TireVisual from '@/components/catalog/TireVisual'
import TireCard from '@/components/catalog/TireCard'
import { Star, Check, X, ChevronRight, Package, Shield, Truck } from 'lucide-react'
import type { Metadata } from 'next'
import OrderModal from './OrderModal'

interface Props {
  params: { id: string }
}

export async function generateStaticParams() {
  const tires = getAllTires()
  return tires.map((t) => ({ id: t.id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const tire = getTireById(params.id)
  if (!tire) return {}
  return {
    title: `${tire.brand} ${tire.name} ${formatTireSize(tire)}`,
    description: tire.description,
  }
}

const seasonBadge: Record<string, string> = {
  summer: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  winter: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  'all-season': 'bg-green-500/10 text-green-400 border-green-500/20',
}

export default function ProductPage({ params }: Props) {
  const tire = getTireById(params.id)
  if (!tire) notFound()

  const allTires = getAllTires()
  const related = allTires
    .filter((t) => t.id !== tire.id && t.brand === tire.brand)
    .slice(0, 3)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${tire.brand} ${tire.name}`,
    description: tire.description,
    brand: { '@type': 'Brand', name: tire.brand },
    offers: {
      '@type': 'Offer',
      price: tire.price,
      priceCurrency: 'RUB',
      availability: tire.inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: tire.rating,
      reviewCount: tire.reviewCount,
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="min-h-screen bg-carbon-950 pt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-24">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-steel-500 mb-8 mt-4">
            <Link href="/" className="hover:text-cream transition-colors">Главная</Link>
            <ChevronRight size={12} />
            <Link href="/catalog" className="hover:text-cream transition-colors">Каталог</Link>
            <ChevronRight size={12} />
            <span className="text-steel-300">{tire.brand} {tire.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Left: visual */}
            <div className="relative">
              <div className="sticky top-28">
                <div className="bg-carbon-800 border border-white/5 rounded-sm aspect-square flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-radial-ember opacity-60" />
                  <div className="absolute inset-0 bg-grid opacity-30" />
                  {tire.isNew && (
                    <div className="absolute top-4 left-4 bg-ember-500 text-white text-display font-bold text-xs uppercase tracking-widest px-3 py-1 rounded-sm">
                      Новинка
                    </div>
                  )}
                  <TireVisual season={tire.season} size={280} />
                </div>

                {/* Specs grid */}
                <div className="grid grid-cols-3 gap-px bg-white/5 mt-4 rounded-sm overflow-hidden">
                  {[
                    { label: 'Размер', value: formatTireSize(tire) },
                    { label: 'Индекс скорости', value: tire.speedIndex },
                    { label: 'Индекс нагрузки', value: String(tire.loadIndex) },
                  ].map((spec) => (
                    <div key={spec.label} className="bg-carbon-800 p-4 text-center">
                      <div className="font-mono text-base text-cream font-medium">{spec.value}</div>
                      <div className="text-steel-500 text-xs mt-1">{spec.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: details */}
            <div>
              {/* Brand + season */}
              <div className="flex items-center gap-3 mb-3">
                <span className="text-display font-black text-sm uppercase tracking-widest text-ember-400">
                  {tire.brand}
                </span>
                <span className={`text-xs font-mono border px-2 py-0.5 rounded-sm ${seasonBadge[tire.season]}`}>
                  {getSeasonLabel(tire.season)}
                </span>
                {tire.isBestseller && (
                  <span className="text-xs bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded-sm font-mono">
                    Хит продаж
                  </span>
                )}
              </div>

              <h1 className="text-display font-black text-4xl sm:text-5xl text-cream uppercase leading-none mb-4">
                {tire.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-6 pb-6 border-b border-white/5">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className={i < Math.floor(tire.rating) ? 'fill-amber-400 text-amber-400' : 'text-white/10'}
                    />
                  ))}
                </div>
                <span className="font-mono text-sm text-steel-300">{tire.rating}</span>
                <span className="text-steel-500 text-sm">{tire.reviewCount} отзывов</span>
              </div>

              {/* Price + stock */}
              <div className="flex items-end justify-between mb-6">
                <div>
                  <div className="text-display font-black text-5xl text-cream">{formatPrice(tire.price)}</div>
                  <div className="text-steel-500 text-sm mt-1">за шину · {formatPrice(tire.price * 4)} за комплект</div>
                </div>
                <div>
                  {tire.inStock ? (
                    <div className="flex flex-col items-end gap-1">
                      <span className="flex items-center gap-1.5 text-green-400 text-sm font-medium">
                        <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                        В наличии
                      </span>
                      <span className="text-steel-500 text-xs">{tire.stockCount} шт.</span>
                    </div>
                  ) : (
                    <span className="text-steel-400 text-sm flex items-center gap-1.5">
                      <X size={14} /> Под заказ
                    </span>
                  )}
                </div>
              </div>

              {/* Features */}
              <div className="mb-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {tire.features.map((feat) => (
                    <div key={feat} className="flex items-center gap-2.5 text-sm text-steel-300">
                      <Check size={14} className="text-ember-400 shrink-0" />
                      {feat}
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <OrderModal tire={tire} />

              {/* Guarantees */}
              <div className="grid grid-cols-3 gap-3 mt-6">
                {[
                  { icon: <Shield size={16} />, text: 'Оригинал' },
                  { icon: <Truck size={16} />, text: '1–3 дня' },
                  { icon: <Package size={16} />, text: 'Гарантия 2 года' },
                ].map((item) => (
                  <div key={item.text} className="flex flex-col items-center gap-1.5 bg-carbon-800 border border-white/5 rounded-sm p-3 text-center">
                    <span className="text-ember-400">{item.icon}</span>
                    <span className="text-xs text-steel-400">{item.text}</span>
                  </div>
                ))}
              </div>

              {/* Description */}
              <div className="mt-8 pt-8 border-t border-white/5">
                <h2 className="text-display font-bold text-lg text-cream uppercase tracking-wider mb-3">Описание</h2>
                <p className="text-steel-300 leading-relaxed text-sm">{tire.description}</p>
              </div>
            </div>
          </div>

          {/* Related */}
          {related.length > 0 && (
            <div className="mt-24">
              <div className="flex items-center gap-4 mb-8">
                <h2 className="text-display font-black text-3xl text-cream uppercase">Другие шины {tire.brand}</h2>
                <div className="flex-1 h-px bg-white/5" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {related.map((t) => (
                  <TireCard key={t.id} tire={t} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
