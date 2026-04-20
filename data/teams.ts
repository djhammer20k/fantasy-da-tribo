export interface Team {
  id: string
  slug: string
  name: string
  shortName: string
  country: string
  logo: string
  region: string
}

export const teams: Team[] = [
  { id: '1', slug: 'furia',    name: 'FURIA Esports', shortName: 'FURIA', country: '🇧🇷', logo: 'FURIA', region: 'Americas' },
  { id: '2', slug: 'navi',     name: 'Natus Vincere', shortName: 'NaVi',  country: '🇺🇦', logo: 'NAVI',  region: 'Europe' },
  { id: '3', slug: 'vitality', name: 'Team Vitality',  shortName: 'VIT',   country: '🇫🇷', logo: 'VIT',   region: 'Europe' },
  { id: '4', slug: 'g2',       name: 'G2 Esports',    shortName: 'G2',    country: '🇪🇸', logo: 'G2',    region: 'Europe' },
  { id: '5', slug: 'faze',     name: 'FaZe Clan',     shortName: 'FaZe',  country: '🌍',  logo: 'FAZE',  region: 'Europe' },
  { id: '6', slug: 'astralis', name: 'Astralis',      shortName: 'AST',   country: '🇩🇰', logo: 'AST',   region: 'Europe' },
  { id: '7', slug: 'liquid',   name: 'Team Liquid',   shortName: 'TL',    country: '🇺🇸', logo: 'TL',    region: 'Americas' },
  { id: '8', slug: 'heroic',   name: 'Heroic',        shortName: 'HER',   country: '🇩🇰', logo: 'HER',   region: 'Europe' },
]

export function getTeamBySlug(slug: string): Team | undefined {
  return teams.find(t => t.slug === slug)
}
