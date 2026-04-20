'use client'

import { useUser } from '@/contexts/UserContext'
import {
  calculateBudgetUsed,
  getBudgetRemaining,
  getFilledSlots,
  getTeamWarnings,
  validateLineup,
} from '@/lib/fantasy-logic'
import LineupSlot from './LineupSlot'
import BudgetBar from '@/components/ui/BudgetBar'

export default function LineupPanel() {
  const { lineup } = useUser()

  const used = calculateBudgetUsed(lineup)
  const remaining = getBudgetRemaining(lineup)
  const filled = getFilledSlots(lineup)
  const warnings = getTeamWarnings(lineup)
  const { isValid } = validateLineup(lineup)

  return (
    <section className="bg-surface-container-low rounded-2xl overflow-hidden border border-outline-variant/10">
      {/* Header */}
      <div className="p-6 border-b border-outline-variant/10 flex justify-between items-center bg-surface-container/50">
        <h2 className="editorial-title text-xl font-black">MEU ELENCO</h2>
        <span className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full font-headline font-bold">
          {filled}/6 JOGADORES
        </span>
      </div>

      {/* Slots */}
      <div className="p-4 space-y-3">
        {lineup.map((slot, i) => (
          <LineupSlot key={`${slot.role}-${i}`} slot={slot} index={i} />
        ))}
      </div>

      {/* Footer */}
      <div className="p-6 bg-surface-container-lowest border-t border-outline-variant/10 space-y-4">
        <BudgetBar used={used} />
        <div className="flex justify-between items-center">
          <span className="editorial-title text-sm font-bold tracking-widest text-on-surface-variant">ORÇAMENTO RESTANTE:</span>
          <span className={`editorial-title text-2xl font-black ${remaining < 0 ? 'text-error' : 'text-primary'}`}>
            ${remaining.toLocaleString('pt-BR')}
          </span>
        </div>
        {warnings.map(w => (
          <div key={w} className="flex items-center gap-2 bg-tertiary/10 border border-tertiary/20 p-3 rounded-lg">
            <span className="material-symbols-outlined text-tertiary text-lg">warning</span>
            <span className="text-[10px] font-headline font-black uppercase text-tertiary tracking-tighter">{w}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
