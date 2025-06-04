import { useCallback, useRef, useState } from 'react'
import { appleLogin, googleLogin, kakaoLogin } from '@/services/socialAuth.ts'
import {
    checkSignupRequest,
    loginRequest,
    signupRequest
} from '@/services/authService.ts'
import { MainLoginPanel } from '@/modules/Main/pages/login/MainLoginPanel.tsx'
import {
    MainTosPanel,
    TosAgreements
} from '@/modules/Main/pages/login/MainTosPanel.tsx'
import { useAuthStore } from '@/store/authStore.ts'
import { useNavigate } from 'react-router-dom'

export const MainLoginPage = () => {
    const [currPanel, setCurrPanel] = useState<'LOGIN' | 'TOS'>('LOGIN')
    const loginMethod = useRef<'KAKAO' | 'Google' | 'APPLE' | undefined>(
        undefined
    )
    const idToken = useRef<string | undefined>(undefined)
    const authStoreLogin = useAuthStore((state) => state.login)
    const navigate = useNavigate()

    const handleLoginSuccess = useCallback(() => {
        navigate('/main')
    }, [navigate])

    const handleKakaoClick = useCallback(async () => {
        const kakaoIdToken = await kakaoLogin()
        if (!kakaoIdToken) return
        loginMethod.current = 'KAKAO'
        idToken.current = kakaoIdToken
        const hasAccount = await checkSignupRequest('KAKAO', kakaoIdToken)
        if (!hasAccount) {
            setCurrPanel('TOS')
            return
        }
        const response = await loginRequest('KAKAO', kakaoIdToken, 'deviceId')
        if (!response) return
        authStoreLogin(response.accessToken, response.refreshToken)
        handleLoginSuccess()
    }, [authStoreLogin, handleLoginSuccess])

    const handleGoogleClick = useCallback(async () => {
        const googleIdToken = await googleLogin()
        if (!googleIdToken) return
        loginMethod.current = 'Google'
        idToken.current = googleIdToken
        const hasAccount = await checkSignupRequest('Google', googleIdToken)
        if (!hasAccount) {
            setCurrPanel('TOS')
            return
        }
        const response = await loginRequest('Google', googleIdToken, 'deviceId')
        if (!response) return
        authStoreLogin(response.accessToken, response.refreshToken)
        handleLoginSuccess()
    }, [authStoreLogin, handleLoginSuccess])

    const handleAppleClick = useCallback(async () => {
        const appleIdToken = await appleLogin()
        if (!appleIdToken) return
        loginMethod.current = 'APPLE'
        idToken.current = appleIdToken
        const hasAccount = await checkSignupRequest('APPLE', appleIdToken)
        if (!hasAccount) {
            setCurrPanel('TOS')
            return
        }
        const response = await loginRequest('APPLE', appleIdToken, 'deviceId')
        if (!response) return
        authStoreLogin(response.accessToken, response.refreshToken)
        handleLoginSuccess()
    }, [authStoreLogin, handleLoginSuccess])

    const handleRegisterClick = useCallback(() => {
        alert('Register noop')
    }, [])

    const handleTosAccepted = useCallback(
        async (tos: TosAgreements) => {
            if (!loginMethod.current || !idToken.current) return
            const response = await signupRequest(
                loginMethod.current,
                idToken.current,
                'deviceId',
                tos
            )
            if (!response) return
            authStoreLogin(response.accessToken, response.refreshToken)
            handleLoginSuccess()
        },
        [authStoreLogin, handleLoginSuccess]
    )

    return (
        <div
            className={`flex h-full flex-1 flex-col items-center justify-center`}
        >
            {currPanel === 'LOGIN' ? (
                <MainLoginPanel
                    onKakaoClick={handleKakaoClick}
                    onGoogleClick={handleGoogleClick}
                    onAppleClick={handleAppleClick}
                    onRegisterClick={handleRegisterClick}
                />
            ) : (
                <MainTosPanel onAccepted={handleTosAccepted} />
            )}
        </div>
    )
}
