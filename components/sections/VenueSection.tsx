'use client'

import Image from 'next/image'
import FadeIn from '../ui/FadeIn'
import { useLanguage } from '@/context/LanguageContext'

export default function VenueSection() {
  const { t } = useLanguage()

  return (
    <section className="section-wrapper">
      <FadeIn>
        <h2 className="font-playfair text-navy text-3xl sm:text-4xl font-semibold mb-10">
          {t.venue.title}
        </h2>
      </FadeIn>

      <FadeIn delay={100} className="flex justify-center">
        <div className="polaroid w-full max-w-[400px]" style={{ transform: 'translateX(10px) rotate(3deg)' }}>
          <Image
            src="/domaine.jpg"
            alt="Domaine de Haute Bruyère"
            width={380}
            height={426}
            className="block w-full object-cover"
          />
          <p className="font-caveat italic text-navy text-center mt-2 text-xs">
            {t.venue.caption}
          </p>
        </div>
      </FadeIn>

      <FadeIn delay={200}>
        <p className="font-mono text-navy/70 text-sm sm:text-base tracking-wide leading-relaxed mt-8">
          {t.venue.text1}
          <br />
          <span className="text-navy font-bold text-base sm:text-lg">{t.venue.venueName}</span>
        </p>
      </FadeIn>

      <FadeIn delay={300} className="mt-6">
        <a
          href="https://maps.google.com/?q=Domaine+de+Haute+Bruyere"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-blue-btn hover:bg-blue-btn-hover text-white font-mono text-sm tracking-widest px-8 py-3 rounded-full transition-all duration-200 shadow-sm hover:shadow-md"
        >
          {t.venue.button}
        </a>
      </FadeIn>
    </section>
  )
}
