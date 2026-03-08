'use client'

import { useEffect, useState } from 'react'
import { HeartDuo } from './ui/HeartSVG'
import { useLanguage } from '@/context/LanguageContext'

const HEART_PATH = "M18 28 C18 28 2 19 2 10 C2 5 6 2 11 3 C14 3.5 16 6 18 9 C20 6 22 3.5 25 3 C30 2 34 5 34 10 C34 19 18 28 18 28Z"

const rainbowHearts = [
  { color: '#5B8DEF', size: 26, x: -70, y: -30, rotate: -20, delay: '0s' },
  { color: '#4CAF82', size: 16, x: -50, y: 30,  rotate: 15,  delay: '0.2s' },
  { color: '#F5C842', size: 36, x: -20, y: 58,  rotate: -10, delay: '0.4s' },
  { color: '#F5A623', size: 14, x: 28,  y: 65,  rotate: 20,  delay: '0.6s' },
  { color: '#E05555', size: 20, x: 62,  y: 30,  rotate: -15, delay: '0.1s' },
  { color: '#F48FB1', size: 30, x: 68,  y: -25, rotate: 10,  delay: '0.3s' },
  { color: '#9B59B6', size: 12, x: 30,  y: -58, rotate: -25, delay: '0.5s' },
]

export default function LoadingScreen({ onDone }: { onDone: () => void }) {
  const { t } = useLanguage()
  const [fading, setFading] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setFading(true), 2200)
    const doneTimer = setTimeout(() => onDone(), 3000)
    return () => {
      clearTimeout(timer)
      clearTimeout(doneTimer)
    }
  }, [onDone])

  return (
    <div
      className="loading-overlay"
      style={{
        transition: 'opacity 0.8s ease',
        opacity: fading ? 0 : 1,
        pointerEvents: fading ? 'none' : 'all',
      }}
    >
      <div className="relative flex items-center justify-center" style={{ width: 160, height: 160 }}>
        {rainbowHearts.map((h, i) => (
          <svg
            key={i}
            width={h.size}
            height={h.size}
            viewBox="0 0 36 33"
            fill="none"
            className="absolute"
            style={{
              transform: `translate(${h.x}px, ${h.y}px) rotate(${h.rotate}deg)`,
              animation: `heartbeat 1.6s ease-in-out infinite ${h.delay}`,
            }}
          >
            <path d={HEART_PATH} fill={h.color} />
          </svg>
        ))}
        <HeartDuo />
      </div>
      <div
        className="font-mono text-navy text-sm flex flex-col items-center gap-1"
        style={{ letterSpacing: '0.18em' }}
      >
        <p className="tracking-widest">{t.loading.text}</p>
        <p className="tracking-widest" dir="rtl">كنتزوجو</p>
        <p className="tracking-widest">Венчамо се</p>
        <p className="tracking-widest">We&apos;re getting married</p>
      </div>
    </div>
  )
}
