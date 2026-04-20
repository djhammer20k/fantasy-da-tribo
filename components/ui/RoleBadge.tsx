import type { PlayerRole } from '@/data/players'

interface RoleBadgeProps {
  role: PlayerRole
  size?: 'sm' | 'md'
}

const roleConfig: Record<PlayerRole, { label: string; className: string }> = {
  IGL:   { label: 'IGL',   className: 'bg-primary-container text-on-primary' },
  AWP:   { label: 'AWP',   className: 'bg-tertiary text-on-tertiary' },
  RIF:   { label: 'RIF',   className: 'bg-[#3fb950] text-[#0a0e14]' },
  COACH: { label: 'COACH', className: 'bg-surface-container-highest text-on-surface-variant border border-outline-variant/40' },
}

export default function RoleBadge({ role, size = 'sm' }: RoleBadgeProps) {
  const config = roleConfig[role]
  return (
    <span
      className={`inline-flex items-center font-headline font-black uppercase tracking-wider rounded ${config.className} ${
        size === 'sm' ? 'text-[8px] px-1.5 py-0.5' : 'text-xs px-2 py-1'
      }`}
    >
      {config.label}
    </span>
  )
}
