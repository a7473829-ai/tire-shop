'use client'

import { useState, useCallback } from 'react'
import { ChevronDown, X, SlidersHorizontal } from 'lucide-react'
import type { FilterState, Season } from '@/types/tire'
import { formatPrice } from '@/lib/tires'
import clsx from 'clsx'

interface FiltersProps {
  brands: string[]
  widths: number[]
  profiles: number[]
  diameters: number[]
  maxPrice: number
  filters: Partial<FilterState>
  onChange: (filters: Partial<FilterState>) => void
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(true)
  return (
    <div className="border-b border-white/5 pb-5 mb-5">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full mb-4 text-left"
      >
        <span className="text-display font-bold text-xs uppercase tracking-widest text-steel-300">
          {title}
        </span>
        <ChevronDown
          size={14}
          className={`text-steel-500 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && children}
    </div>
  )
}

function CheckboxGroup({
  options,
  selected,
  onChange,
  renderLabel,
}: {
  options: (string | number)[]
  selected: (string | number)[]
  onChange: (val: (string | number)[]) => void
  renderLabel?: (val: string | number) => string
}) {
  const toggle = (val: string | number) => {
    if (selected.includes(val)) {
      onChange(selected.filter((v) => v !== val))
    } else {
      onChange([...selected, val])
    }
  }
  return (
    <div className="space-y-2">
      {options.map((opt) => (
        <label key={opt} className="flex items-center gap-2.5 cursor-pointer group">
          <div
            className={clsx(
              'w-4 h-4 border rounded-sm flex items-center justify-center transition-all',
              selected.includes(opt)
                ? 'bg-ember-500 border-ember-500'
                : 'border-white/15 group-hover:border-ember-500/50'
            )}
          >
            {selected.includes(opt) && (
              <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
                <path d="M1 3L3 5L7 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </div>
          <span className={clsx('text-sm transition-colors', selected.includes(opt) ? 'text-cream' : 'text-steel-400 group-hover:text-steel-300')}>
            {renderLabel ? renderLabel(opt) : String(opt)}
          </span>
        </label>
      ))}
    </div>
  )
}

const SEASONS: { value: Season; label: string; icon: string }[] = [
  { value: 'summer', label: 'Летние', icon: '☀️' },
  { value: 'winter', label: 'Зимние', icon: '❄️' },
  { value: 'all-season', label: 'Всесезонные', icon: '🔄' },
]

export default function CatalogFilters({
  brands, widths, profiles, diameters, maxPrice, filters, onChange,
}: FiltersProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [priceMax, setPriceMax] = useState(filters.priceMax ?? maxPrice)

  const update = useCallback(
    (key: keyof FilterState, value: unknown) => {
      onChange({ ...filters, [key]: value })
    },
    [filters, onChange]
  )

  const activeCount = [
    filters.brands?.length,
    filters.widths?.length,
    filters.profiles?.length,
    filters.diameters?.length,
    filters.seasons?.length,
    filters.priceMax && filters.priceMax < maxPrice ? 1 : 0,
  ].reduce((a, b) => (a ?? 0) + (b ?? 0), 0) ?? 0

  const FilterContent = () => (
    <div>
      {/* Price */}
      <Section title="Цена">
        <div className="space-y-3">
          <input
            type="range"
            min={0}
            max={maxPrice}
            value={priceMax}
            onChange={(e) => {
              const val = Number(e.target.value)
              setPriceMax(val)
              update('priceMax', val)
            }}
            className="w-full"
          />
          <div className="flex justify-between text-xs font-mono text-steel-400">
            <span>0 ₽</span>
            <span className="text-ember-400 font-medium">{formatPrice(priceMax)}</span>
          </div>
        </div>
      </Section>

      {/* Season */}
      <Section title="Сезон">
        <div className="space-y-2">
          {SEASONS.map(({ value, label, icon }) => {
            const selected = filters.seasons?.includes(value) ?? false
            return (
              <button
                key={value}
                onClick={() => {
                  const current = filters.seasons ?? []
                  update(
                    'seasons',
                    selected ? current.filter((s) => s !== value) : [...current, value]
                  )
                }}
                className={clsx(
                  'w-full flex items-center gap-2.5 px-3 py-2 rounded-sm border text-sm transition-all text-left',
                  selected
                    ? 'border-ember-500/40 bg-ember-500/10 text-cream'
                    : 'border-white/8 bg-transparent text-steel-400 hover:border-white/15 hover:text-steel-300'
                )}
              >
                <span>{icon}</span>
                {label}
              </button>
            )
          })}
        </div>
      </Section>

      {/* Brand */}
      <Section title="Бренд">
        <CheckboxGroup
          options={brands}
          selected={filters.brands ?? []}
          onChange={(vals) => update('brands', vals)}
        />
      </Section>

      {/* Width */}
      <Section title="Ширина (мм)">
        <CheckboxGroup
          options={widths}
          selected={filters.widths ?? []}
          onChange={(vals) => update('widths', vals as number[])}
        />
      </Section>

      {/* Profile */}
      <Section title="Профиль (%)">
        <CheckboxGroup
          options={profiles}
          selected={filters.profiles ?? []}
          onChange={(vals) => update('profiles', vals as number[])}
        />
      </Section>

      {/* Diameter */}
      <Section title="Диаметр (дюйм)">
        <CheckboxGroup
          options={diameters}
          selected={filters.diameters ?? []}
          onChange={(vals) => update('diameters', vals as number[])}
          renderLabel={(v) => `R${v}`}
        />
      </Section>

      {activeCount > 0 && (
        <button
          onClick={() => {
            setPriceMax(maxPrice)
            onChange({})
          }}
          className="w-full flex items-center justify-center gap-2 text-xs text-steel-400 hover:text-ember-400 border border-white/8 hover:border-ember-500/30 py-2 rounded-sm transition-all"
        >
          <X size={12} />
          Сбросить фильтры ({activeCount})
        </button>
      )}
    </div>
  )

  return (
    <>
      {/* Mobile trigger */}
      <div className="lg:hidden mb-4">
        <button
          onClick={() => setMobileOpen(true)}
          className="flex items-center gap-2 bg-carbon-800 border border-white/8 text-cream text-sm px-4 py-2.5 rounded-sm"
        >
          <SlidersHorizontal size={14} className="text-ember-400" />
          Фильтры
          {activeCount > 0 && (
            <span className="bg-ember-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
              {activeCount}
            </span>
          )}
        </button>
      </div>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-carbon-900 overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-6">
              <span className="text-display font-bold text-sm uppercase tracking-widest">Фильтры</span>
              <button onClick={() => setMobileOpen(false)}><X size={18} /></button>
            </div>
            <FilterContent />
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="hidden lg:block w-64 shrink-0">
        <div className="sticky top-24">
          <div className="flex items-center gap-2 mb-6">
            <SlidersHorizontal size={14} className="text-ember-500" />
            <span className="text-display font-bold text-sm uppercase tracking-widest text-cream">Фильтры</span>
          </div>
          <FilterContent />
        </div>
      </aside>
    </>
  )
}
