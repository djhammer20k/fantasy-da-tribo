'use client'

import type { Player } from '@/data/players'
import RoleBadge from '@/components/ui/RoleBadge'
import { canAddPlayer, isPlayerInLineup } from '@/lib/fantasy-logic'
import { useUser } from '@/contexts/UserContext'
import { addPlayerToLineup } from '@/lib/fantasy-logic'
import Link from 'next/link'

interface PlayerCardProps {
  player: Player
  showLink?: boolean
}

export default function PlayerCard({ player, showLink = false }: PlayerCardProps) {
  const { lineup, setLineup } = useUser()

  const inLineup = isPlayerInLineup(player, lineup)
  const { canAdd, reason } = canAddPlayer(player, lineup)

  const handleAdd = () => {
    if (canAdd) {
      setLineup(prev => addPlayerToLineup(player, prev))
    }
  }

  const ratingColor =
    player.rating >= 1.2 ? 'text-[#3fb950]' :
    player.rating >= 1.0 ? 'text-tertiary' :
    'text-error'

  return (
    <div className={`bg-surface-container p-4 rounded-2xl relative overflow-hidden group transition-all border ${
      inLineup ? 'border-primary-container/30' : 'border-transparent hover:border-primary/20 hover:bg-surface-container-high'
    }`}>
      {inLineup && (
        <div className="absolute top-2 right-2 flex items-center gap-1 text-[8px] bg-primary-container text-on-primary px-2 py-0.5 rounded-full font-headline font-black uppercase">
          <span className="material-symbols-outlined text-[10px]">check</span> ADICIONADO
        </div>
      )}

      <div className="flex items-start gap-4">
        {/* Avatar */}
        <div className="w-20 h-20 bg-surface-container-lowest rounded-xl overflow-hidden flex items-center justify-center shrink-0">
          <span className="editorial-title text-3xl font-black text-primary/30">
            {player.nickname.slice(0, 2).toUpperCase()}
          </span>
        </div>

        {/* Info */}
        <div className="flex-grow min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <RoleBadge role={player.role} />
            <span className="text-[10px] font-black text-primary uppercase tracking-tighter">{player.teamName}</span>
          </div>
          {showLink ? (
            <Link href={`/jogadores/${player.slug}`} className="editorial-title text-xl font-black italic hover:text-primary transition-colors block truncate">
              {player.nickname}
            </Link>
          ) : (
            <h3 className="editorial-title text-xl font-black italic truncate">{player.nickname}</h3>
          )}
          <div className="grid grid-cols-3 gap-2 mt-2">
            <div>
              <div className="text-[8px] text-on-surface-variant font-bold">RATING</div>
              <div className={`text-xs font-black ${ratingColor}`}>{player.rating || '—'}</div>
            </div>
            <div>
              <div className="text-[8px] text-on-surface-variant font-bold">K/D</div>
              <div className="text-xs font-black">{player.kd || '—'}</div>
            </div>
            <div>
              <div className="text-[8px] text-on-surface-variant font-bold">HS%</div>
              <div className="text-xs font-black">{player.hs ? `${player.hs}%` : '—'}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-outline-variant/10 flex justify-between items-center">
        <span className="text-lg font-black text-tertiary">${player.price.toLocaleString()}</span>
        {inLineup ? (
          <button className="bg-surface-container-highest text-on-surface-variant px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest cursor-default">
            NO ELENCO
          </button>
        ) : canAdd ? (
          <button
            onClick={handleAdd}
            className="bg-gradient-to-b from-primary-container to-[#396fad] text-white px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-transform"
          >
            ADICIONAR
          </button>
        ) : (
          <button
            disabled
            className="bg-surface-container-highest text-outline px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest cursor-not-allowed opacity-60"
          >
            {reason ?? 'INDISPONÍVEL'}
          </button>
        )}
      </div>
    </div>
  )
}
