import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Upskill Foundarly - Transform Your Future',
  description: 'Master technical, interpersonal & entrepreneurship skills with result-oriented programs',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
