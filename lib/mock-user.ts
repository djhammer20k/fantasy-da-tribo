export interface MockUser {
  username: string
  avatar: string
  points: number
  rank: number
  leagueSlug: string
}

const DEFAULT_USER: MockUser = {
  username: 'GuerreiroDaTribo',
  avatar: 'GT',
  points: 155,
  rank: 23,
  leagueSlug: 'liga-da-tribo',
}

const STORAGE_KEY = 'fantasy_da_tribo_user'

export function getMockUser(): MockUser {
  if (typeof window === 'undefined') return DEFAULT_USER
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) return JSON.parse(stored) as MockUser
  } catch {
    // ignore
  }
  return DEFAULT_USER
}

export function setMockUser(user: MockUser): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
  } catch {
    // ignore
  }
}

export function isLoggedIn(): boolean {
  return true
}
