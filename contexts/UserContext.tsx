'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import type { MockUser } from '@/lib/mock-user'
import { getMockUser } from '@/lib/mock-user'
import { createEmptyLineup } from '@/lib/fantasy-logic'
import type { LineupSlot } from '@/lib/fantasy-logic'

interface UserContextValue {
  mockUser: MockUser
  isLoggedIn: boolean
  hydrated: boolean
  lineup: LineupSlot[]
  setLineup: React.Dispatch<React.SetStateAction<LineupSlot[]>>
}

const UserContext = createContext<UserContextValue | null>(null)

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false)
  const [mockUser, setMockUserState] = useState<MockUser>({
    username: 'GuerreiroDaTribo',
    avatar: 'GT',
    points: 155,
    rank: 23,
    leagueSlug: 'liga-da-tribo',
  })
  const [lineup, setLineup] = useState<LineupSlot[]>(createEmptyLineup())

  useEffect(() => {
    const user = getMockUser()
    setMockUserState(user)
    setHydrated(true)
  }, [])

  return (
    <UserContext.Provider value={{ mockUser, isLoggedIn: true, hydrated, lineup, setLineup }}>
      {children}
    </UserContext.Provider>
  )
}

export function useUser(): UserContextValue {
  const ctx = useContext(UserContext)
  if (!ctx) throw new Error('useUser must be used within UserProvider')
  return ctx
}
