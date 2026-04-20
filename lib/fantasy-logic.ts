import type { Player, PlayerRole } from '@/data/players'

export interface LineupSlot {
  role: PlayerRole
  player: Player | null
}

export interface ValidationResult {
  isValid: boolean
  errors: string[]
}

export const BUDGET_TOTAL = 50000
export const MAX_PLAYERS_PER_TEAM = 3

export function getRequiredRoles(): PlayerRole[] {
  return ['IGL', 'AWP', 'RIF', 'RIF', 'RIF', 'COACH']
}

export function createEmptyLineup(): LineupSlot[] {
  return getRequiredRoles().map(role => ({ role, player: null }))
}

export function calculateBudgetUsed(lineup: LineupSlot[]): number {
  return lineup.reduce((total, slot) => total + (slot.player?.price ?? 0), 0)
}

export function getBudgetRemaining(lineup: LineupSlot[]): number {
  return BUDGET_TOTAL - calculateBudgetUsed(lineup)
}

export function countPlayersByTeam(lineup: LineupSlot[]): Record<string, number> {
  const counts: Record<string, number> = {}
  for (const slot of lineup) {
    if (slot.player) {
      counts[slot.player.team] = (counts[slot.player.team] ?? 0) + 1
    }
  }
  return counts
}

export function getFilledSlots(lineup: LineupSlot[]): number {
  return lineup.filter(s => s.player !== null).length
}

export function isPlayerInLineup(player: Player, lineup: LineupSlot[]): boolean {
  return lineup.some(s => s.player?.id === player.id)
}

export function canAddPlayer(
  player: Player,
  lineup: LineupSlot[]
): { canAdd: boolean; reason?: string } {
  if (isPlayerInLineup(player, lineup)) {
    return { canAdd: false, reason: 'JÁ NO ELENCO' }
  }
  const hasOpenSlot = lineup.some(s => s.role === player.role && s.player === null)
  if (!hasOpenSlot) {
    return { canAdd: false, reason: 'SLOT OCUPADO' }
  }
  const teamCounts = countPlayersByTeam(lineup)
  const currentTeamCount = teamCounts[player.team] ?? 0
  if (currentTeamCount >= MAX_PLAYERS_PER_TEAM) {
    return { canAdd: false, reason: 'TIME CHEIO' }
  }
  const budgetRemaining = getBudgetRemaining(lineup)
  if (player.price > budgetRemaining) {
    return { canAdd: false, reason: 'SEM ORÇAMENTO' }
  }
  return { canAdd: true }
}

export function addPlayerToLineup(player: Player, lineup: LineupSlot[]): LineupSlot[] {
  const { canAdd } = canAddPlayer(player, lineup)
  if (!canAdd) return lineup
  const newLineup = [...lineup]
  const slotIndex = newLineup.findIndex(s => s.role === player.role && s.player === null)
  if (slotIndex !== -1) {
    newLineup[slotIndex] = { ...newLineup[slotIndex], player }
  }
  return newLineup
}

export function removePlayerFromLineup(playerId: string, lineup: LineupSlot[]): LineupSlot[] {
  return lineup.map(slot =>
    slot.player?.id === playerId ? { ...slot, player: null } : slot
  )
}

export function validateLineup(lineup: LineupSlot[]): ValidationResult {
  const errors: string[] = []
  const filled = getFilledSlots(lineup)
  if (filled < 6) {
    errors.push(`Faltam ${6 - filled} jogadores para completar o elenco`)
  }
  const budgetUsed = calculateBudgetUsed(lineup)
  if (budgetUsed > BUDGET_TOTAL) {
    errors.push(`Orçamento excedido em $${(budgetUsed - BUDGET_TOTAL).toLocaleString()}`)
  }
  const teamCounts = countPlayersByTeam(lineup)
  for (const [team, count] of Object.entries(teamCounts)) {
    if (count > MAX_PLAYERS_PER_TEAM) {
      errors.push(`Time ${team.toUpperCase()} com ${count} jogadores (máximo 3)`)
    }
  }
  return { isValid: errors.length === 0, errors }
}

export function formatCurrency(value: number): string {
  return `$${value.toLocaleString('pt-BR')}`
}

export function getBudgetPercentage(lineup: LineupSlot[]): number {
  return Math.min((calculateBudgetUsed(lineup) / BUDGET_TOTAL) * 100, 100)
}

export function getTeamWarnings(lineup: LineupSlot[]): string[] {
  const teamCounts = countPlayersByTeam(lineup)
  return Object.entries(teamCounts)
    .filter(([, count]) => count >= MAX_PLAYERS_PER_TEAM)
    .map(([team, count]) => `${team.toUpperCase()}: ${count}/3 MÁXIMO ATINGIDO`)
}
