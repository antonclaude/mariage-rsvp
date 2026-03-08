'use client'

import FadeIn from '../ui/FadeIn'
import { useLanguage } from '@/context/LanguageContext'

function PaperPlaneIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="inline-block ml-2 opacity-40">
      <path
        d="M3 14 L25 4 L17 24 L13 16 Z"
        stroke="#2B3A6B"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13 16 L25 4"
        stroke="#2B3A6B"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default function ContactSection() {
  const { t } = useLanguage()

  return (
    <section className="section-wrapper">
      <FadeIn>
        <h2 className="font-playfair text-navy text-3xl sm:text-4xl font-semibold mb-6 flex items-center justify-center">
          {t.contact.title}
          <PaperPlaneIcon />
        </h2>
      </FadeIn>

      <FadeIn delay={100}>
        <p className="font-mono text-navy/70 text-sm sm:text-base tracking-wide leading-relaxed max-w-sm mx-auto">
          {t.contact.text}
        </p>
      </FadeIn>

      <FadeIn delay={200} className="mt-6">
        <p className="font-lavonia text-navy text-2xl mb-3">{t.contact.name}</p>
        <a
          href={`mailto:${t.contact.email}`}
          className="font-mono text-navy/70 text-sm tracking-wide hover:opacity-60 transition-opacity"
        >
          {t.contact.email}
        </a>
      </FadeIn>
    </section>
  )
}
