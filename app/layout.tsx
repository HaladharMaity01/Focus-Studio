import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'
import GlobalShader from '@/components/global-shader'

export const metadata: Metadata = {
  title: 'Focus - Deep Work Sessions',
  description: 'Distraction-free focus sessions for deep work',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#faf8f5' },
    { media: '(prefers-color-scheme: dark)', color: '#1a1612' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-[#EFEFEF]" suppressHydrationWarning>
      <body className="antialiased bg-[#EFEFEF] min-h-screen relative overflow-x-hidden" style={{ margin: 0, padding: 0 }}>
        {/* Global Animated Shader Background */}
        <div 
          className="fixed inset-0 z-0 pointer-events-none w-full h-full"
          style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 0 }}
        >
          <GlobalShader />
        </div>
        
        {/* Main Content Container */}
        <div 
          className="relative z-10 min-h-screen w-full"
          style={{ position: 'relative', zIndex: 10, minHeight: '100vh', display: 'block' }}
        >
          {children}
        </div>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

