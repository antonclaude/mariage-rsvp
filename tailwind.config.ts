import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './context/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        playfair: ['var(--font-lora)', 'serif'],
        caveat: ['var(--font-lora)', 'serif'],
        mono: ['var(--font-lora)', 'serif'],
        script: ['var(--font-lora)', 'serif'],
        lavonia: ['var(--font-lavonia)', 'cursive'],
      },
      colors: {
        navy: '#2B3A6B',
        'navy-light': '#3d4f87',
        gold: '#C9A940',
        'gold-light': '#e8c96a',
        rose: '#D4A5A5',
        'rose-light': '#f0d5d5',
        'blue-btn': '#8BAFC1',
        'blue-btn-hover': '#7a9eb0',
        cream: '#FAFAF8',
        'swatch-rose': '#C4A097',
        'swatch-cream': '#D4C98A',
        'swatch-sage': '#8FAE8B',
        'swatch-blue': '#A8C4D4',
        'swatch-pink': '#D4A0BC',
      },
      keyframes: {
        heartbeat: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.08)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        shimmer: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        heartbeat: 'heartbeat 1.6s ease-in-out infinite',
        'fade-up': 'fadeUp 0.8s ease forwards',
        'fade-in': 'fadeIn 1s ease forwards',
        shimmer: 'shimmer 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

export default config
