import type { Metadata, Viewport } from 'next'
import { Lora } from 'next/font/google'
import localFont from 'next/font/local'
import { LanguageProvider } from '@/context/LanguageContext'
import './globals.css'

const lora = Lora({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-lora',
  display: 'swap',
})

const lavonia = localFont({
  src: '../public/fonts/EDLavonia-Regular.ttf',
  variable: '--font-lavonia',
  display: 'swap',
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
}

export const metadata: Metadata = {
  title: 'Anton & Maya — 01·08·2026',
  description: 'Rejoignez-nous pour célébrer notre mariage au Domaine de Haute Bruyère',
  openGraph: {
    title: 'Anton & Maya — 01·08·2026',
    description: 'Rejoignez-nous pour célébrer notre mariage',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${lora.variable} ${lavonia.variable}`}>
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  )
}
