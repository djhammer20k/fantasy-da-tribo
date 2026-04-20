export interface League {
  id: string
  slug: string
  name: string
  creator: string
  isOfficial: boolean
  members: number
  eventSlug: string
  isPrivate: boolean
  description: string
  rules: string[]
}

export const leagues: League[] = [
  {
    id: '1',
    slug: 'liga-da-tribo',
    name: 'Liga da Tribo',
    creator: 'Gaules',
    isOfficial: true,
    members: 1847,
    eventSlug: 'iem-rio-2026',
    isPrivate: false,
    description: 'A liga oficial da Tribo do Gaules. Compete com os melhores guerreiros e prova que você é o maior craque do fantasy.',
    rules: [
      'Orçamento máximo de $50.000 por elenco',
      'Máximo de 3 jogadores do mesmo time',
      'Elenco deve ter: 1 IGL, 1 AWP, 3 Riflers, 1 Coach',
      'Mercado abre 24h antes de cada rodada',
      'Pontuação baseada em performance real dos jogadores',
    ],
  },
  {
    id: '2',
    slug: 'liga-g3x',
    name: 'Liga G3X',
    creator: 'G3X Gaming',
    isOfficial: true,
    members: 892,
    eventSlug: 'iem-rio-2026',
    isPrivate: false,
    description: 'Parceria oficial G3X × Fantasy da Tribo. Prêmios exclusivos para os finalistas.',
    rules: [
      'Mesmas regras da Liga da Tribo',
      'Prêmios exclusivos G3X para top 10',
      'Torneio de 4 rodadas eliminatórias',
    ],
  },
  {
    id: '3',
    slug: 'brasil-storm-cs',
    name: 'Brasil Storm CS',
    creator: 'StormKing_BR',
    isOfficial: false,
    members: 234,
    eventSlug: 'iem-rio-2026',
    isPrivate: false,
    description: 'Liga competitiva para os fãs hardcore de CS2 do Brasil. Sem moleza aqui.',
    rules: ['Regras padrão', 'Chat ativo obrigatório'],
  },
  {
    id: '4',
    slug: 'furia-nation',
    name: 'FURIA Nation',
    creator: 'FuriaFan2024',
    isOfficial: false,
    members: 567,
    eventSlug: 'iem-rio-2026',
    isPrivate: false,
    description: 'Liga exclusiva para torcedores da FURIA. Se você escalou FalleN, você pertence aqui.',
    rules: ['Regras padrão', 'Obrigatório pelo menos 1 jogador da FURIA no elenco'],
  },
  {
    id: '5',
    slug: 'guerreiros-sp',
    name: 'Guerreiros SP',
    creator: 'PaulistaCS',
    isOfficial: false,
    members: 189,
    eventSlug: 'iem-rio-2026',
    isPrivate: false,
    description: 'Liga regional de São Paulo. Representando o maior estado do Brasil no fantasy.',
    rules: ['Regras padrão'],
  },
  {
    id: '6',
    slug: 'top-fraggers-br',
    name: 'Top Fraggers BR',
    creator: 'FragMaster99',
    isOfficial: false,
    members: 312,
    eventSlug: 'iem-rio-2026',
    isPrivate: false,
    description: 'Para quem prioriza os melhores riflers. Escalação inteligente é a chave aqui.',
    rules: ['Regras padrão', 'Bônus de pontos para jogadores com rating acima de 1.20'],
  },
  {
    id: '7',
    slug: 'tribo-nordeste',
    name: 'Tribo Nordeste',
    creator: 'NordestinoPP',
    isOfficial: false,
    members: 143,
    eventSlug: 'iem-rio-2026',
    isPrivate: false,
    description: 'O nordeste representa! Liga para a galera de PE, BA, CE e todo o nordão.',
    rules: ['Regras padrão'],
  },
  {
    id: '8',
    slug: 'liga-secreta',
    name: 'Liga Secreta 👁',
    creator: 'MysteryGamer',
    isOfficial: false,
    members: 24,
    eventSlug: 'iem-rio-2026',
    isPrivate: true,
    description: 'Liga fechada. Apenas convidados. Os verdadeiros conhecedores do CS2.',
    rules: ['Regras padrão', 'Entrada apenas por convite', 'Confidencialidade obrigatória'],
  },
]

export function getLeagueBySlug(slug: string): League | undefined {
  return leagues.find(l => l.slug === slug)
}

export function getOfficialLeagues(): League[] {
  return leagues.filter(l => l.isOfficial)
}

export function getPublicLeagues(): League[] {
  return leagues.filter(l => !l.isPrivate)
}
