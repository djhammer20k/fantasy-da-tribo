import type { MarketStatus } from '@/data/events'

interface StatusBadgeProps {
  status: MarketStatus | 'active' | 'upcoming' | 'ended'
}

const statusConfig = {
  open:     { label: 'MERCADO ABERTO', dotClass: 'bg-[#3fb950]', textClass: 'text-[#3fb950]', borderClass: 'border-[#3fb950]/30' },
  locked:   { label: 'EM BREVE',       dotClass: 'bg-tertiary',  textClass: 'text-tertiary',  borderClass: 'border-tertiary/30' },
  closed:   { label: 'ENCERRADO',      dotClass: 'bg-error',     textClass: 'text-error',     borderClass: 'border-error/30' },
  active:   { label: 'ATIVO',          dotClass: 'bg-[#3fb950]', textClass: 'text-[#3fb950]', borderClass: 'border-[#3fb950]/30' },
  upcoming: { label: 'EM BREVE',       dotClass: 'bg-tertiary',  textClass: 'text-tertiary',  borderClass: 'border-tertiary/30' },
  ended:    { label: 'ENCERRADO',      dotClass: 'bg-error',     textClass: 'text-error',     borderClass: 'border-error/30' },
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status] ?? statusConfig.ended
  return (
    <span className={`inline-flex items-center gap-1.5 border ${config.borderClass} rounded-full px-3 py-1`}>
      <span className={`w-1.5 h-1.5 rounded-full ${config.dotClass}`} />
      <span className={`text-[10px] font-headline font-black uppercase tracking-widest ${config.textClass}`}>
        {config.label}
      </span>
    </span>
  )
}
