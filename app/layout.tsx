import type { Metadata } from 'next'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import PreviewPauseWrapper from '@/components/PreviewPauseWrapper'

export const metadata: Metadata = {
  title: 'Andrew Cen — Product Designer (Systems & AI)',
  description: 'Toronto-based Product Designer (MASc Systems Design Engineering, UWaterloo) specializing in AI in-house products, complex financial systems, and scalable design architecture.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-[#090B0D] text-[#ECECEC] antialiased selection:bg-[#D4FF00] selection:text-black" suppressHydrationWarning>
        <PreviewPauseWrapper>
          <Navigation />
          {children}
          <Footer />
        </PreviewPauseWrapper>
      </body>
    </html>
  )
}
