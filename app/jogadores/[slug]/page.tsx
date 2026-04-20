import { players, getPlayerBySlug } from '@/data/players'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import RoleBadge from '@/components/ui/RoleBadge'
import PlayerCard from '@/components/cards/PlayerCard'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  return players.map(p => ({ slug: p.slug }))
}

export default function PlayerProfilePage({ params }: Props) {
  const player = getPlayerBySlug(params.slug)
  if (!player) notFound()

  const relatedPlayers = players
    .filter(p => p.team === player.team && p.id !== player.id)
    .slice(0, 4)

  const statRows = [
    { label: 'RATING 2.0', value: player.rating.toFixed(2), highlight: true },
    { label: 'K/D RATIO', value: player.kd.toFixed(2) },
    { label: 'HEADSHOT %', value: `${player.hs}%` },
    { label: 'ADR', value: player.adr.toString() },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <div className="bg-surface-container-lowest border-b border-outline-variant/10">
        <div className="max-w-7xl mx-auto px-4 py-10">
          <div className="flex items-start gap-8 flex-wrap">
            {/* Avatar */}
            <div className="w-28 h-28 bg-surface-container-high rounded-2xl flex items-center justify-center border border-outline-variant/20 shrink-0">
              <span className="editorial-title text-4xl font-black text-primary/50">
                {player.nickname.slice(0, 2).toUpperCase()}
              </span>
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-2">
                <Link href="/mercado" className="text-on-surface-variant hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-sm">arrow_back</span>
                </Link>
                <RoleBadge role={player.role} />
                <span className="text-on-surface-variant font-label text-sm">{player.country}</span>
              </div>
              <h1 className="editorial-title text-5xl md:text-7xl font-black text-white uppercase mb-1">
                {player.nickname}
              </h1>
              <p className="text-on-surface-variant font-label text-base">{player.name} · {player.teamName}</p>

              <div className="flex items-center gap-4 mt-4">
                <span className="text-tertiary font-headline font-black text-2xl">
                  ${player.price.toLocaleString()}
                </span>
                <span className="text-[9px] text-on-surface-variant font-headline font-black uppercase tracking-widest">PREÇO FANTASY</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main: Stats + Fantasy Points */}
          <div className="lg:col-span-2 space-y-8">
            {/* Stats */}
            <div className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/10">
              <h2 className="editorial-title text-2xl font-black text-white uppercase mb-6">ESTATÍSTICAS</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {statRows.map(stat => (
                  <div key={stat.label} className="bg-surface-container rounded-xl p-4 text-center">
                    <p className="text-[9px] font-headline font-black text-on-surface-variant uppercase tracking-widest mb-2">{stat.label}</p>
                    <p className={`editorial-title text-3xl font-black ${
                      stat.highlight
                        ? player.rating >= 1.2
                          ? 'text-[#3fb950]'
                          : player.rating >= 1.0
                          ? 'text-tertiary'
                          : 'text-error'
                        : 'text-white'
                    }`}>
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Fantasy Points History */}
            <div className="bg-surface-container-low rounded-2xl overflow-hidden border border-outline-variant/10">
              <div className="p-6 border-b border-outline-variant/10">
                <h2 className="editorial-title text-2xl font-black text-white uppercase">PONTOS FANTASY</h2>
              </div>
              <div className="grid grid-cols-[48px_1fr_80px] gap-2 px-5 py-3 border-b border-outline-variant/10 bg-surface-container/50">
                <span className="text-[9px] font-headline font-black text-on-surface-variant uppercase tracking-widest">RD</span>
                <span className="text-[9px] font-headline font-black text-on-surface-variant uppercase tracking-widest">PARTIDA</span>
                <span className="text-[9px] font-headline font-black text-on-surface-variant uppercase tracking-widest text-right">PONTOS</span>
              </div>
              <div className="divide-y divide-outline-variant/10">
                {player.fantasyPoints.map((fp, i) => (
                  <div key={i} className="grid grid-cols-[48px_1fr_80px] gap-2 px-5 py-4 items-center">
                    <span className="font-headline font-black text-sm text-on-surface-variant">R{fp.round}</span>
                    <p className="font-headline font-bold text-sm text-white uppercase truncate">{fp.match}</p>
                    <span className={`font-headline font-black text-lg text-right ${
                      fp.points >= 50 ? 'text-[#3fb950]' : fp.points >= 25 ? 'text-tertiary' : 'text-on-surface'
                    }`}>
                      {fp.points}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar: Add to lineup + Teammates */}
          <div className="space-y-6">
            <PlayerCard player={player} />

            {relatedPlayers.length > 0 && (
              <div className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/10">
                <h3 className="editorial-title text-xl font-black text-white uppercase mb-4">
                  COMPANHEIROS DE TIME
                </h3>
                <div className="space-y-3">
                  {relatedPlayers.map(rp => (
                    <Link
                      key={rp.id}
                      href={`/jogadores/${rp.slug}`}
                      className="flex items-center gap-3 p-3 bg-surface-container rounded-xl hover:bg-surface-container-high transition-colors"
                    >
                      <div className="w-8 h-8 bg-surface-container-highest rounded-lg flex items-center justify-center shrink-0">
                        <span className="text-[9px] font-headline font-black text-primary/60">
                          {rp.nickname.slice(0, 2).toUpperCase()}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <div className="font-headline font-bold text-sm text-white uppercase truncate">{rp.nickname}</div>
                        <div className="text-[10px] text-on-surface-variant font-label">{rp.role}</div>
                      </div>
                      <span className="text-tertiary font-headline font-black text-xs ml-auto">${rp.price.toLocaleString()}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
