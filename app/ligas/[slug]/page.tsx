import { leagues } from '@/data/leagues'
import { rankings } from '@/data/rankings'
import { notFound } from 'next/navigation'
import Link from 'next/link'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  return leagues.map(l => ({ slug: l.slug }))
}

export default function LeagueDetailPage({ params }: Props) {
  const league = leagues.find(l => l.slug === params.slug)
  if (!league) notFound()

  // Use global ranking as mock league ranking
  const leagueRanking = rankings.slice(0, 15)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-surface-container-lowest border-b border-outline-variant/10">
        <div className="max-w-7xl mx-auto px-4 py-10">
          <div className="flex items-start justify-between flex-wrap gap-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <Link href="/ligas" className="text-on-surface-variant hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-sm">arrow_back</span>
                </Link>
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
              <h1 className="editorial-title text-4xl md:text-6xl font-black text-white uppercase mb-2">
                {league.name}
              </h1>
              <p className="text-on-surface-variant font-label text-sm">
                por {league.creator} · {league.members.toLocaleString()} membros
              </p>
            </div>
            <button className="inline-flex items-center gap-2 bg-primary text-on-primary px-6 py-3 rounded-xl font-headline font-black uppercase tracking-widest text-sm hover:bg-primary/90 transition-all">
              <span className="material-symbols-outlined text-lg">login</span>
              ENTRAR NA LIGA
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Ranking table */}
          <div className="lg:col-span-2">
            <h2 className="editorial-title text-2xl font-black text-white uppercase mb-6">CLASSIFICAÇÃO</h2>
            <div className="bg-surface-container-low rounded-2xl overflow-hidden border border-outline-variant/10">
              <div className="grid grid-cols-[48px_1fr_80px] gap-2 px-5 py-3 border-b border-outline-variant/10 bg-surface-container/50">
                <span className="text-[9px] font-headline font-black text-on-surface-variant uppercase tracking-widest">#</span>
                <span className="text-[9px] font-headline font-black text-on-surface-variant uppercase tracking-widest">JOGADOR</span>
                <span className="text-[9px] font-headline font-black text-on-surface-variant uppercase tracking-widest text-right">PTS</span>
              </div>
              <div className="divide-y divide-outline-variant/10">
                {leagueRanking.map(entry => (
                  <div
                    key={entry.position}
                    className={`grid grid-cols-[48px_1fr_80px] gap-2 px-5 py-3 items-center ${
                      entry.isCurrentUser ? 'bg-primary/10' : 'hover:bg-surface-container'
                    } transition-colors`}
                  >
                    <span className={`font-headline font-black text-sm ${
                      entry.position <= 3 ? 'text-tertiary' : 'text-on-surface-variant'
                    }`}>
                      {entry.position}
                    </span>
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-black font-headline shrink-0 ${
                        entry.isCurrentUser ? 'bg-primary text-on-primary' : 'bg-surface-container-highest text-on-surface'
                      }`}>
                        {entry.username.slice(0, 2).toUpperCase()}
                      </div>
                      <span className={`font-headline font-bold text-sm uppercase truncate ${
                        entry.isCurrentUser ? 'text-primary' : 'text-white'
                      }`}>
                        {entry.username}
                        {entry.isCurrentUser && (
                          <span className="ml-2 text-[8px] bg-primary/20 text-primary px-1.5 py-0.5 rounded font-black tracking-widest">VOCÊ</span>
                        )}
                      </span>
                    </div>
                    <span className={`font-headline font-black text-sm text-right ${
                      entry.isCurrentUser ? 'text-primary' : 'text-on-surface'
                    }`}>
                      {entry.points}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar: About */}
          <div className="space-y-6">
            <div className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/10">
              <h3 className="editorial-title text-xl font-black text-white uppercase mb-4">SOBRE A LIGA</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed mb-6">{league.description}</p>
              <div className="space-y-3">
                {[
                  { label: 'MEMBROS', value: league.members.toLocaleString() },
                  { label: 'CRIADOR', value: league.creator },
                  { label: 'TIPO', value: league.isOfficial ? 'Oficial' : league.isPrivate ? 'Privada' : 'Comunidade' },
                ].map(item => (
                  <div key={item.label} className="flex justify-between">
                    <span className="text-[9px] font-headline font-black text-on-surface-variant uppercase tracking-widest">{item.label}</span>
                    <span className="font-headline font-bold text-sm text-white">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
