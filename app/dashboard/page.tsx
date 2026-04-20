'use client'

import { useUser } from '@/contexts/UserContext'
import { events } from '@/data/events'
import { rankings } from '@/data/rankings'
import { leagues } from '@/data/leagues'
import { getFilledSlots, validateLineup } from '@/lib/fantasy-logic'
import Link from 'next/link'
import CountdownTimer from '@/components/ui/CountdownTimer'
import BudgetBar from '@/components/ui/BudgetBar'
import { calculateBudgetUsed } from '@/lib/fantasy-logic'
import StatusBadge from '@/components/ui/StatusBadge'

export default function DashboardPage() {
  const { mockUser, lineup, hydrated } = useUser()
  const activeEvent = events.find(e => e.status === 'active')
  const filled = getFilledSlots(lineup)
  const { isValid } = validateLineup(lineup)
  const used = calculateBudgetUsed(lineup)
  const myLeague = leagues.find(l => l.slug === mockUser?.leagueSlug)
  const topRanking = rankings.slice(0, 5)

  if (!hydrated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-surface-container-lowest border-b border-outline-variant/10">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <p className="text-on-surface-variant font-headline font-bold text-sm uppercase tracking-widest mb-1">
            BEM-VINDO DE VOLTA
          </p>
          <h1 className="editorial-title text-4xl md:text-5xl font-black text-white uppercase">
            {mockUser?.username}
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-surface-container-low rounded-2xl p-5 border border-outline-variant/10">
            <p className="text-[9px] text-on-surface-variant font-headline font-black uppercase tracking-widest mb-2">RANKING GERAL</p>
            <p className="editorial-title text-4xl font-black text-primary">#{mockUser?.rank}</p>
          </div>
          <div className="bg-surface-container-low rounded-2xl p-5 border border-outline-variant/10">
            <p className="text-[9px] text-on-surface-variant font-headline font-black uppercase tracking-widest mb-2">PONTOS</p>
            <p className="editorial-title text-4xl font-black text-white">{mockUser?.points}</p>
          </div>
          <div className="bg-surface-container-low rounded-2xl p-5 border border-outline-variant/10">
            <p className="text-[9px] text-on-surface-variant font-headline font-black uppercase tracking-widest mb-2">ELENCO</p>
            <p className="editorial-title text-4xl font-black text-white">{filled}<span className="text-on-surface-variant text-xl">/6</span></p>
          </div>
          <div className="bg-surface-container-low rounded-2xl p-5 border border-outline-variant/10">
            <p className="text-[9px] text-on-surface-variant font-headline font-black uppercase tracking-widest mb-2">LIGA</p>
            <p className="editorial-title text-2xl font-black text-white truncate">{myLeague?.name ?? '—'}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Active Tournament Banner */}
          <div className="lg:col-span-2 space-y-6">
            {activeEvent && (
              <div className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/10">
                <div className="flex items-start justify-between flex-wrap gap-4 mb-6">
                  <div>
                    <StatusBadge status={activeEvent.marketStatus} />
                    <h2 className="editorial-title text-2xl font-black text-white uppercase mt-2">
                      {activeEvent.name}
                    </h2>
                    <p className="text-on-surface-variant font-label text-sm">
                      {activeEvent.teams.length} times · Prêmio {activeEvent.prize}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[9px] text-on-surface-variant font-headline font-black uppercase tracking-widest mb-1">MERCADO FECHA EM</p>
                    <CountdownTimer initialSeconds={4473} />
                  </div>
                </div>

                {/* Lineup status */}
                <div className="mb-4">
                  <BudgetBar used={used} />
                </div>

                {isValid ? (
                  <div className="flex items-center gap-2 text-[#3fb950] mb-4">
                    <span className="material-symbols-outlined text-lg">check_circle</span>
                    <span className="font-headline font-black text-sm uppercase tracking-widest">ELENCO CONFIRMADO</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-on-surface-variant mb-4">
                    <span className="material-symbols-outlined text-lg">warning</span>
                    <span className="font-headline font-bold text-sm uppercase tracking-widest">
                      {filled}/6 JOGADORES — ELENCO INCOMPLETO
                    </span>
                  </div>
                )}

                <Link
                  href={`/lineup/${activeEvent.slug}`}
                  className="inline-flex items-center gap-2 bg-primary text-on-primary px-6 py-3 rounded-xl font-headline font-black uppercase tracking-widest text-sm hover:bg-primary/90 transition-all"
                >
                  <span className="material-symbols-outlined text-lg">edit</span>
                  {isValid ? 'EDITAR ELENCO' : 'MONTAR ELENCO'}
                </Link>
              </div>
            )}

            {/* Upcoming events */}
            <div className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/10">
              <h2 className="editorial-title text-xl font-black text-white uppercase mb-4">PRÓXIMOS TORNEIOS</h2>
              <div className="space-y-3">
                {events.filter(e => e.status === 'upcoming').map(event => (
                  <div key={event.slug} className="flex items-center justify-between p-3 bg-surface-container rounded-xl">
                    <div>
                      <p className="font-headline font-bold text-sm text-white uppercase">{event.name}</p>
                      <p className="text-[10px] text-on-surface-variant font-label">{event.startDate}</p>
                    </div>
                    <StatusBadge status={event.marketStatus} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Ranking Snapshot */}
          <div className="space-y-6">
            <div className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/10">
              <div className="flex items-center justify-between mb-4">
                <h2 className="editorial-title text-xl font-black text-white uppercase">TOP RANKING</h2>
                <Link href="/ranking" className="text-[9px] text-primary font-headline font-black uppercase tracking-widest hover:underline">
                  VER TUDO
                </Link>
              </div>
              <div className="space-y-2">
                {topRanking.map(entry => (
                  <div key={entry.position} className={`flex items-center gap-3 p-3 rounded-xl ${entry.username === mockUser?.username ? 'bg-primary/10' : 'bg-surface-container'}`}>
                    <span className={`font-headline font-black text-sm w-5 text-center ${entry.position <= 3 ? 'text-tertiary' : 'text-on-surface-variant'}`}>
                      {entry.position}
                    </span>
                    <span className="font-headline font-bold text-sm text-white uppercase flex-1 truncate">{entry.username}</span>
                    <span className="font-headline font-black text-sm text-on-surface">{entry.points}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 pt-3 border-t border-outline-variant/10">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-primary/10">
                  <span className="font-headline font-black text-sm w-5 text-center text-primary">
                    #{mockUser?.rank}
                  </span>
                  <span className="font-headline font-bold text-sm text-primary uppercase flex-1 truncate">{mockUser?.username}</span>
                  <span className="font-headline font-black text-sm text-primary">{mockUser?.points}</span>
                </div>
              </div>
            </div>

            {/* My League */}
            {myLeague && (
              <div className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/10">
                <h2 className="editorial-title text-xl font-black text-white uppercase mb-4">MINHA LIGA</h2>
                <div className="mb-3">
                  {myLeague.isOfficial && (
                    <span className="text-[9px] font-headline font-black text-tertiary bg-tertiary/10 border border-tertiary/20 px-2 py-0.5 rounded uppercase tracking-widest">
                      ⭐ OFICIAL
                    </span>
                  )}
                  <h3 className="editorial-title text-xl font-black text-white mt-2">{myLeague.name}</h3>
                  <p className="text-[10px] text-on-surface-variant font-label">{myLeague.members.toLocaleString()} membros</p>
                </div>
                <Link
                  href={`/ligas/${myLeague.slug}`}
                  className="w-full block text-center py-2 bg-surface-container-highest text-white font-headline font-black uppercase tracking-widest rounded-xl hover:bg-primary-container transition-colors text-sm"
                >
                  VER LIGA
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
