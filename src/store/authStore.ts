// src/store/authStore.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type AuthState = {
    accessToken: string | null
    refreshToken: string | null
    isFirstLogin: boolean
    isLoggedIn: boolean
    isFirstSignUp: boolean
    login: (accessToken: string, refreshToken: string) => void
    logout: () => void
    setFirstLogin: (isFirst: boolean) => void
    setFirstSignUp: (isFirst: boolean) => void
}

const getInitialState = () => {
    const accessToken = localStorage.getItem('urMainAccessToken')
    const refreshToken = localStorage.getItem('urMainRefreshToken')
    return {
        accessToken,
        refreshToken,
        isFirstLogin: true,
        isFirstSignUp: false,
        isLoggedIn: !!accessToken
    }
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            ...getInitialState(),
            login: (accessToken, refreshToken) => {
                localStorage.setItem('accessToken', accessToken)
                localStorage.setItem('urMainAccessToken', accessToken)
                localStorage.setItem('urMainRefreshToken', refreshToken)
                set({
                    accessToken,
                    refreshToken,
                    isFirstLogin: false,
                    isFirstSignUp: false,
                    isLoggedIn: true
                })
            },
            logout: () => {
                localStorage.removeItem('accessToken')
                localStorage.removeItem('urMainAccessToken')
                localStorage.removeItem('urMainRefreshToken')
                set({
                    accessToken: null,
                    refreshToken: null,
                    isFirstLogin: true,
                    isFirstSignUp: false,
                    isLoggedIn: false
                })
            },
            setFirstLogin: (isFirst) => set({ isFirstLogin: isFirst }),
            setFirstSignUp: (isFirst) => set({ isFirstSignUp: isFirst })
        }),
        {
            name: 'auth-storage'
        }
    )
)
