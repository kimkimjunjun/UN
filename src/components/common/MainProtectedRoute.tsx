// 로그인된 유저만 접근 가능하게 처리
// TODO: 만료된 토큰 isLoggedIn false 처리 로직 추가
import { useAuthStore } from '@/store/authStore.ts'
import { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'

interface MainProtectedRouteProps {
    children: ReactNode
}

export const MainProtectedRoute = ({ children }: MainProtectedRouteProps) => {
    const { isLoggedIn } = useAuthStore()
    // console.log('isLoggedIn :', isLoggedIn)

    return isLoggedIn ? children : <Navigate to="/main/login" replace />
}
