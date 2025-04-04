// src/store/authStore.ts
import { create } from 'zustand'

interface AuthState {
    accessToken: string | null
    refreshToken: string | null
    isLoggedIn: boolean
    login: (accessToken: string, refreshToken: string) => void
    logout: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
    accessToken: null,
    refreshToken: null,
    isLoggedIn: false,
    login: (accessToken, refreshToken) =>
        set({ accessToken, refreshToken, isLoggedIn: true }),
    logout: () =>
        set({ accessToken: null, refreshToken: null, isLoggedIn: false })
}))
