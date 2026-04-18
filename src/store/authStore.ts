import { create } from 'zustand'

interface AuthState {
  user: {
    name: string
    email: string
    role: string
    trustScore: number
    verified: boolean
    avatar?: string
  } | null
  isAuthenticated: boolean
  login: (email: string, password: string) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: {
    name: 'Arjun Sharma',
    email: 'arjun@example.com',
    role: 'FinTech Professional',
    trustScore: 87,
    verified: true,
  },
  isAuthenticated: true,
  login: () => {
    set({
      isAuthenticated: true,
      user: {
        name: 'Arjun Sharma',
        email: 'arjun@example.com',
        role: 'FinTech Professional',
        trustScore: 87,
        verified: true,
      },
    })
  },
  logout: () => set({ isAuthenticated: false, user: null }),
}))
