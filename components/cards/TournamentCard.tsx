import Link from 'next/link'
import type { Event } from '@/data/events'
import StatusBadge from '@/components/ui/StatusBadge'

interface TournamentCardProps {
  event: Event
}

export default function TournamentCard({ event }: TournamentCardProps) {
  const isEnded = event.status === 'ended'

  return (
    <div className={`group bg-surface-container rounded-xl overflow-hidden flex flex-col transition-all hover:bg-surface-container-high ${isEnded ? 'opacity-60' : ''}`}>
      {/* Header image placeholder */}
      <div className="h-40 relative overflow-hidden bg-gradient-to-br from-surface-container-high to-surface-container-lowest flex items-center justify-center">
        <span className="editorial-title text-5xl font-black text-primary/10 select-none">{event.organizer}</span>
        <div className="absolute inset-0 bg-gradient-to-t from-surface-container to-transparent opacity-60" />
        <div className="absolute top-4 right-4">
          <StatusBadge status={event.marketStatus} />
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        <div className="mb-4">
          <h3 className="editorial-title text-2xl font-black text-white italic">{event.name}</h3>
          <p className="text-xs text-on-surface-variant font-headline tracking-widest uppercase">{event.organizer}</p>
        </div>

        <div className="grid grid-cols-2 gap-4 py-4 border-t border-b border-white/5 my-4">
          <div>
            <p className="text-[10px] text-on-surface-variant font-headline uppercase tracking-widest mb-1">PREMIAÇÃO</p>
            <p className="text-lg font-headline font-bold text-tertiary">{event.prize}</p>
          </div>
          <div>
            <p className="text-[10px] text-on-surface-variant font-headline uppercase tracking-widest mb-1">TIMES</p>
            <p className="text-lg font-headline font-bold text-white">{event.teams.length} EQUIPES</p>
          </div>
          {event.participants > 0 && (
            <div>
              <p className="text-[10px] text-on-surface-variant font-headline uppercase tracking-widest mb-1">PARTICIPANTES</p>
              <p className="text-lg font-headline font-bold text-white">{event.participants.toLocaleString()}</p>
            </div>
          )}
          <div>
            <p className="text-[10px] text-on-surface-variant font-headline uppercase tracking-widest mb-1">RODADAS</p>
            <p className="text-lg font-headline font-bold text-white">{event.currentRound}/{event.totalRounds}</p>
          </div>
        </div>

        <Link
          href={`/torneios/${event.slug}`}
          className="mt-auto w-full py-3 bg-surface-container-highest text-white font-headline font-black uppercase tracking-widest rounded-xl hover:bg-primary-container transition-colors text-center block group-hover:bg-primary-container"
        >
          VER DETALHES
        </Link>
      </div>
    </div>
  )
}
