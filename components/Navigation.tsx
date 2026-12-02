'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navItems = [
  { name: 'Index', path: '/' },
  { name: 'Work', path: '/past-work' },
  { name: 'About', path: '/about-me' },
  { name: 'Photography', path: '/photography' },
]

export default function Navigation() {
  const pathname = usePathname()

  return (
    <header className="fixed top-0 right-0 left-0 z-50 bg-canvas border-b border-white/[0.08]">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 h-16 flex items-center justify-between">
        {/* Left: Minimalist Identity */}
        <Link
          href="/"
          className="text-sm font-medium tracking-tight text-white hover:text-accent transition-colors"
        >
          Andrew Cen
        </Link>

        {/* Right: Clean Navigation Links */}
        <nav className="flex items-center gap-5 sm:gap-8">
          {navItems.map((item) => {
            const isActive =
              item.path === '/'
                ? pathname === '/'
                : pathname === item.path || pathname.startsWith(`${item.path}/`)

            return (
              <Link
                key={item.path}
                href={item.path}
                className={`text-xs tracking-wide transition-colors py-2 ${
                  item.path === '/' ? 'hidden sm:inline' : ''
                } ${
                  isActive
                    ? 'text-white font-medium'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {item.name}
              </Link>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
