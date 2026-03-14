import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-carbon-950 flex items-center justify-center px-4">
      <div className="text-center">
        <div
          className="text-display font-black text-center leading-none mb-6"
          style={{ fontSize: 'clamp(6rem, 20vw, 14rem)', WebkitTextStroke: '2px rgba(244,81,30,0.3)', color: 'transparent' }}
        >
          404
        </div>
        <h1 className="text-display font-black text-3xl text-cream uppercase mb-4">
          Страница не найдена
        </h1>
        <p className="text-steel-400 mb-8 max-w-sm mx-auto">
          Возможно, страница была удалена или вы ввели неверный адрес.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-ember-500 hover:bg-ember-400 text-white font-bold uppercase tracking-wider text-sm px-6 py-3 rounded-sm transition-colors"
        >
          <ArrowLeft size={14} />
          На главную
        </Link>
      </div>
    </div>
  )
}
