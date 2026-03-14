import Link from 'next/link'
import { Phone, Mail, MapPin, Instagram, Youtube } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-carbon-900 border-t border-white/5 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 bg-ember-500 rounded-sm flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <circle cx="9" cy="9" r="7.5" stroke="white" strokeWidth="1.5"/>
                  <circle cx="9" cy="9" r="3" fill="white"/>
                  <path d="M9 1.5V4M9 14V16.5M1.5 9H4M14 9H16.5" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </div>
              <span className="text-display font-black text-xl tracking-widest uppercase text-cream">
                TORQ<span className="text-ember-500">.</span>
              </span>
            </div>
            <p className="text-steel-400 text-sm leading-relaxed mb-6">
              Премиальный магазин автомобильных шин. Только оригинальная продукция от ведущих мировых производителей.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 border border-white/10 rounded-sm flex items-center justify-center text-steel-400 hover:border-ember-500 hover:text-ember-400 transition-colors">
                <Instagram size={15} />
              </a>
              <a href="#" className="w-9 h-9 border border-white/10 rounded-sm flex items-center justify-center text-steel-400 hover:border-ember-500 hover:text-ember-400 transition-colors">
                <Youtube size={15} />
              </a>
            </div>
          </div>

          {/* Catalog */}
          <div>
            <h4 className="text-display font-bold text-sm uppercase tracking-widest text-cream mb-5">Каталог</h4>
            <ul className="space-y-3">
              {[
                { label: 'Летние шины', href: '/catalog?season=summer' },
                { label: 'Зимние шины', href: '/catalog?season=winter' },
                { label: 'Всесезонные', href: '/catalog?season=all-season' },
                { label: 'Michelin', href: '/catalog?brand=Michelin' },
                { label: 'Continental', href: '/catalog?brand=Continental' },
                { label: 'Pirelli', href: '/catalog?brand=Pirelli' },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-steel-400 text-sm hover:text-cream hover-underline transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="text-display font-bold text-sm uppercase tracking-widest text-cream mb-5">Информация</h4>
            <ul className="space-y-3">
              {[
                { label: 'О компании', href: '/about' },
                { label: 'Доставка и оплата', href: '/delivery' },
                { label: 'Гарантия и возврат', href: '/delivery#guarantee' },
                { label: 'Контакты', href: '/contacts' },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-steel-400 text-sm hover:text-cream hover-underline transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h4 className="text-display font-bold text-sm uppercase tracking-widest text-cream mb-5">Контакты</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone size={14} className="text-ember-500 mt-0.5 shrink-0" />
                <div>
                  <a href="tel:+78001234567" className="text-cream text-sm font-medium hover:text-ember-400 transition-colors">
                    8 800 123-45-67
                  </a>
                  <p className="text-steel-500 text-xs mt-0.5">Бесплатно по России</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={14} className="text-ember-500 mt-0.5 shrink-0" />
                <a href="mailto:info@torq-tyres.ru" className="text-cream text-sm hover:text-ember-400 transition-colors">
                  info@torq-tyres.ru
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={14} className="text-ember-500 mt-0.5 shrink-0" />
                <span className="text-steel-400 text-sm">
                  Москва, ул. Автомобильная, 1
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-steel-500 text-xs">
            © 2024 TORQ Tyres. Все права защищены.
          </p>
          <p className="text-steel-500 text-xs">
            ИНН 7701234567 · ООО «ТОРК»
          </p>
        </div>
      </div>
    </footer>
  )
}
