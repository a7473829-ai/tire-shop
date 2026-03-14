'use client'

import { useState } from 'react'
import { Check, Plus, AlertCircle } from 'lucide-react'
import type { Season } from '@/types/tire'

const SEASON_OPTIONS: { value: Season; label: string }[] = [
  { value: 'summer', label: 'Летние ☀️' },
  { value: 'winter', label: 'Зимние ❄️' },
  { value: 'all-season', label: 'Всесезонные 🔄' },
]

interface FormState {
  name: string
  brand: string
  price: string
  width: string
  profile: string
  diameter: string
  season: Season
  description: string
}

const INITIAL: FormState = {
  name: '',
  brand: '',
  price: '',
  width: '',
  profile: '',
  diameter: '',
  season: 'summer',
  description: '',
}

export default function AddProductPage() {
  const [form, setForm] = useState<FormState>(INITIAL)
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const set = (key: keyof FormState, val: string) =>
    setForm((prev) => ({ ...prev, [key]: val }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    setErrorMsg('')
    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          price: Number(form.price),
          width: Number(form.width),
          profile: Number(form.profile),
          diameter: Number(form.diameter),
        }),
      })
      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error ?? 'Server error')
      }
      setStatus('success')
      setForm(INITIAL)
      setTimeout(() => setStatus('idle'), 4000)
    } catch (err: unknown) {
      setStatus('error')
      setErrorMsg(err instanceof Error ? err.message : 'Ошибка')
    }
  }

  const inputClass =
    'w-full bg-carbon-700 border border-white/10 focus:border-ember-500 text-cream text-sm px-3 py-2.5 rounded-sm outline-none transition-colors placeholder:text-steel-600'

  return (
    <div className="min-h-screen bg-carbon-950 pt-24">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px w-8 bg-ember-500" />
          <span className="text-display font-bold text-xs uppercase tracking-[0.25em] text-ember-400">Admin</span>
        </div>
        <h1 className="text-display font-black text-4xl text-cream uppercase mb-10">
          Добавить товар
        </h1>

        {status === 'success' && (
          <div className="mb-6 flex items-center gap-3 bg-green-500/10 border border-green-500/20 rounded-sm p-4 text-green-400 text-sm">
            <Check size={16} />
            Товар успешно добавлен в каталог!
          </div>
        )}
        {status === 'error' && (
          <div className="mb-6 flex items-center gap-3 bg-red-500/10 border border-red-500/20 rounded-sm p-4 text-red-400 text-sm">
            <AlertCircle size={16} />
            Ошибка: {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-carbon-800 border border-white/5 rounded-sm p-6 sm:p-8 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="text-xs text-steel-500 block mb-1.5">Название *</label>
              <input required value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="Pilot Sport 5" className={inputClass} />
            </div>
            <div>
              <label className="text-xs text-steel-500 block mb-1.5">Бренд *</label>
              <input required value={form.brand} onChange={(e) => set('brand', e.target.value)} placeholder="Michelin" className={inputClass} />
            </div>
          </div>

          <div>
            <label className="text-xs text-steel-500 block mb-1.5">Цена (₽) *</label>
            <input required type="number" min="1" value={form.price} onChange={(e) => set('price', e.target.value)} placeholder="9900" className={inputClass} />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="text-xs text-steel-500 block mb-1.5">Ширина (мм) *</label>
              <input required type="number" value={form.width} onChange={(e) => set('width', e.target.value)} placeholder="205" className={inputClass} />
            </div>
            <div>
              <label className="text-xs text-steel-500 block mb-1.5">Профиль (%) *</label>
              <input required type="number" value={form.profile} onChange={(e) => set('profile', e.target.value)} placeholder="55" className={inputClass} />
            </div>
            <div>
              <label className="text-xs text-steel-500 block mb-1.5">Диаметр (R) *</label>
              <input required type="number" value={form.diameter} onChange={(e) => set('diameter', e.target.value)} placeholder="16" className={inputClass} />
            </div>
          </div>

          <div>
            <label className="text-xs text-steel-500 block mb-1.5">Сезон *</label>
            <div className="grid grid-cols-3 gap-2">
              {SEASON_OPTIONS.map((s) => (
                <button
                  key={s.value}
                  type="button"
                  onClick={() => set('season', s.value)}
                  className={`py-2.5 text-sm rounded-sm border transition-all ${
                    form.season === s.value
                      ? 'bg-ember-500 border-ember-500 text-white font-medium'
                      : 'bg-carbon-700 border-white/10 text-steel-300 hover:border-ember-500/30'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs text-steel-500 block mb-1.5">Описание</label>
            <textarea
              rows={4}
              value={form.description}
              onChange={(e) => set('description', e.target.value)}
              placeholder="Описание товара, технологии, преимущества..."
              className={`${inputClass} resize-none`}
            />
          </div>

          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full flex items-center justify-center gap-2 bg-ember-500 hover:bg-ember-400 disabled:opacity-60 text-white font-bold uppercase tracking-wider text-sm py-3.5 rounded-sm transition-colors"
          >
            {status === 'loading' ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                Сохранение...
              </span>
            ) : (
              <>
                <Plus size={16} /> Добавить товар
              </>
            )}
          </button>

          <p className="text-steel-600 text-xs text-center">
            Данные сохраняются в файл <code className="font-mono">src/data/tires.json</code>
          </p>
        </form>
      </div>
    </div>
  )
}
