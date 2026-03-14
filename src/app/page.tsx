import Link from 'next/link'
import { ArrowRight, Shield, Truck, Award, Wrench, Star, ChevronRight, Check } from 'lucide-react'
import { getAllTires, formatPrice, formatTireSize, getSeasonLabel } from '@/lib/tires'
import TireCard from '@/components/catalog/TireCard'
import TireVisual from '@/components/catalog/TireVisual'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'TORQ Tyres — Премиальные автомобильные шины с доставкой по России',
  description: 'Купить автомобильные шины по лучшей цене. Michelin, Continental, Pirelli, Bridgestone — оригинал, гарантия, быстрая доставка. 8 800 123-45-67',
}

const ADVANTAGES = [
  {
    icon: <Shield size={22} className="text-ember-400" />,
    title: '100% оригинал',
    desc: 'Прямые поставки от официальных дистрибьюторов. Каждая шина имеет сертификат подлинности.',
  },
  {
    icon: <Truck size={22} className="text-ember-400" />,
    title: 'Доставка 1–3 дня',
    desc: 'Быстрая доставка по Москве и регионам. Бесплатно при заказе от 15 000 ₽.',
  },
  {
    icon: <Award size={22} className="text-ember-400" />,
    title: 'Гарантия 2 года',
    desc: 'Официальная гарантия производителя на все товары. Возврат в течение 14 дней.',
  },
  {
    icon: <Wrench size={22} className="text-ember-400" />,
    title: 'Подбор экспертом',
    desc: 'Наши специалисты помогут выбрать идеальные шины под ваш автомобиль и стиль езды.',
  },
]

const STATS = [
  { value: '12 000+', label: 'Позиций в каталоге' },
  { value: '47 000+', label: 'Довольных клиентов' },
  { value: '98%', label: 'Положительных оценок' },
  { value: '8', label: 'Лет на рынке' },
]

const SEASONS = [
  { value: 'summer', label: 'Летние', icon: '☀️', desc: 'Максимальное сцепление на сухом и мокром асфальте' },
  { value: 'winter', label: 'Зимние', icon: '❄️', desc: 'Уверенное управление в снег и гололёд' },
  { value: 'all-season', label: 'Всесезонные', icon: '🔄', desc: 'Универсальная защита круглый год' },
]

