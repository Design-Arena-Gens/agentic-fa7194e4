import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'EuroJackpot Analyzer Pro',
  description: 'Professionelle EuroJackpot Zahlenanalyse basierend auf statistischen Wahrscheinlichkeiten',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  )
}
