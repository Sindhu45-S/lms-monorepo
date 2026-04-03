import { create } from 'zustand'

type UserRole = 'instructor' | 'student' | null

interface AuthState {
  userId: string | null
  role: UserRole
  fullName: string | null
  setUser: (userId: string, role: UserRole, fullName: string) => void
  clearUser: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  userId: null,
  role: null,
  fullName: null,
  setUser: (userId, role, fullName) => set({ userId, role, fullName }),
  clearUser: () => set({ userId: null, role: null, fullName: null }),
}))