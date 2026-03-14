import type { Metadata } from 'next'
import { Truck, CreditCard, Shield, RefreshCw, Clock, MapPin } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Доставка и оплата',
  description: 'Условия доставки и оплаты в интернет-магазине TORQ Tyres. Курьер, СДЭК, самовывоз. Оплата картой, наличными, в рассрочку.',
}

const DELIVERY_OPTIONS = [
  {
    icon: <Truck size={22} className="text-ember-400" />,
    title: 'Курьерская доставка',
    price: 'от 490 ₽',
    desc: 'Доставка по Москве в день заказа или на следующий день. По России — 2–5 рабочих дней. Бесплатно при заказе от 15 000 ₽.',
    details: ['Москва: 1–2 дня', 'МО: 1–3 дня', 'Россия: 2–5 дней'],
  },
  {
    icon: <MapPin size={22} className="text-ember-400" />,
    title: 'Пункты выдачи',
    price: 'от 290 ₽',
    desc: 'Более 10 000 пунктов выдачи по всей России. СДЭК, Boxberry, Почта России.',
    details: ['СДЭК', 'Boxberry', 'Почта России'],
  },
  {
    icon: <Clock size={22} className="text-ember-400" />,
    title: 'Самовывоз',
    price: 'Бесплатно',
    desc: 'Забрать заказ можно в нашем складе в Москве. Товар готов к выдаче в течение 2 часов.',
    details: ['Москва, ул. Автомобильная, 1', 'Пн–Вс 09:00–21:00', 'Готов через 2 часа'],
  },
]

const PAYMENT_OPTIONS = [
  {
    icon: <CreditCard size={22} className="text-ember-400" />,
    title: 'Банковская карта',
    desc: 'Visa, Mastercard, МИР. Оплата онлайн при оформлении заказа.',
  },
  {
    icon: <CreditCard size={22} className="text-ember-400" />,
    title: 'Наличными',
    desc: 'При получении у курьера или в пункте самовывоза.',
  },
  {
    icon: <CreditCard size={22} className="text-ember-400" />,
    title: 'Рассрочка 0%',
    desc: 'Рассрочка на 3, 6 или 12 месяцев без переплат. Доступно для заказов от 5 000 ₽.',
  },
  {
    icon: <CreditCard size={22} className="text-ember-400" />,
    title: 'Счёт для юр. лиц',
    desc: 'Выставление счёта для организаций. НДС включён. Работаем по договору.',
  },
]

export default function DeliveryPage() {
  return (
    <div className="min-h-screen bg-carbon-950 pt-24">
      {/* Header */}
      <section className="relative bg-carbon-900 border-b border-white/5 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-ember-500" />
            <span className="text-display font-bold text-xs uppercase tracking-[0.25em] text-ember-400">Сервис</span>
          </div>
          <h1 className="text-display font-black text-6xl sm:text-7xl text-cream uppercase leading-none">
            Доставка<br /><span className="text-ember-500">и оплата</span>
          </h1>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 space-y-20">
        {/* Delivery */}
        <section>
          <h2 className="text-display font-black text-3xl text-cream uppercase mb-8">Способы доставки</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {DELIVERY_OPTIONS.map((opt) => (
              <div key={opt.title} className="bg-carbon-800 border border-white/5 rounded-sm p-6">
                <div className="w-11 h-11 bg-ember-500/10 border border-ember-500/20 rounded-sm flex items-center justify-center mb-4">
                  {opt.icon}
                </div>
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-display font-bold text-lg text-cream">{opt.title}</h3>
                  <span className="text-ember-400 text-sm font-mono font-medium shrink-0 ml-2">{opt.price}</span>
                </div>
                <p className="text-steel-400 text-sm leading-relaxed mb-4">{opt.desc}</p>
                <ul className="space-y-1.5">
                  {opt.details.map((d) => (
                    <li key={d} className="text-xs text-steel-500 font-mono flex items-center gap-2">
                      <span className="w-1 h-1 bg-ember-500 rounded-full" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Delivery map info */}
        <section className="bg-carbon-800 border border-white/5 rounded-sm overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-8 sm:p-12">
              <h2 className="text-display font-black text-3xl text-cream uppercase mb-4">Самовывоз</h2>
              <p className="text-steel-400 text-sm leading-relaxed mb-6">
                Наш склад находится в Москве. Вы можете забрать заказ самостоятельно, предварительно убедившись в наличии товара.
              </p>
              <div className="space-y-3">
                {[
                  { label: 'Адрес', value: 'Москва, ул. Автомобильная, д. 1' },
                  { label: 'Часы работы', value: 'Ежедневно 09:00 – 21:00' },
                  { label: 'Телефон', value: '8 800 123-45-67' },
                ].map((item) => (
                  <div key={item.label} className="flex gap-3">
                    <span className="text-steel-600 text-sm w-28 shrink-0">{item.label}</span>
                    <span className="text-cream text-sm">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-carbon-700 min-h-48 flex items-center justify-center text-steel-500 text-sm">
              <div className="text-center">
                <MapPin size={32} className="mx-auto mb-2 text-ember-500/40" />
                <p>Карта</p>
                <p className="text-xs text-steel-600 mt-1">Москва, ул. Автомобильная, 1</p>
              </div>
            </div>
          </div>
        </section>

        {/* Payment */}
        <section>
          <h2 className="text-display font-black text-3xl text-cream uppercase mb-8">Способы оплаты</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {PAYMENT_OPTIONS.map((opt) => (
              <div key={opt.title} className="bg-carbon-800 border border-white/5 rounded-sm p-6 flex gap-4">
                <div className="w-10 h-10 bg-ember-500/10 border border-ember-500/20 rounded-sm flex items-center justify-center shrink-0">
                  {opt.icon}
                </div>
                <div>
                  <h3 className="text-display font-bold text-base text-cream mb-1">{opt.title}</h3>
                  <p className="text-steel-400 text-sm leading-relaxed">{opt.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Guarantee section */}
        <section id="guarantee" className="scroll-mt-28">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div>
              <h2 className="text-display font-black text-3xl text-cream uppercase mb-6 flex items-center gap-3">
                <Shield size={26} className="text-ember-500" />
                Гарантия
              </h2>
              <p className="text-steel-300 leading-relaxed mb-4">
                На все шины предоставляется официальная гарантия производителя сроком 2 года. Гарантийный случай рассматривается в соответствии с условиями производителя.
              </p>
              <p className="text-steel-400 text-sm leading-relaxed">
                Мы поставляем только оригинальную продукцию, приобретённую у официальных дистрибьюторов. Каждая партия сопровождается сертификатами подлинности.
              </p>
            </div>
            <div>
              <h2 className="text-display font-black text-3xl text-cream uppercase mb-6 flex items-center gap-3">
                <RefreshCw size={26} className="text-ember-500" />
                Возврат
              </h2>
              <p className="text-steel-300 leading-relaxed mb-4">
                Возврат возможен в течение 14 дней с момента получения товара при условии сохранности упаковки и отсутствия следов монтажа.
              </p>
              <p className="text-steel-400 text-sm leading-relaxed">
                Для оформления возврата свяжитесь с нашим менеджером по телефону или электронной почте. Деньги возвращаются в течение 3–5 рабочих дней.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
