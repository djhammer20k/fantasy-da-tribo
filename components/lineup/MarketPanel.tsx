'use client'

import { useState } from 'react'
import { players } from '@/data/players'
import type { PlayerRole } from '@/data/players'
import PlayerCard from '@/components/cards/PlayerCard'

const roles: { label: string; value: PlayerRole | 'ALL' }[] = [
  { label: 'TODOS', value: 'ALL' },
  { label: 'IGL', value: 'IGL' },
  { label: 'AWP', value: 'AWP' },
  { label: 'RIFLER', value: 'RIF' },
  { label: 'COACH', value: 'COACH' },
]

export default function MarketPanel() {
  const [search, setSearch] = useState('')
  const [activeRole, setActiveRole] = useState<PlayerRole | 'ALL'>('ALL')

  const filtered = players.filter(p => {
    const matchSearch =
      search === '' ||
      p.nickname.toLowerCase().includes(search.toLowerCase()) ||
      p.teamName.toLowerCase().includes(search.toLowerCase())
    const matchRole = activeRole === 'ALL' || p.role === activeRole
    return matchSearch && matchRole
  })

  return (
    <section className="space-y-4">
      <div className="bg-surface-container-low p-5 rounded-2xl border border-outline-variant/10">
        {/* Search + Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-grow relative">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-xl">search</span>
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="BUSCAR JOGADOR OU TIME..."
              className="w-full bg-surface-container-lowest border-none rounded-xl pl-12 py-3 text-sm font-headline font-bold placeholder:text-outline/50 focus:ring-2 focus:ring-primary/50 transition-all uppercase tracking-widest outline-none text-on-surface"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 md:pb-0">
            {roles.map(r => (
              <button
                key={r.value}
                onClick={() => setActiveRole(r.value)}
                className={`px-4 py-2 rounded-lg text-[10px] font-headline font-black uppercase tracking-widest whitespace-nowrap transition-colors ${
                  activeRole === r.value
                    ? 'bg-primary-container text-on-primary'
                    : 'bg-surface-container-highest text-on-surface-variant hover:text-white'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>

        {/* Player Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-12 text-on-surface-variant font-headline uppercase tracking-widest">
            Nenhum jogador encontrado
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map(player => (
              <PlayerCard key={player.id} player={player} showLink />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
