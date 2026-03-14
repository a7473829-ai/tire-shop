import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: {
    default: 'TORQ Tyres — Премиальный магазин автомобильных шин',
    template: '%s | TORQ Tyres',
  },
  description: 'Интернет-магазин премиальных автомобильных шин ведущих мировых брендов. Michelin, Continental, Pirelli, Bridgestone, Goodyear. Быстрая доставка по России.',
  keywords: ['автомобильные шины', 'купить шины', 'Michelin', 'Continental', 'Pirelli', 'летние шины', 'зимние шины'],
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    siteName: 'TORQ Tyres',
  },
  robots: {
    index: true,
    follow: true,
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AutoPartsStore',
  name: 'TORQ Tyres',
  description: 'Интернет-магазин премиальных автомобильных шин',
  url: 'https://torq-tyres.vercel.app',
  telephone: '+7 800 123-45-67',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'ул. Автомобильная, 1',
    addressLocality: 'Москва',
    postalCode: '123456',
    addressCountry: 'RU',
  },
  openingHours: 'Mo-Su 09:00-21:00',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
