'use client'

import { useState, useCallback } from 'react'
import { useLanguage } from '@/context/LanguageContext'
import LoadingScreen from '@/components/LoadingScreen'
import LanguageToggle from '@/components/LanguageToggle'
import HeroSection from '@/components/sections/HeroSection'
import DateSection from '@/components/sections/DateSection'
import ScheduleSection from '@/components/sections/ScheduleSection'
import VenueSection from '@/components/sections/VenueSection'
import DressCodeSection from '@/components/sections/DressCodeSection'
import GiftsSection from '@/components/sections/GiftsSection'
import RSVPSection from '@/components/sections/RSVPSection'
import ContactSection from '@/components/sections/ContactSection'
import ClosingSection from '@/components/sections/ClosingSection'
import MemoriesSection from '@/components/sections/MemoriesSection'

export default function Home() {
  const [loaded, setLoaded] = useState(false)
  const { t } = useLanguage()

  const handleLoadingDone = useCallback(() => {
    setLoaded(true)
  }, [])

  return (
    <>
      {!loaded && <LoadingScreen onDone={handleLoadingDone} />}

      <main
        style={{
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.6s ease',
        }}
      >
        {/* Language toggle — fixed top-right */}
        <LanguageToggle />

        {/* Credits — fixed top-right, below language toggle */}
        <p className="fixed top-14 right-4 text-[10px] text-gray-400 pointer-events-none z-50 text-right leading-tight whitespace-pre-line">
          {t.credits}
        </p>

        {/* ── Sections in order ── */}
        <MemoriesSection />

        <hr className="border-navy/8 mx-auto max-w-xs" />

        <HeroSection />

        <hr className="border-navy/8 mx-auto max-w-xs" />

        <DateSection />

        <ScheduleSection />

        <hr className="border-navy/8 mx-auto max-w-xs" />

        <VenueSection />

        <hr className="border-navy/8 mx-auto max-w-xs" />

        <DressCodeSection />

        <hr className="border-navy/8 mx-auto max-w-xs" />

        <GiftsSection />

        <hr className="border-navy/8 mx-auto max-w-xs" />

        <RSVPSection />

        <hr className="border-navy/8 mx-auto max-w-xs" />

        <ContactSection />

        <hr className="border-navy/8 mx-auto max-w-xs" />

        <ClosingSection />
      </main>
    </>
  )
}
