import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PromptCost — Break Down AI Costs by Product Feature',
  description: 'Track AI API costs per product feature and user action. Identify expensive prompts and optimize your AI spending in real time.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="15a05ee3-0664-4ff6-bcb1-e2a86ac34956"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
