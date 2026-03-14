'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Phone, ChevronRight } from 'lucide-react'

const navLinks = [
  { href: '/catalog', label: 'Каталог' },
  { href: '/delivery', label: 'Доставка и оплата' },
  { href: '/about', label: 'О компании' },
  { href: '/contacts', label: 'Контакты' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-carbon-950/95 backdrop-blur-md border-b border-white/5'
          : 'bg-transparent'
      }`}
    >
      {/* Top bar */}
      <div className="border-b border-white/5 bg-carbon-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-9 flex items-center justify-between">
          <span className="text-steel-400 text-xs font-mono">
            ПН-ВС: 09:00 – 21:00 · Бесплатная доставка от 15 000 ₽
          </span>
          <a
            href="tel:+78001234567"
            className="text-ember-400 text-xs font-mono flex items-center gap-1.5 hover:text-ember-300 transition-colors"
          >
            <Phone size={11} />
            8 800 123-45-67
          </a>
        </div>
      </div>

      {/* Main nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 bg-ember-500 rounded-sm flex items-center justify-center group-hover:bg-ember-400 transition-colors">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <circle cx="9" cy="9" r="7.5" stroke="white" strokeWidth="1.5"/>
              <circle cx="9" cy="9" r="3" fill="white"/>
              <path d="M9 1.5V4M9 14V16.5M1.5 9H4M14 9H16.5" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <span className="text-display font-black text-xl tracking-widest uppercase text-cream">
            TORQ
            <span className="text-ember-500 ml-0.5">.</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-steel-300 text-sm font-medium hover-underline hover:text-cream transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/catalog"
            className="group flex items-center gap-2 bg-ember-500 hover:bg-ember-400 text-white text-sm font-semibold px-4 py-2 rounded-sm transition-all duration-200"
          >
            Выбрать шины
            <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-cream p-1"
          aria-label="Меню"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden bg-carbon-900 border-t border-white/5 px-4 pb-6 pt-4">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-steel-300 text-base font-medium py-3 border-b border-white/5 hover:text-cream transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/catalog"
            onClick={() => setOpen(false)}
            className="mt-4 flex items-center justify-center gap-2 bg-ember-500 text-white text-sm font-semibold px-4 py-3 rounded-sm"
          >
            Выбрать шины <ChevronRight size={14} />
          </Link>
          <a
            href="tel:+78001234567"
            className="mt-3 flex items-center justify-center gap-2 text-ember-400 text-sm font-mono"
          >
            <Phone size={13} /> 8 800 123-45-67
          </a>
        </div>
      )}
    </header>
  )
}
