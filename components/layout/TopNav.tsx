'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useUser } from '@/contexts/UserContext'

export default function TopNav() {
  const { mockUser, hydrated } = useUser()
  const pathname = usePathname()

  const navLinks = [
    { href: '/torneios', label: 'TORNEIOS' },
    { href: '/ligas', label: 'LIGAS' },
    { href: '/ranking', label: 'RANKING' },
    { href: '/mercado', label: 'MERCADO' },
  ]

  const lockedLinks = [
    { href: '/live-sync', label: 'LIVE SYNC' },
    { href: '/gaupoints', label: 'GAUPOINTS' },
  ]

  return (
    <header className="bg-surface-container/90 backdrop-blur-md sticky top-0 z-50 shadow-[0_10px_30px_-15px_rgba(70,148,235,0.1)]">
      <div className="flex justify-between items-center w-full px-6 py-4 max-w-[1920px] mx-auto">
        {/* Logo + Nav */}
        <div className="flex items-center gap-8">
          <Link href="/" className="text-2xl font-black italic tracking-tighter text-primary-container font-headline">
            FANTASY DA TRIBO
          </Link>
          <nav className="hidden md:flex gap-6 items-center">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-headline uppercase tracking-widest text-sm font-bold transition-colors ${
                  pathname === link.href
                    ? 'text-primary-container border-b-2 border-primary-container pb-1'
                    : 'text-on-surface-variant hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            ))}
            {lockedLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className="font-headline uppercase tracking-widest text-sm font-bold text-on-surface-variant hover:text-white transition-colors flex items-center gap-1.5"
              >
                {link.label}
                <span className="text-[8px] bg-tertiary text-on-tertiary px-1.5 py-0.5 rounded font-black leading-none">🔒</span>
              </Link>
            ))}
          </nav>
        </div>

        {/* User */}
        <div className="flex items-center gap-4">
          {hydrated ? (
            <div className="flex items-center gap-3 bg-surface-container-highest/40 px-3 py-1.5 rounded-full border border-outline-variant/10">
              <div className="text-right hidden sm:block">
                <p className="text-[10px] font-bold text-primary font-headline tracking-tighter">{mockUser.username}</p>
                <p className="text-[8px] text-on-surface-variant uppercase font-headline">Rank #{mockUser.rank}</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-primary-container flex items-center justify-center text-[12px] font-bold text-on-primary border-2 border-primary/20">
                {mockUser.avatar}
              </div>
            </div>
          ) : (
            <div className="w-8 h-8 rounded-full bg-surface-container-highest animate-pulse" />
          )}
        </div>
      </div>
    </header>
  )
}
