import Link from 'next/link'
import type { League } from '@/data/leagues'

interface LeagueCardProps {
  league: League
}

export default function LeagueCard({ league }: LeagueCardProps) {
  return (
    <div className={`bg-surface-container rounded-xl p-6 flex flex-col gap-4 hover:bg-surface-container-high transition-all border ${
      league.isOfficial ? 'border-tertiary/30' : 'border-transparent'
    }`}>
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <div className="flex items-center gap-2 mb-1">
            {league.isOfficial && (
              <span className="text-[9px] font-headline font-black text-tertiary bg-tertiary/10 border border-tertiary/20 px-2 py-0.5 rounded uppercase tracking-widest">
                ⭐ OFICIAL
              </span>
            )}
            {league.isPrivate && (
              <span className="text-[9px] font-headline font-black text-on-surface-variant bg-surface-container-highest px-2 py-0.5 rounded uppercase tracking-widest">
                🔒 PRIVADA
              </span>
            )}
          </div>
          <h3 className="editorial-title text-xl font-black text-white">{league.name}</h3>
          <p className="text-[10px] text-on-surface-variant font-label">por {league.creator}</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-headline font-black text-white">{league.members.toLocaleString()}</p>
          <p className="text-[9px] text-on-surface-variant font-label uppercase tracking-widest">MEMBROS</p>
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-on-surface-variant leading-relaxed line-clamp-2">{league.description}</p>

      {/* CTA */}
      <Link
        href={`/ligas/${league.slug}`}
        className="mt-auto w-full py-3 bg-surface-container-highest text-white font-headline font-black uppercase tracking-widest rounded-xl hover:bg-primary-container transition-colors text-center block text-sm"
      >
        VER LIGA
      </Link>
    </div>
  )
}
