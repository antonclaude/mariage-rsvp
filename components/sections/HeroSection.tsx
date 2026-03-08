'use client'

import Image from 'next/image'
import FadeIn from '../ui/FadeIn'
import SparkleIcon from '../ui/SparkleIcon'
import { useLanguage } from '@/context/LanguageContext'

export default function HeroSection() {
  const { t } = useLanguage()

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-5 pt-16 pb-14 text-center">

      {/* Arc date + heart + big title */}
      <FadeIn delay={80}>
        {/* Curved date text */}
        <svg width="300" height="75" viewBox="0 5 300 70" className="mx-auto">
          <defs>
            <path id="hero-arc" d="M 10,72 A 250,250 0 0,1 290,72" />
          </defs>
          <text
            fill="#1B2A5E"
            fontFamily="'Playfair Display', Georgia, serif"
            fontSize="20"
            letterSpacing="5"
            fontWeight="500"
          >
            <textPath href="#hero-arc" startOffset="50%" textAnchor="middle">
              {t.hero.arcText1}<tspan fontSize="12" dy="-5">{t.hero.arcTextSup}</tspan><tspan dy="5">{t.hero.arcText2}</tspan>
            </textPath>
          </text>
        </svg>

        {/* Small heart */}
        <svg width="22" height="20" viewBox="0 0 22 20" className="mx-auto -mt-1 mb-5">
          <path
            d="M11 18 C11 18 1 11 1 5.5 C1 2.8 3 1 5.8 1.5 C7.4 2 9 3.8 11 6 C13 3.8 14.6 2 16.2 1.5 C19 1 21 2.8 21 5.5 C21 11 11 18 11 18Z"
            fill="#C45555"
          />
        </svg>

        {/* Big title */}
        <h1 className="font-playfair text-navy font-bold leading-none tracking-tight">
          <span className="block text-[8.5vw] sm:text-[8vw] md:text-[65px] lg:text-[78px]">
            {t.hero.title}
          </span>
          <span className="block text-[8.5vw] sm:text-[8vw] md:text-[65px] lg:text-[78px] -mt-2 sm:-mt-4">
            {t.hero.subtitle}
          </span>
        </h1>
      </FadeIn>

      {/* Description */}
      <FadeIn delay={200}>
        <p className="font-mono text-navy/70 text-sm sm:text-base mt-6 leading-relaxed tracking-wide max-w-xs sm:max-w-sm">
          {t.hero.desc1}
        </p>
      </FadeIn>

      {/* Polaroid + sparkle */}
      <FadeIn delay={300} className="mt-10 w-full flex justify-center">
        <div className="relative w-full max-w-[560px]">
          <SparkleIcon
            size={32}
            className="absolute -top-4 -right-10 animate-shimmer"
          />
          <SparkleIcon
            size={20}
            className="absolute top-8 -right-6 animate-shimmer"
            color="#e8c96a"
          />

          <div className="polaroid" style={{ transform: 'rotate(-4deg)' }}>
            <Image
              src="/demandeThailande.jpeg"
              alt="La demande en mariage"
              width={540}
              height={620}
              className="block w-full object-cover"
              priority
            />
            <p className="font-caveat italic text-navy text-center mt-2 text-xs">
              {t.hero.caption}
            </p>
          </div>
        </div>
      </FadeIn>
    </section>
  )
}
