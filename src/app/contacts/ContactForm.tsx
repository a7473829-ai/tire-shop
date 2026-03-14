'use client'

import { useState } from 'react'
import { Check, Send } from 'lucide-react'

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise((r) => setTimeout(r, 900))
    setLoading(false)
    setSent(true)
  }

  if (sent) {
    return (
      <div className="bg-carbon-800 border border-white/5 rounded-sm p-12 text-center">
        <div className="w-16 h-16 bg-green-500/10 border border-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <Check size={28} className="text-green-400" />
        </div>
        <h3 className="text-display font-black text-2xl text-cream uppercase mb-3">Сообщение отправлено!</h3>
        <p className="text-steel-400 text-sm">Мы свяжемся с вами в ближайшее время.</p>
        <button
          onClick={() => { setSent(false); setForm({ name: '', phone: '', email: '', message: '' }) }}
          className="mt-6 text-ember-400 text-sm hover:text-ember-300 transition-colors"
        >
          Отправить ещё одно сообщение
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="bg-carbon-800 border border-white/5 rounded-sm p-6 sm:p-8 space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="text-xs text-steel-500 block mb-1.5">Имя *</label>
          <input
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Иван Иванов"
            className="w-full bg-carbon-700 border border-white/10 focus:border-ember-500 text-cream text-sm px-3 py-2.5 rounded-sm outline-none transition-colors placeholder:text-steel-600"
          />
        </div>
        <div>
          <label className="text-xs text-steel-500 block mb-1.5">Телефон</label>
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+7 (999) 000-00-00"
            className="w-full bg-carbon-700 border border-white/10 focus:border-ember-500 text-cream text-sm px-3 py-2.5 rounded-sm outline-none transition-colors placeholder:text-steel-600"
          />
        </div>
      </div>
      <div>
        <label className="text-xs text-steel-500 block mb-1.5">Email *</label>
        <input
          required
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="ivan@email.ru"
          className="w-full bg-carbon-700 border border-white/10 focus:border-ember-500 text-cream text-sm px-3 py-2.5 rounded-sm outline-none transition-colors placeholder:text-steel-600"
        />
      </div>
      <div>
        <label className="text-xs text-steel-500 block mb-1.5">Сообщение *</label>
        <textarea
          required
          rows={5}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Расскажите о вашем вопросе или подберите шины вместе с нашим экспертом..."
          className="w-full bg-carbon-700 border border-white/10 focus:border-ember-500 text-cream text-sm px-3 py-2.5 rounded-sm outline-none transition-colors placeholder:text-steel-600 resize-none"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 bg-ember-500 hover:bg-ember-400 disabled:opacity-60 text-white font-bold uppercase tracking-wider text-sm py-3.5 rounded-sm transition-colors"
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <span className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
            Отправка...
          </span>
        ) : (
          <>
            <Send size={15} />
            Отправить сообщение
          </>
        )}
      </button>
      <p className="text-steel-600 text-xs text-center">
        Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности
      </p>
    </form>
  )
}
