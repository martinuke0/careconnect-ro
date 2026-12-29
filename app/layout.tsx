import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'CareConnect RO',
  description: 'Matching familii cu îngrijitori verificați în România',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro">
      <body className="antialiased">{children}</body>
    </html>
  )
}
