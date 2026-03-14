import type { Metadata } from 'next'
import { Shield, Award, Users, TrendingUp } from 'lucide-react'

export const metadata: Metadata = {
  title: 'О компании',
  description: 'TORQ Tyres — премиальный интернет-магазин автомобильных шин. 8 лет на рынке, более 47 000 довольных клиентов, прямые поставки от официальных дистрибьюторов.',
}

const TEAM = [
  { name: 'Алексей Орлов', role: 'Генеральный директор', exp: '15 лет в автоиндустрии' },
  { name: 'Мария Соколова', role: 'Руководитель отдела продаж', exp: '10 лет опыта' },
  { name: 'Дмитрий Волков', role: 'Технический эксперт', exp: 'Сертифицирован Michelin, Continental' },
]

const MILESTONES = [
  { year: '2016', event: 'Основание компании TORQ Tyres' },
  { year: '2018', event: 'Официальный партнёр Michelin и Continental' },
  { year: '2020', event: 'Запуск онлайн-магазина, 10 000 заказов' },
  { year: '2022', event: 'Расширение склада, 5 000+ позиций в наличии' },
  { year: '2024', event: '47 000+ клиентов, рейтинг 4.9/5' },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-carbon-950 pt-24">
      {/* Hero */}
      <section className="relative overflow-hidden bg-carbon-900 border-b border-white/5">
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 60% 80% at 80% 50%, rgba(244,81,30,0.1) 0%, transparent 60%)' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-24">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-ember-500" />
              <span className="text-display font-bold text-xs uppercase tracking-[0.25em] text-ember-400">О компании</span>
            </div>
            <h1 className="text-display font-black text-6xl sm:text-7xl text-cream uppercase leading-none mb-6">
              TORQ<br />
              <span className="text-ember-500">TYRES</span>
            </h1>
            <p className="text-steel-300 text-lg leading-relaxed">
              Мы не просто продаём шины. Мы помогаем водителям быть уверенными на любой дороге. Восемь лет экспертизы, тысячи довольных клиентов и только оригинальная продукция.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        {/* Mission */}
        <section className="mb-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-display font-black text-4xl text-cream uppercase mb-6">Наша миссия</h2>
            <p className="text-steel-300 leading-relaxed mb-4">
              Мы верим, что безопасность на дороге начинается с правильного выбора шин. TORQ Tyres создан для тех, кто ценит качество, надёжность и профессиональный подход.
            </p>
            <p className="text-steel-400 leading-relaxed mb-8">
              Наши эксперты имеют сертификаты ведущих производителей шин и готовы помочь с выбором оптимального варианта для любого автомобиля и условий эксплуатации.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: <Shield size={18} className="text-ember-400" />, text: 'Только оригинал' },
                { icon: <Award size={18} className="text-ember-400" />, text: 'Гарантия качества' },
                { icon: <Users size={18} className="text-ember-400" />, text: 'Экспертный подбор' },
                { icon: <TrendingUp size={18} className="text-ember-400" />, text: 'Лучшие цены' },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-3 bg-carbon-800 border border-white/5 rounded-sm p-3">
                  {item.icon}
                  <span className="text-steel-300 text-sm">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-px bg-white/5">
            {[
              { val: '47 000+', label: 'Клиентов' },
              { val: '12 000+', label: 'Позиций' },
              { val: '98%', label: 'Довольных' },
              { val: '8 лет', label: 'На рынке' },
            ].map((s) => (
              <div key={s.label} className="bg-carbon-900 p-10 text-center">
                <div className="text-display font-black text-4xl text-ember-400">{s.val}</div>
                <div className="text-steel-400 text-sm mt-2">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Timeline */}
        <section className="mb-24">
          <h2 className="text-display font-black text-4xl text-cream uppercase mb-12">История компании</h2>
          <div className="relative">
            <div className="absolute left-0 top-0 bottom-0 w-px bg-white/5" />
            <div className="space-y-10 pl-8">
              {MILESTONES.map((m, i) => (
                <div key={i} className="relative">
                  <div className="absolute -left-8 top-1.5 w-2.5 h-2.5 rounded-full bg-ember-500" />
                  <div className="text-display font-black text-ember-400 text-sm tracking-widest mb-1">{m.year}</div>
                  <div className="text-cream text-base">{m.event}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="mb-24">
          <h2 className="text-display font-black text-4xl text-cream uppercase mb-12">Команда</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {TEAM.map((member) => (
              <div key={member.name} className="bg-carbon-800 border border-white/5 rounded-sm p-6">
                <div className="w-14 h-14 bg-ember-500/10 border border-ember-500/20 rounded-sm flex items-center justify-center mb-4">
                  <Users size={22} className="text-ember-400" />
                </div>
                <h3 className="text-display font-bold text-lg text-cream mb-1">{member.name}</h3>
                <div className="text-ember-400 text-sm font-medium mb-2">{member.role}</div>
                <div className="text-steel-500 text-xs">{member.exp}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Partners */}
        <section>
          <h2 className="text-display font-black text-4xl text-cream uppercase mb-8">Официальные партнёры</h2>
          <div className="flex flex-wrap gap-4">
            {['Michelin', 'Continental', 'Pirelli', 'Bridgestone', 'Goodyear', 'Hankook'].map((brand) => (
              <div key={brand} className="bg-carbon-800 border border-white/5 hover:border-ember-500/20 rounded-sm px-6 py-4 text-display font-black text-lg text-steel-300 hover:text-cream transition-all">
                {brand}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
