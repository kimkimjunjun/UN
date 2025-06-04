// src/store/authStore.ts
import { create } from 'zustand'

interface AuthState {
    accessToken: string | null
    refreshToken: string | null
    isLoggedIn: boolean
    login: (accessToken: string, refreshToken: string) => void
    logout: () => void
}

const getInitialState = () => {
    const accessToken = localStorage.getItem('urMainAccessToken')
    const refreshToken = localStorage.getItem('urMainRefreshToken')
    return {
        accessToken,
        refreshToken,
        isLoggedIn: !!accessToken
    }
}

export const useAuthStore = create<AuthState>((set) => ({
    ...getInitialState(),
    login: (accessToken, refreshToken) => {
        localStorage.setItem('accessToken', accessToken)
        localStorage.setItem('urMainAccessToken', accessToken)
        localStorage.setItem('urMainRefreshToken', refreshToken)
        set({ accessToken, refreshToken, isLoggedIn: true })
    },
    logout: () => {
        localStorage.removeItem('urMainAccessToken')
        localStorage.removeItem('urMainRefreshToken')
        set({ accessToken: null, refreshToken: null, isLoggedIn: false })
    }
}))
