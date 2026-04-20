import { rankings } from '@/data/rankings'
import Podium from '@/components/ranking/Podium'
import LeaderboardTable from '@/components/ranking/LeaderboardTable'

export default function RankingPage() {
  const top3 = rankings.filter(r => r.position <= 3)
  const rest = rankings.filter(r => r.position > 3)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-surface-container-lowest border-b border-outline-variant/10">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <p className="text-primary font-headline font-black text-[10px] uppercase tracking-widest mb-2">
            TEMPORADA ATUAL
          </p>
          <h1 className="editorial-title text-5xl md:text-6xl font-black text-white uppercase">
            RANKING GLOBAL
          </h1>
          <p className="text-on-surface-variant font-label text-sm mt-2">
            Top {rankings.length} jogadores · IEM Rio 2026
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Podium */}
        <Podium top3={top3} />

        {/* Full Leaderboard */}
        <LeaderboardTable entries={rest} />
      </div>
    </div>
  )
}
