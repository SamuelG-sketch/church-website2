import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { Toaster } from 'react-hot-toast'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })

export const metadata: Metadata = {
  title: {
    default: 'Strong Tower of Zion Healing Center',
    template: '%s | Strong Tower of Zion',
  },
  description: 'Strong Tower of Zion Healing Center — serving Kira through healing ministry and a school for vulnerable children.',
  metadataBase: new URL('https://strongtowerofzion.org'),
  openGraph: {
    siteName: 'Strong Tower of Zion',
    images: ['/og.png'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og.png'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} scroll-smooth`}>
      <body className="bg-[#0a0f1e] text-white antialiased min-h-screen flex flex-col">
        <Toaster
          position="top-center"
          toastOptions={{
            style: { background: '#111827', color: '#fff', border: '1px solid #d4a843' },
          }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
