'use client'

import { useState } from 'react'
import { events } from '@/data/events'
import TournamentCard from '@/components/cards/TournamentCard'

type Filter = 'all' | 'active' | 'upcoming' | 'ended'

const filters: { label: string; value: Filter }[] = [
  { label: 'TODOS', value: 'all' },
  { label: 'AO VIVO', value: 'active' },
  { label: 'EM BREVE', value: 'upcoming' },
  { label: 'ENCERRADOS', value: 'ended' },
]

export default function TorneiosPage() {
  const [active, setActive] = useState<Filter>('all')

  const filtered = active === 'all' ? events : events.filter(e => e.status === active)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-surface-container-lowest border-b border-outline-variant/10">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="editorial-title text-5xl md:text-6xl font-black text-white uppercase">
            TORNEIOS
          </h1>
          <p className="text-on-surface-variant font-label text-sm mt-2">
            Competições disponíveis para o Fantasy da Tribo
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
            Nenhum torneio encontrado
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(event => (
              <TournamentCard key={event.slug} event={event} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
