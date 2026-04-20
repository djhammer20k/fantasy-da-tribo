export type EventStatus = 'active' | 'upcoming' | 'ended'
export type MarketStatus = 'open' | 'locked' | 'closed'

export interface Event {
  id: string
  slug: string
  name: string
  organizer: string
  startDate: string
  endDate: string
  status: EventStatus
  marketStatus: MarketStatus
  currentRound: number
  totalRounds: number
  participants: number
  prize: string
  prizeUSD: string
  teams: string[]
  description: string
}

export const events: Event[] = [
  {
    id: '1',
    slug: 'iem-rio-2026',
    name: 'IEM Rio 2026',
    organizer: 'ESL',
    startDate: '2026-04-14',
    endDate: '2026-04-20',
    status: 'active',
    marketStatus: 'open',
    currentRound: 2,
    totalRounds: 4,
    participants: 1247,
    prize: 'R$ 250.000,00',
    prizeUSD: '$50,000',
    teams: ['furia', 'navi', 'vitality', 'g2', 'faze', 'astralis', 'liquid', 'heroic'],
    description: 'O maior torneio de CS2 no Brasil retorna ao Rio de Janeiro com as maiores equipes do mundo.',
  },
  {
    id: '2',
    slug: 'iem-atlanta-2026',
    name: 'IEM Atlanta 2026',
    organizer: 'ESL',
    startDate: '2026-05-19',
    endDate: '2026-05-25',
    status: 'upcoming',
    marketStatus: 'locked',
    currentRound: 0,
    totalRounds: 4,
    participants: 0,
    prize: 'R$ 125.000,00',
    prizeUSD: '$25,000',
    teams: ['furia', 'navi', 'vitality', 'g2', 'faze', 'astralis'],
    description: 'IEM Atlanta traz as melhores equipes do mundo para um espetáculo épico em Atlanta.',
  },
  {
    id: '3',
    slug: 'pgl-astana-2026',
    name: 'PGL Astana 2026',
    organizer: 'PGL',
    startDate: '2026-06-03',
    endDate: '2026-06-09',
    status: 'upcoming',
    marketStatus: 'locked',
    currentRound: 0,
    totalRounds: 4,
    participants: 0,
    prize: 'R$ 500.000,00',
    prizeUSD: '$100,000',
    teams: ['furia', 'navi', 'vitality', 'g2', 'faze', 'astralis', 'liquid', 'heroic'],
    description: 'PGL Astana 2026: O Major. O evento mais importante do ano para o CS2 mundial.',
  },
  {
    id: '4',
    slug: 'iem-cologne-major-2026',
    name: 'IEM Cologne Major 2026',
    organizer: 'ESL',
    startDate: '2026-07-12',
    endDate: '2026-07-18',
    status: 'upcoming',
    marketStatus: 'locked',
    currentRound: 0,
    totalRounds: 5,
    participants: 0,
    prize: 'R$ 1.000.000,00',
    prizeUSD: '$200,000',
    teams: ['furia', 'navi', 'vitality', 'g2', 'faze', 'astralis', 'liquid', 'heroic'],
    description: 'Cologne. A catedral do CS. O Major mais histórico da temporada.',
  },
  {
    id: '5',
    slug: 'iem-rio-2025',
    name: 'IEM Rio 2025',
    organizer: 'ESL',
    startDate: '2025-10-14',
    endDate: '2025-10-20',
    status: 'ended',
    marketStatus: 'closed',
    currentRound: 4,
    totalRounds: 4,
    participants: 3241,
    prize: 'R$ 250.000,00',
    prizeUSD: '$50,000',
    teams: ['furia', 'navi', 'vitality', 'g2', 'faze', 'astralis', 'liquid', 'heroic'],
    description: 'A edição inaugural do IEM Rio no Fantasy da Tribo. Um sucesso histórico.',
  },
]

export function getEventBySlug(slug: string): Event | undefined {
  return events.find(e => e.slug === slug)
}

export function getActiveEvents(): Event[] {
  return events.filter(e => e.status === 'active')
}

export function getUpcomingEvents(): Event[] {
  return events.filter(e => e.status === 'upcoming')
}
