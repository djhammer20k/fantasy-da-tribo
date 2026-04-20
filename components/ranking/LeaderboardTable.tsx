'use client'

import { useUser } from '@/contexts/UserContext'
import type { RankingEntry } from '@/data/rankings'

interface LeaderboardTableProps {
  entries: RankingEntry[]
}

export default function LeaderboardTable({ entries }: LeaderboardTableProps) {
  const { mockUser } = useUser()

  return (
    <div className="bg-surface-container-low rounded-2xl overflow-hidden border border-outline-variant/10">
      {/* Header */}
      <div className="grid grid-cols-[48px_1fr_80px_60px] gap-2 px-5 py-3 border-b border-outline-variant/10 bg-surface-container/50">
        <span className="text-[9px] font-headline font-black text-on-surface-variant uppercase tracking-widest">#</span>
        <span className="text-[9px] font-headline font-black text-on-surface-variant uppercase tracking-widest">JOGADOR</span>
        <span className="text-[9px] font-headline font-black text-on-surface-variant uppercase tracking-widest text-right">PONTOS</span>
        <span className="text-[9px] font-headline font-black text-on-surface-variant uppercase tracking-widest text-right">Δ</span>
      </div>

      {/* Rows */}
      <div className="divide-y divide-outline-variant/10">
        {entries.map(entry => {
          const isCurrentUser = entry.username === mockUser?.username
          return (
            <div
              key={entry.position}
              className={`grid grid-cols-[48px_1fr_80px_60px] gap-2 px-5 py-3 items-center transition-colors ${
                isCurrentUser
                  ? 'bg-primary/10 border-l-2 border-primary'
                  : 'hover:bg-surface-container'
              }`}
            >
              {/* Position */}
              <span className={`font-headline font-black text-sm ${
                entry.position <= 3
                  ? 'text-tertiary'
                  : isCurrentUser
                  ? 'text-primary'
                  : 'text-on-surface-variant'
              }`}>
                {entry.position}
              </span>

              {/* Username */}
              <div className="flex items-center gap-3 min-w-0">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-[10px] font-black font-headline ${
                  isCurrentUser
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-highest text-on-surface'
                }`}>
                  {entry.username.slice(0, 2).toUpperCase()}
                </div>
                <span className={`font-headline font-bold text-sm truncate uppercase ${
                  isCurrentUser ? 'text-primary' : 'text-white'
                }`}>
                  {entry.username}
                  {isCurrentUser && (
                    <span className="ml-2 text-[8px] bg-primary/20 text-primary px-1.5 py-0.5 rounded font-black tracking-widest">
                      VOCÊ
                    </span>
                  )}
                </span>
              </div>

              {/* Points */}
              <span className={`font-headline font-black text-sm text-right ${
                isCurrentUser ? 'text-primary' : 'text-on-surface'
              }`}>
                {entry.points}
              </span>

              {/* Delta */}
              <div className="text-right">
                {entry.delta === 0 ? (
                  <span className="text-on-surface-variant text-xs font-headline font-bold">—</span>
                ) : (
                  <span className={`text-xs font-headline font-black ${
                    entry.delta > 0 ? 'text-[#3fb950]' : 'text-error'
                  }`}>
                    {entry.delta > 0 ? `+${entry.delta}` : entry.delta}
                  </span>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
