'use client'

import { createContext, useContext, ReactNode } from 'react'

interface User {
  id: string
  email: string
}

interface MockSession {
  user: User
  status: 'authenticated'
}

const MockSessionContext = createContext<MockSession | null>(null)

export function useMockSession() {
  return useContext(MockSessionContext)
}

export function MockSessionProvider({ children }: { children: React.ReactNode }) {
  const mockSession: MockSession = {
    user: {
      id: 'mock-user-id',
      email: 'demo@example.com',
    },
    status: 'authenticated',
  }

  return (
    <MockSessionContext.Provider value={mockSession}>
      {children}
    </MockSessionContext.Provider>
  )
}
