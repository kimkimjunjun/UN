import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type AuthState = {
    accessToken: string | null
    refreshToken: string | null
    isAdminLoggedIn: boolean
    login: (accessToken: string, refreshToken: string) => void
    logout: () => void
}

const getInitialState = () => {
    const accessToken = localStorage.getItem('urAuthAccessToken')
    const refreshToken = localStorage.getItem('urAuthRefreshToken')
    return {
        accessToken,
        refreshToken,
        isAdminLoggedIn: !!accessToken
    }
}

export const useAdminAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            ...getInitialState(),
            login: (accessToken, refreshToken) => {
                localStorage.setItem('urAuthAccessToken', accessToken)
                localStorage.setItem('urAuthRefreshToken', refreshToken)
                set({
                    accessToken,
                    refreshToken,
                    isAdminLoggedIn: true
                })
            },
            logout: () => {
                localStorage.removeItem('urAuthAccessToken')
                localStorage.removeItem('urAuthRefreshToken')
                set({
                    accessToken: null,
                    refreshToken: null,
                    isAdminLoggedIn: false
                })
            }
        }),
        {
            name: 'admin-auth-storage'
        }
    )
)
