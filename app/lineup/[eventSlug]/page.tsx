import { events } from '@/data/events'
import { notFound } from 'next/navigation'
import LineupPanel from '@/components/lineup/LineupPanel'
import MarketPanel from '@/components/lineup/MarketPanel'
import StatusBadge from '@/components/ui/StatusBadge'
import CountdownTimer from '@/components/ui/CountdownTimer'
import Link from 'next/link'

interface Props {
  params: { eventSlug: string }
}

export async function generateStaticParams() {
  return events.map(e => ({ eventSlug: e.slug }))
}

export default function LineupBuilderPage({ params }: Props) {
  const event = events.find(e => e.slug === params.eventSlug)
  if (!event) notFound()

  const isLocked = event.marketStatus === 'locked' || event.marketStatus === 'closed'

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <div className="bg-surface-container-low border-b border-outline-variant/10">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Link
                  href={`/torneios/${event.slug}`}
                  className="text-on-surface-variant hover:text-white transition-colors"
                >
                  <span className="material-symbols-outlined text-sm">arrow_back</span>
                </Link>
                <StatusBadge status={event.marketStatus} />
              </div>
              <h1 className="editorial-title text-3xl md:text-4xl font-black text-white uppercase">
                MONTAR ELENCO
              </h1>
              <p className="text-on-surface-variant font-headline font-bold text-sm mt-1 uppercase tracking-widest">
                {event.name}
              </p>
            </div>
            {event.marketStatus === 'open' && (
              <div className="text-right">
                <p className="text-[9px] text-on-surface-variant font-headline font-black uppercase tracking-widest mb-1">
                  MERCADO FECHA EM
                </p>
                <CountdownTimer initialSeconds={4473} />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Locked Warning */}
      {isLocked && (
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3 bg-tertiary/10 border border-tertiary/20 p-4 rounded-xl">
            <span className="material-symbols-outlined text-tertiary">lock</span>
            <p className="text-tertiary font-headline font-black text-sm uppercase tracking-widest">
              O mercado está fechado. Você não pode alterar seu elenco para este torneio.
            </p>
          </div>
        </div>
      )}

      {/* Builder Layout */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-8">
          {/* Left: Lineup Panel */}
          <div className="order-2 lg:order-1">
            <LineupPanel />
          </div>

          {/* Right: Market Panel */}
          <div className="order-1 lg:order-2">
            <MarketPanel />
          </div>
        </div>
      </div>
    </div>
  )
}
