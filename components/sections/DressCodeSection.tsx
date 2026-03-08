'use client'

import Image from 'next/image'
import FadeIn from '../ui/FadeIn'
import { useLanguage } from '@/context/LanguageContext'

const SWATCHES = [
  { color: '#C8D92A', label: 'Green Glow' },
  { color: '#E896A8', label: 'English Rose' },
  { color: '#F5DC50', label: 'Corn Confection' },
  { color: '#F5A87A', label: 'Peach' },
  { color: '#EE78A8', label: 'Thinking Pink' },
  { color: '#B8D8F0', label: 'Whispy Blue' },
]

export default function DressCodeSection() {
  const { t } = useLanguage()

  return (
    <section className="section-wrapper">
      <FadeIn>
        <h2 className="font-playfair text-navy text-3xl sm:text-4xl font-semibold mb-6">
          {t.dresscode.title}
        </h2>
      </FadeIn>

      <FadeIn delay={100}>
        <p className="font-mono text-navy/70 text-sm sm:text-base tracking-wide leading-relaxed max-w-md mx-auto whitespace-pre-line">
          {t.dresscode.text}<span className="font-bold text-navy">{t.dresscode.textBold}</span>
        </p>
      </FadeIn>

      {/* Color swatches */}
      <FadeIn delay={200} className="mt-8">
        <div className="flex items-center justify-center gap-3 flex-wrap">
          {SWATCHES.map((s, i) => (
            <div
              key={i}
              title={s.label}
              className="rounded-full shadow-sm"
              style={{
                backgroundColor: s.color,
                width: 52,
                height: 32,
                borderRadius: 999,
                transition: 'transform 0.2s',
              }}
              onMouseEnter={(e) => {
                ;(e.currentTarget as HTMLDivElement).style.transform = 'scale(1.1)'
              }}
              onMouseLeave={(e) => {
                ;(e.currentTarget as HTMLDivElement).style.transform = 'scale(1)'
              }}
            />
          ))}
        </div>
      </FadeIn>

      {/* Polaroid */}
      <FadeIn delay={300} className="mt-10 flex justify-center">
        <div className="polaroid" style={{ maxWidth: 260, transform: 'translateX(10px) rotate(-3deg)' }}>
          <Image
            src="/dresscode.jpeg"
            width={900}
            height={1600}
            alt="Dress code"
            className="block w-full object-cover"
          />
          <p className="font-caveat italic text-navy text-center mt-2 text-xs">{t.dresscode.caption}</p>
        </div>
      </FadeIn>
    </section>
  )
}
