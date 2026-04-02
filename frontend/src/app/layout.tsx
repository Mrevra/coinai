import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'COINAI - AI Crypto Portfolio Manager',
  description: 'AI-powered crypto portfolio manager focused on risk management.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-slate-950 text-slate-50 min-h-screen flex flex-col`}>
        <nav className="border-b border-slate-800 p-4">
          <div className="container mx-auto flex justify-between items-center">
            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
              COINAI
            </h1>
            <div className="space-x-4">
              <span className="text-sm text-slate-400">Dashboard</span>
              <span className="text-sm text-slate-400">Settings</span>
            </div>
          </div>
        </nav>
        <main className="flex-grow container mx-auto p-4 py-8">
          {children}
        </main>
      </body>
    </html>
  )
}
