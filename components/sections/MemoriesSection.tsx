'use client'

import Image from 'next/image'
import FadeIn from '../ui/FadeIn'
import { HeartSketch } from '../ui/HeartSVG'
import { useLanguage } from '@/context/LanguageContext'

export default function MemoriesSection() {
  const { t } = useLanguage()

  return (
    <section className="section-wrapper pb-24">
      <FadeIn>
        <p className="font-mono text-navy/40 text-xs tracking-widest uppercase mb-10">
          {t.memories.title}
        </p>
      </FadeIn>

      {/* Two childhood polaroids — side by side on sm+, stacked on mobile */}
      <FadeIn>
        <div className="flex flex-row items-end justify-center gap-6">
          <div className="polaroid w-[42vw] max-w-[200px] relative" style={{ transform: 'rotate(-6deg)' }}>
            <Image
              src="/antonpetit.jpeg"
              alt="Anton enfant"
              width={200}
              height={287}
              className="block w-full object-cover"
            />
            <p className="font-lavonia text-navy text-lg absolute bottom-0 left-0 right-0 h-[48px] flex items-center justify-center">
              {t.memories.name1}
            </p>
          </div>
          <div className="polaroid w-[42vw] max-w-[200px] relative" style={{ transform: 'rotate(5deg)' }}>
            <Image
              src="/mayapetit.jpeg"
              alt="Maya enfant"
              width={886}
              height={1314}
              className="block w-full object-cover"
            />
            <p className="font-lavonia text-navy text-lg absolute bottom-0 left-0 right-0 h-[48px] flex items-center justify-center">
              {t.memories.name2}
            </p>
          </div>
        </div>
      </FadeIn>

      {/* Names equation */}
      <FadeIn delay={200} className="mt-12">
        <div className="flex flex-col items-center gap-1">
          <p className="font-playfair text-navy text-4xl sm:text-5xl font-semibold">{t.memories.name1}</p>
          <p className="font-playfair text-navy text-3xl sm:text-4xl font-normal">+</p>
          <p className="font-playfair text-navy text-4xl sm:text-5xl font-semibold">{t.memories.name2}</p>
          <p className="font-playfair text-navy text-3xl sm:text-4xl font-normal">=</p>
          <HeartSketch size={72} className="mx-auto" />
        </div>
      </FadeIn>
    </section>
  )
}
