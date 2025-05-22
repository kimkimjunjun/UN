// 로그인된 유저만 접근 가능하게 처리
import { useAuthStore } from '@/store/authStore.ts'
import { ReactNode } from 'react'
import { MainLoginPage } from '@/modules/Main/pages/login/MainLoginPage.tsx'

interface MainProtectedRouteProps {
    children: ReactNode
}

export const MainProtectedRoute = ({ children }: MainProtectedRouteProps) => {
    const { isLoggedIn } = useAuthStore()
    return isLoggedIn ? children : <MainLoginPage />
}
