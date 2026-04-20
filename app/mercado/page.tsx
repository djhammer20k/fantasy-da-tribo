'use client'

import { useState } from 'react'
import { players } from '@/data/players'
import type { PlayerRole } from '@/data/players'
import Link from 'next/link'
import RoleBadge from '@/components/ui/RoleBadge'
import { useUser } from '@/contexts/UserContext'
import { canAddPlayer, addPlayerToLineup, isPlayerInLineup } from '@/lib/fantasy-logic'

const roles: { label: string; value: PlayerRole | 'ALL' }[] = [
  { label: 'TODOS', value: 'ALL' },
  { label: 'IGL', value: 'IGL' },
  { label: 'AWP', value: 'AWP' },
  { label: 'RIFLER', value: 'RIF' },
  { label: 'COACH', value: 'COACH' },
]

type SortKey = 'price' | 'rating' | 'kd' | 'hs' | 'adr'

export default function MercadoPage() {
  const { lineup, setLineup } = useUser()
  const [search, setSearch] = useState('')
  const [activeRole, setActiveRole] = useState<PlayerRole | 'ALL'>('ALL')
  const [sortBy, setSortBy] = useState<SortKey>('rating')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc')

  const handleSort = (key: SortKey) => {
    if (sortBy === key) {
      setSortDir(d => d === 'desc' ? 'asc' : 'desc')
    } else {
      setSortBy(key)
      setSortDir('desc')
    }
  }

  const filtered = players
    .filter(p => {
      const matchSearch =
        search === '' ||
        p.nickname.toLowerCase().includes(search.toLowerCase()) ||
        p.teamName.toLowerCase().includes(search.toLowerCase())
      const matchRole = activeRole === 'ALL' || p.role === activeRole
      return matchSearch && matchRole
    })
    .sort((a, b) => {
      const mult = sortDir === 'desc' ? -1 : 1
      return (a[sortBy] - b[sortBy]) * mult
    })

  const SortHeader = ({ label, field }: { label: string; field: SortKey }) => (
    <button
      onClick={() => handleSort(field)}
      className="flex items-center gap-1 text-[9px] font-headline font-black text-on-surface-variant uppercase tracking-widest hover:text-white transition-colors"
    >
      {label}
      {sortBy === field && (
        <span className="material-symbols-outlined text-xs text-primary">
          {sortDir === 'desc' ? 'arrow_downward' : 'arrow_upward'}
        </span>
      )}
    </button>
  )

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-surface-container-lowest border-b border-outline-variant/10">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="editorial-title text-5xl md:text-6xl font-black text-white uppercase">
            MERCADO
          </h1>
          <p className="text-on-surface-variant font-label text-sm mt-2">
            {players.length} jogadores disponíveis
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Search + Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-grow relative">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-xl">search</span>
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="BUSCAR JOGADOR OU TIME..."
              className="w-full bg-surface-container-low border border-outline-variant/10 rounded-xl pl-12 py-3 text-sm font-headline font-bold placeholder:text-outline/50 focus:ring-2 focus:ring-primary/50 transition-all uppercase tracking-widest outline-none text-on-surface"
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
                    : 'bg-surface-container-high text-on-surface-variant hover:text-white'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="bg-surface-container-low rounded-2xl overflow-hidden border border-outline-variant/10">
          {/* Header Row */}
          <div className="grid grid-cols-[1fr_60px_80px_60px_60px_60px_80px_120px] gap-2 px-5 py-3 border-b border-outline-variant/10 bg-surface-container/50">
            <span className="text-[9px] font-headline font-black text-on-surface-variant uppercase tracking-widest">JOGADOR</span>
            <span className="text-[9px] font-headline font-black text-on-surface-variant uppercase tracking-widest text-center">ROLE</span>
            <div className="text-right"><SortHeader label="RATING" field="rating" /></div>
            <div className="text-right"><SortHeader label="K/D" field="kd" /></div>
            <div className="text-right"><SortHeader label="HS%" field="hs" /></div>
            <div className="text-right"><SortHeader label="ADR" field="adr" /></div>
            <div className="text-right"><SortHeader label="PREÇO" field="price" /></div>
            <span className="text-[9px] font-headline font-black text-on-surface-variant uppercase tracking-widest text-right">AÇÃO</span>
          </div>

          {/* Rows */}
          {filtered.length === 0 ? (
            <div className="text-center py-16 text-on-surface-variant font-headline uppercase tracking-widest">
              Nenhum jogador encontrado
            </div>
          ) : (
            <div className="divide-y divide-outline-variant/10">
              {filtered.map(player => {
                const inLineup = isPlayerInLineup(player, lineup)
                const { canAdd, reason } = canAddPlayer(player, lineup)
                const disabled = inLineup || !canAdd

                return (
                  <div
                    key={player.id}
                    className="grid grid-cols-[1fr_60px_80px_60px_60px_60px_80px_120px] gap-2 px-5 py-3 items-center hover:bg-surface-container transition-colors"
                  >
                    <Link href={`/jogadores/${player.slug}`} className="flex items-center gap-3 min-w-0 group">
                      <div className="w-9 h-9 bg-surface-container-highest rounded-lg flex items-center justify-center shrink-0">
                        <span className="text-[10px] font-headline font-black text-primary/60">
                          {player.nickname.slice(0, 2).toUpperCase()}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <div className="font-headline font-bold text-sm text-white uppercase truncate group-hover:text-primary transition-colors">{player.nickname}</div>
                        <div className="text-[10px] text-on-surface-variant font-label truncate">{player.teamName}</div>
                      </div>
                    </Link>
                    <div className="flex justify-center">
                      <RoleBadge role={player.role} />
                    </div>
                    <span className={`font-headline font-black text-sm text-right ${
                      player.rating >= 1.2 ? 'text-[#3fb950]' : player.rating >= 1.0 ? 'text-tertiary' : 'text-error'
                    }`}>{player.rating.toFixed(2)}</span>
                    <span className="font-headline font-bold text-sm text-on-surface text-right">{player.kd.toFixed(2)}</span>
                    <span className="font-headline font-bold text-sm text-on-surface text-right">{player.hs}%</span>
                    <span className="font-headline font-bold text-sm text-on-surface text-right">{player.adr}</span>
                    <span className="font-headline font-black text-sm text-tertiary text-right">${player.price.toLocaleString()}</span>
                    <div className="text-right">
                      {inLineup ? (
                        <span className="text-[9px] font-headline font-black text-[#3fb950] uppercase tracking-widest">NO ELENCO</span>
                      ) : (
                        <button
                          disabled={disabled}
                          onClick={() => !disabled && setLineup(prev => addPlayerToLineup(player, prev))}
                          className={`px-3 py-1.5 rounded-lg text-[9px] font-headline font-black uppercase tracking-widest transition-colors ${
                            disabled
                              ? 'bg-surface-container-highest text-on-surface-variant cursor-not-allowed opacity-50'
                              : 'bg-primary/20 text-primary hover:bg-primary hover:text-on-primary'
                          }`}
                        >
                          {disabled ? (reason ?? 'CHEIO') : 'ADICIONAR'}
                        </button>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        <p className="text-center text-on-surface-variant font-label text-xs mt-4">
          Exibindo {filtered.length} de {players.length} jogadores
        </p>
      </div>
    </div>
  )
}
