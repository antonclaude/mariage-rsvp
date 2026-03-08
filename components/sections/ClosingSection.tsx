'use client'

import FadeIn from '../ui/FadeIn'
import { HeartSketch } from '../ui/HeartSVG'
import { useLanguage } from '@/context/LanguageContext'

export default function ClosingSection() {
  const { t } = useLanguage()

  return (
    <section className="section-wrapper">
      <FadeIn>
        <h2 className="font-playfair text-navy text-4xl sm:text-5xl font-semibold italic mb-6 leading-tight">
          {t.closing.text}
        </h2>
      </FadeIn>

      <FadeIn delay={100}>
        <HeartSketch size={64} className="mx-auto mb-8" />
      </FadeIn>

      <FadeIn delay={200}>
        <p className="font-lavonia text-navy text-[42px] sm:text-[52px] leading-none mt-4">
          Anton &amp; Maya
        </p>
      </FadeIn>
    </section>
  )
}
