'use client'

import { useState } from 'react'
import { X, ShoppingCart, Check, Phone } from 'lucide-react'
import type { Tire } from '@/types/tire'
import { formatPrice, formatTireSize } from '@/lib/tires'

interface OrderModalProps {
  tire: Tire
}

export default function OrderModal({ tire }: OrderModalProps) {
  const [open, setOpen] = useState(false)
  const [qty, setQty] = useState(4)
  const [step, setStep] = useState<'form' | 'success'>('form')
  const [form, setForm] = useState({ name: '', phone: '', comment: '' })
  const [loading, setLoading] = useState(false)

  const total = tire.price * qty

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1000))
    setLoading(false)
    setStep('success')
  }

  const close = () => {
    setOpen(false)
    setTimeout(() => setStep('form'), 300)
  }

  return (
    <>
      <div className="flex gap-3">
        <button
          onClick={() => setOpen(true)}
          disabled={!tire.inStock}
          className="flex-1 flex items-center justify-center gap-2 bg-ember-500 hover:bg-ember-400 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold uppercase tracking-wider text-sm py-4 rounded-sm transition-colors"
        >
          <ShoppingCart size={16} />
          {tire.inStock ? 'Оформить заказ' : 'Под заказ'}
        </button>
        <a
          href="tel:+78001234567"
          className="flex items-center justify-center gap-2 border border-white/15 hover:border-ember-500/40 text-cream text-sm px-5 py-4 rounded-sm transition-colors"
        >
          <Phone size={15} />
        </a>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={close} />
          <div className="relative bg-carbon-800 border border-white/8 rounded-sm w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between p-5 border-b border-white/5">
              <span className="text-display font-bold text-base uppercase tracking-widest text-cream">
                Оформление заказа
              </span>
              <button onClick={close} className="text-steel-500 hover:text-cream transition-colors">
                <X size={18} />
              </button>
            </div>

            {step === 'form' ? (
              <form onSubmit={handleSubmit} className="p-5 space-y-4">
                {/* Product summary */}
                <div className="bg-carbon-700 rounded-sm p-4 flex items-center gap-4">
                  <div className="text-3xl">🏎️</div>
                  <div>
                    <div className="text-cream font-medium text-sm">{tire.brand} {tire.name}</div>
                    <div className="text-steel-500 text-xs font-mono">{formatTireSize(tire)}</div>
                  </div>
                </div>

                {/* Qty */}
                <div>
                  <label className="text-xs text-steel-500 block mb-2">Количество шин</label>
                  <div className="flex gap-2">
                    {[1, 2, 4].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setQty(n)}
                        className={`flex-1 py-2 text-sm font-mono rounded-sm border transition-all ${
                          qty === n
                            ? 'bg-ember-500 border-ember-500 text-white'
                            : 'bg-carbon-700 border-white/10 text-steel-300 hover:border-ember-500/30'
                        }`}
                      >
                        {n} шт.
                      </button>
                    ))}
                  </div>
                  <div className="text-right text-xs text-steel-500 mt-1.5">
                    Итого: <span className="text-cream font-mono">{formatPrice(total)}</span>
                  </div>
                </div>

                {/* Fields */}
                <div>
                  <label className="text-xs text-steel-500 block mb-1.5">Ваше имя *</label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Иван Иванов"
                    className="w-full bg-carbon-700 border border-white/10 focus:border-ember-500 text-cream text-sm px-3 py-2.5 rounded-sm outline-none transition-colors placeholder:text-steel-600"
                  />
                </div>
                <div>
                  <label className="text-xs text-steel-500 block mb-1.5">Телефон *</label>
                  <input
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+7 (999) 000-00-00"
                    className="w-full bg-carbon-700 border border-white/10 focus:border-ember-500 text-cream text-sm px-3 py-2.5 rounded-sm outline-none transition-colors placeholder:text-steel-600"
                  />
                </div>
                <div>
                  <label className="text-xs text-steel-500 block mb-1.5">Комментарий</label>
                  <textarea
                    rows={2}
                    value={form.comment}
                    onChange={(e) => setForm({ ...form, comment: e.target.value })}
                    placeholder="Пожелания к заказу..."
                    className="w-full bg-carbon-700 border border-white/10 focus:border-ember-500 text-cream text-sm px-3 py-2.5 rounded-sm outline-none transition-colors placeholder:text-steel-600 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-ember-500 hover:bg-ember-400 disabled:opacity-60 text-white font-bold uppercase tracking-wider text-sm py-3.5 rounded-sm transition-colors"
                >
                  {loading ? 'Отправка...' : 'Подтвердить заказ'}
                </button>
                <p className="text-steel-500 text-xs text-center">
                  Менеджер свяжется с вами в течение 15 минут
                </p>
              </form>
            ) : (
              <div className="p-8 text-center">
                <div className="w-14 h-14 bg-green-500/10 border border-green-500/20 rounded-full flex items-center justify-center mx-auto mb-5">
                  <Check size={24} className="text-green-400" />
                </div>
                <h3 className="text-display font-black text-2xl text-cream uppercase mb-2">Заказ принят!</h3>
                <p className="text-steel-400 text-sm mb-6">
                  Мы получили ваш заказ и свяжемся с вами в ближайшее время.
                </p>
                <button
                  onClick={close}
                  className="w-full bg-ember-500 hover:bg-ember-400 text-white font-bold uppercase tracking-wider text-sm py-3 rounded-sm transition-colors"
                >
                  Закрыть
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}
