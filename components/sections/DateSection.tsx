'use client'

import FadeIn from '../ui/FadeIn'
import { useLanguage } from '@/context/LanguageContext'

function DateRule() {
  return (
    <div className="flex items-center gap-3 w-64 mx-auto">
      <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, transparent, #C9A940)' }} />
      <div className="w-1.5 h-1.5 rounded-full bg-[#C9A940]" />
      <div className="flex-1 h-px" style={{ background: 'linear-gradient(to left, transparent, #C9A940)' }} />
    </div>
  )
}

export default function DateSection() {
  const { t } = useLanguage()

  return (
    <section className="section-wrapper">
      <FadeIn>
        <h2 className="font-lavonia text-navy text-4xl sm:text-5xl mb-6 whitespace-pre-line leading-snug">
          {t.invitation.dear}
        </h2>
      </FadeIn>

      <FadeIn delay={100}>
        <div className="font-mono text-navy/75 text-sm sm:text-base tracking-wide leading-relaxed">
          <p>{t.invitation.text1}</p>
          <p className="mt-4">{t.invitation.text2}</p>
        </div>
      </FadeIn>

      <FadeIn delay={200} className="mt-10">
        <div className="inline-flex flex-col items-center gap-4">
          <DateRule />
          <span className="font-playfair text-navy text-2xl sm:text-3xl font-medium tracking-wide px-4">
            {t.invitation.dateDay}<sup className="text-sm sm:text-base">{t.invitation.dateSup}</sup>{t.invitation.dateRest}
          </span>
          <DateRule />
        </div>
      </FadeIn>
    </section>
  )
}
