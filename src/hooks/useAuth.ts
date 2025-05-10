// src/hooks/useAuth.ts
import { useAuthStore } from '../store/authStore'
import {
    loginRequest,
    signupRequest,
    checkSignupRequest
} from '../services/authService'
import { useNavigate } from 'react-router-dom'

// 환경 변수로 개발/상용 환경 구분
const isDevelopment = import.meta.env.REACT_APP_ENV === 'development'

// 토큰 저장을 위한 유틸리티 함수들
const setTokens = (accessToken: string, refreshToken: string) => {
    if (isDevelopment) {
        // 개발 환경: localStorage와 일반 쿠키 사용
        localStorage.setItem('accessToken', accessToken)
        localStorage.setItem('refreshToken', refreshToken)
        document.cookie = `accessToken=${accessToken}; path=/; max-age=3600` // 1시간
        document.cookie = `refreshToken=${refreshToken}; path=/; max-age=2592000` // 30일
    } else {
        // 상용 환경: localStorage만 사용 (httpOnly 쿠키는 서버에서 설정)
        localStorage.setItem('accessToken', accessToken)
        localStorage.setItem('refreshToken', refreshToken)
    }
}

const clearTokens = () => {
    if (isDevelopment) {
        // 개발 환경: localStorage와 쿠키 모두 삭제
        localStorage.removeItem('accessToken')
        localStorage.removeItem('refreshToken')
        document.cookie = 'accessToken=; path=/; max-age=0'
        document.cookie = 'refreshToken=; path=/; max-age=0'
    } else {
        // 상용 환경: localStorage만 삭제
        localStorage.removeItem('accessToken')
        localStorage.removeItem('refreshToken')
    }
}

export const useAuth = () => {
    const { login } = useAuthStore()
    const navigate = useNavigate()

    const handleLogin = async (
        loginType: string,
        idToken: string,
        deviceId: string
    ) => {
        try {
            const isRegistered = await checkSignupRequest(loginType, idToken)

            let userData = null

            if (isRegistered) {
                // 이미 가입된 사용자면 로그인 처리
                userData = await loginRequest(loginType, idToken, deviceId)
            } else {
                // 가입되지 않은 사용자면 회원가입 후 로그인 처리
                userData = await signupRequest(loginType, idToken, deviceId)
            }

            if (userData) {
                // 토큰 저장
                setTokens(userData.accessToken, userData.refreshToken)
                // 스토어에 토큰 저장
                login(userData.accessToken, userData.refreshToken)
                navigate('/main')
            }
        } catch (error) {
            console.error('로그인 처리 중 오류 발생:', error)
            // 에러 발생 시 저장된 토큰 삭제
            clearTokens()
        }
    }

    return { handleLogin }
}
