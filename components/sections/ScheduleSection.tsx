'use client'

import FadeIn from '../ui/FadeIn'
import SparkleIcon from '../ui/SparkleIcon'
import { useLanguage } from '@/context/LanguageContext'

export default function ScheduleSection() {
  const { t } = useLanguage()

  return (
    <section className="section-wrapper !pt-0">
      <FadeIn>
        <h2 className="font-playfair text-navy text-3xl sm:text-4xl font-semibold mb-12">
          {t.schedule.title}
        </h2>
      </FadeIn>

      <div className="space-y-10">
        {t.schedule.items.map((item, i) => (
          <FadeIn key={i} delay={i * 120}>
            <div className="flex items-start gap-5 sm:gap-8 text-left">
              {/* Time */}
              <div className="flex-shrink-0 w-16 sm:w-20 text-right">
                {item.time && (
                  <span className="font-mono text-navy text-base sm:text-lg font-medium tracking-wide">
                    {item.time}
                  </span>
                )}
              </div>

              {/* Sparkle */}
              <div className="flex-shrink-0 mt-0.5">
                <SparkleIcon size={26} className="animate-shimmer" />
              </div>

              {/* Content */}
              <div className="flex-1">
                <h3 className="font-playfair text-navy text-xl sm:text-2xl font-semibold mb-1">
                  {item.title}
                </h3>
                {item.desc && (
                  <p className="font-mono text-navy/60 text-sm tracking-wide leading-relaxed">
                    {item.desc}
                  </p>
                )}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>

      <FadeIn delay={600}>
        <p className="font-mono text-navy/40 text-xs tracking-wide leading-relaxed mt-10 italic">
          {t.schedule.note}
        </p>
      </FadeIn>
    </section>
  )
}