export default function HomePage() {
  const allTires = getAllTires()
  const bestsellers = allTires.filter((t) => t.isBestseller).slice(0, 4)
  const newTires = allTires.filter((t) => t.isNew).slice(0, 4)
  const maxPrice = Math.max(...allTires.map((t) => t.price))

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-carbon-950">
        {/* Background grid */}
        <div className="absolute inset-0 bg-grid opacity-100" />
        {/* Ember gradient */}
        <div className="absolute inset-0 bg-radial-ember" style={{ background: 'radial-gradient(ellipse 80% 60% at 60% 50%, rgba(244,81,30,0.12) 0%, transparent 60%)' }} />
        {/* Top line accent */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-ember-500/40 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-32 pb-20 w-full">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            {/* Text block */}
            <div className="flex-1 max-w-2xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px w-12 bg-ember-500" />
                <span className="text-display font-bold text-xs uppercase tracking-[0.25em] text-ember-400">
                  Премиальные шины
                </span>
              </div>

              <h1 className="text-display font-black leading-none mb-6">
                <span className="text-6xl sm:text-7xl lg:text-8xl text-cream block">
                  УВЕРЕННОСТЬ
                </span>
                <span className="text-6xl sm:text-7xl lg:text-8xl block" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.15)', color: 'transparent' }}>
                  НА ДОРОГЕ
                </span>
                <span className="text-5xl sm:text-6xl lg:text-7xl text-ember-500 block">
                  ГАРАНТИРОВАНА
                </span>
              </h1>

              <p className="text-steel-300 text-lg leading-relaxed mb-10 max-w-xl">
                Michelin, Continental, Pirelli, Bridgestone — только оригинальные шины ведущих брендов. Подбор, доставка, монтаж.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/catalog"
                  className="group inline-flex items-center justify-center gap-3 bg-ember-500 hover:bg-ember-400 text-white font-bold uppercase tracking-wider text-sm px-8 py-4 transition-all duration-200 ember-glow hover:ember-glow"
                >
                  Перейти в каталог
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <a
                  href="tel:+78001234567"
                  className="inline-flex items-center justify-center gap-2 border border-white/15 hover:border-ember-500/40 text-cream text-sm font-medium px-8 py-4 transition-all"
                >
                  8 800 123-45-67
                </a>
              </div>

              {/* Mini stats */}
              <div className="flex gap-8 mt-12 pt-10 border-t border-white/5">
                {STATS.slice(0, 3).map((stat) => (
                  <div key={stat.label}>
                    <div className="text-display font-black text-2xl text-cream">{stat.value}</div>
                    <div className="text-steel-500 text-xs mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tire showcase */}
            <div className="flex-1 flex items-center justify-center relative">
              <div className="relative w-72 h-72 sm:w-96 sm:h-96">
                {/* Ring decoration */}
                <div className="absolute inset-0 rounded-full border border-ember-500/10 animate-spin-slow" />
                <div className="absolute inset-4 rounded-full border border-white/5" />
                {/* Main tire */}
                <div className="absolute inset-8 flex items-center justify-center">
                  <TireVisual season="summer" size={240} />
                </div>
                {/* Label badges */}
                <div className="absolute top-4 right-0 bg-carbon-800 border border-white/8 rounded-sm px-3 py-2 text-xs">
                  <div className="text-display font-bold text-ember-400 text-base">225/45</div>
                  <div className="text-steel-500">R18 · Y91</div>
                </div>
                <div className="absolute bottom-8 left-0 bg-carbon-800 border border-white/8 rounded-sm px-3 py-2 text-xs">
                  <div className="flex items-center gap-1">
                    {[1,2,3,4,5].map(i => <Star key={i} size={8} className="fill-amber-400 text-amber-400" />)}
                  </div>
                  <div className="text-steel-400 mt-0.5">4.9 · 347 отзывов</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-carbon-950 to-transparent" />
      </section>

      {/* ── Season cards ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="flex items-center gap-4 mb-10">
          <h2 className="text-display font-black text-3xl sm:text-4xl text-cream uppercase">
            Выберите сезон
          </h2>
          <div className="flex-1 h-px bg-white/5" />
          <Link href="/catalog" className="text-ember-400 text-sm hover:text-ember-300 flex items-center gap-1 shrink-0">
            Весь каталог <ChevronRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {SEASONS.map((s) => (
            <Link
              key={s.value}
              href={`/catalog?season=${s.value}`}
              className="group relative bg-carbon-800 border border-white/5 hover:border-ember-500/30 rounded-sm p-8 overflow-hidden transition-all duration-300 hover:-translate-y-1"
            >
              <div className="absolute inset-0 bg-radial-ember opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative">
                <div className="text-4xl mb-4">{s.icon}</div>
                <h3 className="text-display font-black text-xl text-cream uppercase mb-2">{s.label}</h3>
                <p className="text-steel-400 text-sm leading-relaxed mb-6">{s.desc}</p>
                <div className="flex items-center gap-2 text-xs text-ember-400 font-medium">
                  Смотреть шины <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Bestsellers ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex items-center gap-4 mb-10">
          <h2 className="text-display font-black text-3xl sm:text-4xl text-cream uppercase">
            Хиты продаж
          </h2>
          <div className="flex-1 h-px bg-white/5" />
          <Link href="/catalog" className="text-ember-400 text-sm hover:text-ember-300 flex items-center gap-1 shrink-0">
            Все товары <ChevronRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {bestsellers.map((tire) => (
            <TireCard key={tire.id} tire={tire} />
          ))}
        </div>
      </section>

      {/* ── Advantages infographic ── */}
      <section className="my-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-carbon-900" />
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-ember-500/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-ember-500/30 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20">
          <div className="text-center mb-14">
            <span className="text-display font-bold text-xs uppercase tracking-[0.3em] text-ember-400">
              Почему TORQ
            </span>
            <h2 className="text-display font-black text-4xl sm:text-5xl text-cream uppercase mt-3">
              Наши преимущества
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {ADVANTAGES.map((adv, i) => (
              <div key={i} className="group">
                <div className="w-12 h-12 bg-ember-500/10 border border-ember-500/20 rounded-sm flex items-center justify-center mb-5 group-hover:bg-ember-500/20 transition-colors">
                  {adv.icon}
                </div>
                <h3 className="text-display font-bold text-lg text-cream mb-2">{adv.title}</h3>
                <p className="text-steel-400 text-sm leading-relaxed">{adv.desc}</p>
              </div>
            ))}
          </div>

          {/* Stats bar */}
          <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/5">
            {STATS.map((stat) => (
              <div key={stat.label} className="bg-carbon-950 p-8 text-center">
                <div className="text-display font-black text-4xl text-ember-400">{stat.value}</div>
                <div className="text-steel-400 text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Tire Selector ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="bg-carbon-800 border border-white/5 rounded-sm p-8 sm:p-12">
          <div className="flex flex-col lg:flex-row gap-10 items-center">
            <div className="flex-1">
              <span className="text-display font-bold text-xs uppercase tracking-[0.3em] text-ember-400">
                Умный подбор
              </span>
              <h2 className="text-display font-black text-3xl sm:text-4xl text-cream uppercase mt-3 mb-4">
                Подберите шины по параметрам
              </h2>
              <p className="text-steel-400 leading-relaxed mb-6">
                Введите размер шин вашего автомобиля (указан на боковине текущей шины или в документах), и мы покажем все подходящие варианты.
              </p>
              <ul className="space-y-2">
                {['Совместимость с вашим авто', 'Все сезоны и ценовые диапазоны', 'Отзывы реальных владельцев'].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-steel-300">
                    <Check size={14} className="text-ember-400 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <TireSelectorWidget maxPrice={maxPrice} />
          </div>
        </div>
      </section>

      {/* ── New tires ── */}
      {newTires.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <div className="flex items-center gap-4 mb-10">
            <h2 className="text-display font-black text-3xl sm:text-4xl text-cream uppercase">
              Новинки
            </h2>
            <div className="flex-1 h-px bg-white/5" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {newTires.map((tire) => (
              <TireCard key={tire.id} tire={tire} />
            ))}
          </div>
        </section>
      )}

      {/* ── Delivery strip ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-white/5">
          {[
            { icon: '🚚', title: 'Курьером', desc: 'Доставка по Москве за 1–2 дня. Регионы — 2–5 дней.' },
            { icon: '📦', title: 'В пункт выдачи', desc: 'СДЭК, Boxberry, Почта России. Более 10 000 точек.' },
            { icon: '🏪', title: 'Самовывоз', desc: 'Москва, ул. Автомобильная, 1. Ежедневно 09:00–21:00' },
          ].map((item) => (
            <div key={item.title} className="bg-carbon-900 p-8 flex flex-col items-start gap-4">
              <div className="text-3xl">{item.icon}</div>
              <div>
                <h3 className="text-display font-bold text-lg text-cream mb-1">{item.title}</h3>
                <p className="text-steel-400 text-sm">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

// Tire selector widget (client-free simple form redirecting to catalog)
function TireSelectorWidget({ maxPrice }: { maxPrice: number }) {
  return (
    <form
      action="/catalog"
      method="get"
      className="bg-carbon-700/50 border border-white/8 rounded-sm p-6 w-full lg:w-auto lg:min-w-80"
    >
      <div className="text-display font-bold text-sm uppercase tracking-widest text-steel-300 mb-5">
        Размер шины
      </div>
      <div className="space-y-3">
        <div>
          <label className="text-xs text-steel-500 mb-1.5 block">Ширина</label>
          <select name="width" className="w-full bg-carbon-800 border border-white/10 text-cream text-sm px-3 py-2.5 rounded-sm focus:border-ember-500 focus:outline-none">
            <option value="">Любая</option>
            {[185,195,205,215,225,235,245,255,265,275].map(w => (
              <option key={w} value={w}>{w} мм</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-xs text-steel-500 mb-1.5 block">Профиль</label>
          <select name="profile" className="w-full bg-carbon-800 border border-white/10 text-cream text-sm px-3 py-2.5 rounded-sm focus:border-ember-500 focus:outline-none">
            <option value="">Любой</option>
            {[35,40,45,50,55,60,65,70,75].map(p => (
              <option key={p} value={p}>{p}%</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-xs text-steel-500 mb-1.5 block">Диаметр</label>
          <select name="diameter" className="w-full bg-carbon-800 border border-white/10 text-cream text-sm px-3 py-2.5 rounded-sm focus:border-ember-500 focus:outline-none">
            <option value="">Любой</option>
            {[13,14,15,16,17,18,19,20,21,22].map(d => (
              <option key={d} value={d}>R{d}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-xs text-steel-500 mb-1.5 block">Сезон</label>
          <select name="season" className="w-full bg-carbon-800 border border-white/10 text-cream text-sm px-3 py-2.5 rounded-sm focus:border-ember-500 focus:outline-none">
            <option value="">Любой</option>
            <option value="summer">Летние ☀️</option>
            <option value="winter">Зимние ❄️</option>
            <option value="all-season">Всесезонные 🔄</option>
          </select>
        </div>
      </div>
      <button
        type="submit"
        className="w-full mt-5 bg-ember-500 hover:bg-ember-400 text-white font-bold uppercase tracking-wider text-sm py-3 rounded-sm transition-colors"
      >
        Найти шины
      </button>
    </form>
  )
}
