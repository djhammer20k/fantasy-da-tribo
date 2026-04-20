export interface RankingEntry {
  position: number
  username: string
  points: number
  delta: number
  lineup: string[]
  leagueSlug: string
  isCurrentUser?: boolean
}

export const rankings: RankingEntry[] = [
  { position: 1,  username: 'GaulesKing',       points: 847, delta: 2,  lineup: ['ZywOo', 'NiKo', 'ropz'],        leagueSlug: 'liga-da-tribo' },
  { position: 2,  username: 'TriboMaster',       points: 821, delta: -1, lineup: ['s1mple', 'Twistzz', 'ropz'],   leagueSlug: 'liga-da-tribo' },
  { position: 3,  username: 'CS2Legend',         points: 798, delta: 3,  lineup: ['ZywOo', 'Twistzz', 'NiKo'],   leagueSlug: 'liga-da-tribo' },
  { position: 4,  username: 'FragGod_BR',        points: 774, delta: -2, lineup: ['s1mple', 'NiKo', 'KSCERATO'], leagueSlug: 'liga-da-tribo' },
  { position: 5,  username: 'RioFantasy',        points: 751, delta: 0,  lineup: ['ZywOo', 'FalleN', 'NiKo'],    leagueSlug: 'liga-da-tribo' },
  { position: 6,  username: 'AcePlayer99',       points: 729, delta: 4,  lineup: ['s1mple', 'device', 'Twistzz'],leagueSlug: 'liga-da-tribo' },
  { position: 7,  username: 'TriboPower',        points: 712, delta: -1, lineup: ['ZywOo', 'ropz', 'electronic'],leagueSlug: 'liga-da-tribo' },
  { position: 8,  username: 'FuriaFan01',        points: 698, delta: 1,  lineup: ['FalleN', 'KSCERATO', 'yuurih'],leagueSlug: 'liga-da-tribo' },
  { position: 9,  username: 'GrandeFragger',     points: 681, delta: -3, lineup: ['NiKo', 'Twistzz', 'broky'],   leagueSlug: 'liga-da-tribo' },
  { position: 10, username: 'EliteCS2',          points: 665, delta: 2,  lineup: ['s1mple', 'ZywOo', 'NiKo'],   leagueSlug: 'liga-da-tribo' },
  { position: 11, username: 'WarriorBR',         points: 648, delta: 0,  lineup: ['ZywOo', 'device', 'ropz'],    leagueSlug: 'liga-da-tribo' },
  { position: 12, username: 'CSProPick',         points: 631, delta: 5,  lineup: ['s1mple', 'Twistzz', 'b1t'],  leagueSlug: 'liga-da-tribo' },
  { position: 13, username: 'BoostMaster',       points: 614, delta: -2, lineup: ['ZywOo', 'NiKo', 'frozen'],   leagueSlug: 'liga-da-tribo' },
  { position: 14, username: 'NightFrag',         points: 597, delta: 1,  lineup: ['device', 'NiKo', 'Twistzz'], leagueSlug: 'liga-da-tribo' },
  { position: 15, username: 'RankedUp',          points: 581, delta: -1, lineup: ['s1mple', 'ropz', 'jL'],      leagueSlug: 'liga-da-tribo' },
  { position: 16, username: 'FragKing_SP',       points: 564, delta: 3,  lineup: ['ZywOo', 'broky', 'frozen'],  leagueSlug: 'liga-da-tribo' },
  { position: 17, username: 'TriboHero',         points: 548, delta: 0,  lineup: ['FalleN', 'electronic', 'NiKo'],leagueSlug: 'liga-da-tribo' },
  { position: 18, username: 'ProPicker',         points: 532, delta: -4, lineup: ['device', 'Twistzz', 'electronic'],leagueSlug: 'liga-da-tribo' },
  { position: 19, username: 'CS2Analyst',        points: 517, delta: 2,  lineup: ['s1mple', 'NiKo', 'frozen'],  leagueSlug: 'liga-da-tribo' },
  { position: 20, username: 'GameChanger',       points: 501, delta: 1,  lineup: ['ZywOo', 'KSCERATO', 'Twistzz'],leagueSlug: 'liga-da-tribo' },
  { position: 21, username: 'StackedTeam',       points: 486, delta: -1, lineup: ['FalleN', 'NiKo', 'ropz'],   leagueSlug: 'liga-da-tribo' },
  { position: 22, username: 'AlphaDraft',        points: 471, delta: 0,  lineup: ['s1mple', 'broky', 'electronic'],leagueSlug: 'liga-da-tribo' },
  { position: 23, username: 'GuerreiroDaTribo',  points: 155, delta: -3, lineup: ['FalleN', 'KSCERATO', 'arT'], leagueSlug: 'liga-da-tribo', isCurrentUser: true },
  { position: 24, username: 'NextGenCS',         points: 441, delta: 1,  lineup: ['ZywOo', 'jL', 'frozen'],     leagueSlug: 'liga-da-tribo' },
  { position: 25, username: 'HardCarry',         points: 427, delta: 2,  lineup: ['NiKo', 'Twistzz', 'b1t'],   leagueSlug: 'liga-da-tribo' },
  { position: 26, username: 'FragFactory',       points: 412, delta: -2, lineup: ['s1mple', 'device', 'ropz'],  leagueSlug: 'liga-da-tribo' },
  { position: 27, username: 'ClutchMaster',      points: 398, delta: 3,  lineup: ['ZywOo', 'NiKo', 'b1t'],     leagueSlug: 'liga-da-tribo' },
  { position: 28, username: 'PickEm2026',        points: 384, delta: 0,  lineup: ['FalleN', 'device', 'electronic'],leagueSlug: 'liga-da-tribo' },
  { position: 29, username: 'TopDrafter',        points: 369, delta: -1, lineup: ['s1mple', 'frozen', 'jL'],   leagueSlug: 'liga-da-tribo' },
  { position: 30, username: 'EsportsNerd',       points: 355, delta: 4,  lineup: ['ZywOo', 'KSCERATO', 'arT'], leagueSlug: 'liga-da-tribo' },
]

export function getRankingByLeague(leagueSlug: string): RankingEntry[] {
  return rankings.filter(r => r.leagueSlug === leagueSlug)
}

export function getCurrentUserRanking(): RankingEntry | undefined {
  return rankings.find(r => r.isCurrentUser)
}
