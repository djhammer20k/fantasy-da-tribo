import { events } from '@/data/events'
import { players } from '@/data/players'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import StatusBadge from '@/components/ui/StatusBadge'
import CountdownTimer from '@/components/ui/CountdownTimer'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  return events.map(e => ({ slug: e.slug }))
}

export default function TournamentDetailPage({ params }: Props) {
  const event = events.find(e => e.slug === params.slug)
  if (!event) notFound()

  const isOpen = event.marketStatus === 'open'
  const topPlayers = players.slice(0, 10)

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <div className="bg-surface-container-lowest border-b border-outline-variant/10">
        <div className="max-w-7xl mx-auto px-4 py-10">
          <div className="flex items-start justify-between flex-wrap gap-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <Link href="/torneios" className="text-on-surface-variant hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-sm">arrow_back</span>
                </Link>
                <StatusBadge status={event.status} />
              </div>
              <h1 className="editorial-title text-4xl md:text-6xl font-black text-white uppercase mb-2">
                {event.name}
              </h1>
              <div className="flex items-center gap-6 text-sm text-on-surface-variant font-label">
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">calendar_month</span>
                  {event.startDate} → {event.endDate}
                </span>
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">group</span>
                  {event.teams.length} times
                </span>
                <span className="flex items-center gap-1 text-tertiary font-bold">
                  <span className="material-symbols-outlined text-sm">emoji_events</span>
                  {event.prize}
                </span>
              </div>
            </div>
            {isOpen && (
              <div className="flex flex-col items-end gap-4">
                <div className="text-right">
                  <p className="text-[9px] text-on-surface-variant font-headline font-black uppercase tracking-widest mb-1">MERCADO FECHA EM</p>
                  <CountdownTimer initialSeconds={4473} />
                </div>
                <Link
                  href={`/lineup/${event.slug}`}
                  className="inline-flex items-center gap-2 bg-primary text-on-primary px-6 py-3 rounded-xl font-headline font-black uppercase tracking-widest text-sm hover:bg-primary/90 transition-all"
                >
                  <span className="material-symbols-outlined text-lg">add_circle</span>
                  MONTAR ELENCO
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main: Top Players */}
          <div className="lg:col-span-2">
            <h2 className="editorial-title text-2xl font-black text-white uppercase mb-6">
              JOGADORES EM DESTAQUE
            </h2>
            <div className="bg-surface-container-low rounded-2xl overflow-hidden border border-outline-variant/10">
              <div className="grid grid-cols-[1fr_80px_60px_60px_60px] gap-2 px-5 py-3 border-b border-outline-variant/10 bg-surface-container/50">
                <span className="text-[9px] font-headline font-black text-on-surface-variant uppercase tracking-widest">JOGADOR</span>
                <span className="text-[9px] font-headline font-black text-on-surface-variant uppercase tracking-widest text-right">RATING</span>
                <span className="text-[9px] font-headline font-black text-on-surface-variant uppercase tracking-widest text-right">K/D</span>
                <span className="text-[9px] font-headline font-black text-on-surface-variant uppercase tracking-widest text-right">HS%</span>
                <span className="text-[9px] font-headline font-black text-on-surface-variant uppercase tracking-widest text-right">PREÇO</span>
              </div>
              <div className="divide-y divide-outline-variant/10">
                {topPlayers.map(player => (
                  <Link
                    key={player.id}
                    href={`/jogadores/${player.slug}`}
                    className="grid grid-cols-[1fr_80px_60px_60px_60px] gap-2 px-5 py-3 items-center hover:bg-surface-container transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-8 h-8 bg-surface-container-highest rounded-lg flex items-center justify-center shrink-0">
                        <span className="text-[10px] font-headline font-black text-primary/60">
                          {player.nickname.slice(0, 2).toUpperCase()}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <div className="font-headline font-bold text-sm text-white uppercase truncate">{player.nickname}</div>
                        <div className="text-[10px] text-on-surface-variant font-label truncate">{player.teamName}</div>
                      </div>
                    </div>
                    <span className={`font-headline font-black text-sm text-right ${
                      player.rating >= 1.2 ? 'text-[#3fb950]' : player.rating >= 1.0 ? 'text-tertiary' : 'text-error'
                    }`}>{player.rating.toFixed(2)}</span>
                    <span className="font-headline font-bold text-sm text-on-surface text-right">{player.kd.toFixed(2)}</span>
                    <span className="font-headline font-bold text-sm text-on-surface text-right">{player.hs}%</span>
                    <span className="font-headline font-black text-sm text-tertiary text-right">${player.price.toLocaleString()}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar: Event info */}
          <div className="space-y-6">
            <div className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/10">
              <h3 className="editorial-title text-xl font-black text-white uppercase mb-4">INFORMAÇÕES</h3>
              <div className="space-y-4">
                {[
                  { label: 'TIMES', value: `${event.teams.length} equipes` },
                  { label: 'PRÊMIO', value: event.prize },
                  { label: 'INÍCIO', value: event.startDate },
                  { label: 'FIM', value: event.endDate },
                  { label: 'MERCADO', value: event.marketStatus.toUpperCase() },
                ].map(item => (
                  <div key={item.label} className="flex justify-between items-center">
                    <span className="text-[9px] font-headline font-black text-on-surface-variant uppercase tracking-widest">{item.label}</span>
                    <span className="font-headline font-bold text-sm text-white">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {isOpen && (
              <Link
                href={`/lineup/${event.slug}`}
                className="block w-full py-4 bg-primary text-on-primary font-headline font-black uppercase tracking-widest rounded-xl hover:bg-primary/90 transition-all text-center text-sm"
              >
                MONTAR ELENCO AGORA
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
