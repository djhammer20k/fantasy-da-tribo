'use client'

import { useState } from 'react'
import { leagues } from '@/data/leagues'
import LeagueCard from '@/components/cards/LeagueCard'

type Filter = 'all' | 'official' | 'community' | 'private'

const filters: { label: string; value: Filter }[] = [
  { label: 'TODAS', value: 'all' },
  { label: 'OFICIAIS', value: 'official' },
  { label: 'COMUNIDADE', value: 'community' },
  { label: 'PRIVADAS', value: 'private' },
]

export default function LigasPage() {
  const [active, setActive] = useState<Filter>('all')

  const filtered = leagues.filter(l => {
    if (active === 'all') return true
    if (active === 'official') return l.isOfficial
    if (active === 'private') return l.isPrivate
    if (active === 'community') return !l.isOfficial && !l.isPrivate
    return true
  })

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-surface-container-lowest border-b border-outline-variant/10">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="editorial-title text-5xl md:text-6xl font-black text-white uppercase">
            LIGAS
          </h1>
          <p className="text-on-surface-variant font-label text-sm mt-2">
            Entre em uma liga e compete com a comunidade Gaules
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Filter tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-1">
          {filters.map(f => (
            <button
              key={f.value}
              onClick={() => setActive(f.value)}
              className={`px-5 py-2 rounded-lg text-[10px] font-headline font-black uppercase tracking-widest whitespace-nowrap transition-colors ${
                active === f.value
                  ? 'bg-primary-container text-on-primary'
                  : 'bg-surface-container-high text-on-surface-variant hover:text-white'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-24 text-on-surface-variant font-headline uppercase tracking-widest">
            Nenhuma liga encontrada
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(league => (
              <LeagueCard key={league.slug} league={league} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
