import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        carbon: {
          950: '#0a0a0b',
          900: '#111113',
          800: '#1a1a1e',
          700: '#242428',
          600: '#2e2e34',
          500: '#3a3a42',
        },
        ember: {
          400: '#ff6b35',
          500: '#f4511e',
          600: '#d94015',
        },
        steel: {
          300: '#c8cdd6',
          400: '#9ba3b0',
          500: '#6b7280',
        },
        cream: '#f5f0e8',
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body: ['var(--font-body)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      backgroundImage: {
        'carbon-texture': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='4'%3E%3Crect width='2' height='2' fill='rgba(255,255,255,0.02)'/%3E%3Crect x='2' y='2' width='2' height='2' fill='rgba(255,255,255,0.02)'/%3E%3C/svg%3E\")",
      },
      animation: {
        'slide-up': 'slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in': 'fadeIn 0.4s ease forwards',
        'spin-slow': 'spin 8s linear infinite',
      },
      keyframes: {
        slideUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
export default config
