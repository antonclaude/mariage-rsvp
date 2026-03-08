'use client'

import { useLanguage } from '@/context/LanguageContext'

export default function LanguageToggle() {
  const { lang, setLang, t } = useLanguage()

  const toggle = () => setLang(lang === 'fr' ? 'en' : 'fr')

  return (
    <button
      onClick={toggle}
      aria-label="Switch language"
      className="fixed top-4 right-4 z-50 bg-white/80 backdrop-blur-sm border border-navy/10 rounded-full px-3 py-1.5 text-xs font-mono text-navy tracking-wider shadow-sm hover:shadow-md transition-all hover:border-navy/25"
    >
      {t.lang}
      <span className="text-navy/30 mx-1">|</span>
      {t.otherLang}
    </button>
  )
}
