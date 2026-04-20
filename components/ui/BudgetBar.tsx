interface BudgetBarProps {
  used: number
  total?: number
}

export default function BudgetBar({ used, total = 50000 }: BudgetBarProps) {
  const pct = Math.min((used / total) * 100, 100)
  const barColor =
    pct > 100 ? 'bg-error' :
    pct >= 80 ? 'bg-[#d29922]' :
    'bg-primary-container'

  return (
    <div className="w-full">
      <div className="flex justify-between text-[10px] font-headline font-bold uppercase tracking-widest mb-2">
        <span className="text-on-surface-variant">ORÇAMENTO GASTO</span>
        <span className="text-primary">
          ${used.toLocaleString('pt-BR')} / ${total.toLocaleString('pt-BR')}
        </span>
      </div>
      <div className="h-2 w-full bg-surface-container-lowest rounded-full overflow-hidden">
        <div
          className={`h-full ${barColor} transition-all duration-300 rounded-full`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
