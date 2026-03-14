import type { Metadata } from 'next'
import { Phone, Mail, MapPin, Clock, Instagram, Youtube } from 'lucide-react'
import ContactForm from './ContactForm'

export const metadata: Metadata = {
  title: 'Контакты',
  description: 'Свяжитесь с нами. TORQ Tyres — телефон, email, адрес. Бесплатная консультация по подбору шин.',
}

export default function ContactsPage() {
  return (
    <div className="min-h-screen bg-carbon-950 pt-24">
      {/* Header */}
      <section className="relative bg-carbon-900 border-b border-white/5 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-ember-500" />
            <span className="text-display font-bold text-xs uppercase tracking-[0.25em] text-ember-400">Контакты</span>
          </div>
          <h1 className="text-display font-black text-6xl sm:text-7xl text-cream uppercase leading-none">
            Свяжитесь<br /><span className="text-ember-500">с нами</span>
          </h1>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact info */}
          <div>
            <h2 className="text-display font-black text-2xl text-cream uppercase mb-8">Реквизиты</h2>

            <div className="space-y-6 mb-12">
              {[
                {
                  icon: <Phone size={18} className="text-ember-400" />,
                  label: 'Телефон',
                  value: '8 800 123-45-67',
                  sub: 'Бесплатно по России',
                  href: 'tel:+78001234567',
                },
                {
                  icon: <Mail size={18} className="text-ember-400" />,
                  label: 'Email',
                  value: 'info@torq-tyres.ru',
                  sub: 'Ответ в течение 2 часов',
                  href: 'mailto:info@torq-tyres.ru',
                },
                {
                  icon: <MapPin size={18} className="text-ember-400" />,
                  label: 'Адрес',
                  value: 'Москва, ул. Автомобильная, 1',
                  sub: 'Склад и самовывоз',
                },
                {
                  icon: <Clock size={18} className="text-ember-400" />,
                  label: 'Режим работы',
                  value: 'Ежедневно 09:00 – 21:00',
                  sub: 'Без выходных',
                },
              ].map((item) => (
                <div key={item.label} className="flex gap-4">
                  <div className="w-10 h-10 bg-ember-500/10 border border-ember-500/20 rounded-sm flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-steel-500 text-xs mb-1">{item.label}</div>
                    {item.href ? (
                      <a href={item.href} className="text-cream text-base hover:text-ember-400 transition-colors">
                        {item.value}
                      </a>
                    ) : (
                      <div className="text-cream text-base">{item.value}</div>
                    )}
                    <div className="text-steel-500 text-xs mt-0.5">{item.sub}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Social */}
            <div>
              <div className="text-display font-bold text-xs uppercase tracking-widest text-steel-500 mb-4">Мы в соцсетях</div>
              <div className="flex gap-3">
                {[
                  { icon: <Instagram size={16} />, label: 'Instagram' },
                  { icon: <Youtube size={16} />, label: 'YouTube' },
                ].map((s) => (
                  <a
                    key={s.label}
                    href="#"
                    className="flex items-center gap-2 bg-carbon-800 border border-white/8 hover:border-ember-500/30 text-steel-400 hover:text-ember-400 text-sm px-4 py-2 rounded-sm transition-all"
                  >
                    {s.icon}
                    {s.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Legal */}
            <div className="mt-12 pt-8 border-t border-white/5 space-y-1">
              {[
                'ООО «ТОРК»',
                'ИНН 7701234567',
                'ОГРН 1167700000000',
                'р/с 40702810000000000000 в АО «Банк»',
              ].map((line) => (
                <div key={line} className="text-steel-600 text-xs font-mono">{line}</div>
              ))}
            </div>
          </div>

          {/* Contact form */}
          <div>
            <h2 className="text-display font-black text-2xl text-cream uppercase mb-8">Написать нам</h2>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  )
}
