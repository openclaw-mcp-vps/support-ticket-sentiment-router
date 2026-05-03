import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Support Ticket Sentiment Router',
  description: 'Route angry customer tickets to senior agents automatically with AI sentiment analysis.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="ab4ef138-11aa-4afe-b37d-6c3da3322d45"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
