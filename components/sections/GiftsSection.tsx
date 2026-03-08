'use client'

import Image from 'next/image'
import FadeIn from '../ui/FadeIn'
import { useLanguage } from '@/context/LanguageContext'

export default function GiftsSection() {
  const { t } = useLanguage()

  return (
    <section className="section-wrapper">
      <FadeIn>
        <h2 className="font-playfair text-navy text-3xl sm:text-4xl font-semibold mb-6">
          {t.gifts.title}
        </h2>
      </FadeIn>

      <FadeIn delay={100} className="flex justify-center">
        <Image
          src="/bouquetcadeaux2.png"
          alt="Bouquet de fleurs"
          width={160}
          height={160}
          className="object-contain"
        />
      </FadeIn>

      <FadeIn delay={200} className="mt-6">
        <p className="font-mono text-navy/70 text-sm sm:text-base tracking-wide leading-relaxed max-w-md mx-auto">
          {t.gifts.text1}
        </p>
      </FadeIn>

      {t.gifts.text2 && (
        <>
          <FadeIn delay={300} className="mt-8">
            <div className="gold-divider" />
          </FadeIn>
          <FadeIn delay={400} className="mt-8">
            <p className="font-mono text-navy/70 text-sm sm:text-base tracking-wide leading-relaxed max-w-md mx-auto">
              {t.gifts.text2}
            </p>
          </FadeIn>
        </>
      )}
    </section>
  )
}
