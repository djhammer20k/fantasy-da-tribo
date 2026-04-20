'use client'

import type { LineupSlot as LineupSlotType } from '@/lib/fantasy-logic'
import { removePlayerFromLineup } from '@/lib/fantasy-logic'
import { useUser } from '@/contexts/UserContext'
import RoleBadge from '@/components/ui/RoleBadge'

interface LineupSlotProps {
  slot: LineupSlotType
  index: number
}

export default function LineupSlot({ slot, index }: LineupSlotProps) {
  const { setLineup } = useUser()

  const handleRemove = () => {
    if (slot.player) {
      setLineup(prev => removePlayerFromLineup(slot.player!.id, prev))
    }
  }

  if (slot.player) {
    return (
      <div className="flex items-center justify-between p-4 bg-surface-container rounded-xl group hover:bg-surface-container-high transition-all">
        <div className="flex items-center gap-4">
          <div className="relative shrink-0">
            <div className="w-12 h-12 bg-surface-container-lowest rounded-lg flex items-center justify-center">
              <span className="editorial-title text-lg font-black text-primary/40">
                {slot.player.nickname.slice(0, 2).toUpperCase()}
              </span>
            </div>
            <span className="absolute -bottom-1 -right-1 text-[7px] bg-primary-container text-on-primary font-black px-1 rounded uppercase">
              {slot.player.role}
            </span>
          </div>
          <div>
            <div className="text-[10px] text-on-surface-variant font-headline font-bold uppercase tracking-tighter">
              {slot.player.teamName}
            </div>
            <div className="font-headline font-bold text-white uppercase">{slot.player.nickname}</div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-[9px] text-on-surface-variant font-label">PREÇO</div>
            <div className="text-tertiary font-black font-headline">${slot.player.price.toLocaleString()}</div>
          </div>
          <button
            onClick={handleRemove}
            className="text-on-surface-variant hover:text-error transition-colors p-1"
            aria-label="Remover jogador"
          >
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-4 p-4 bg-surface-container-lowest border-2 border-dashed border-outline-variant/30 rounded-xl hover:border-primary/50 transition-all cursor-default">
      <div className="w-12 h-12 flex items-center justify-center bg-surface-container rounded-lg shrink-0">
        <span className="material-symbols-outlined text-outline-variant">add_circle</span>
      </div>
      <div>
        <div className="text-[9px] text-on-surface-variant font-headline font-black uppercase tracking-widest">
          {slot.role === 'RIF' ? 'RIFLER' : slot.role}
        </div>
        <div className="text-sm font-headline font-bold text-outline-variant">ADICIONAR JOGADOR</div>
      </div>
    </div>
  )
}
