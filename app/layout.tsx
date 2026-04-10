import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Clarify — Compare proposals. Book with confidence.',
  description: 'Stop comparing apples to oranges. Clarify normalizes vendor proposals so you can make a true side-by-side decision.',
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