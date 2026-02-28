import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'SynapSleep — AI Sleep Environment & Health Tracking',
  description: 'Track your sleep environment, monitor health vitals, and receive personalized AI recommendations for better sleep.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-navy-900 text-gray-200 antialiased`}>
        {children}
      </body>
    </html>
  )
}
