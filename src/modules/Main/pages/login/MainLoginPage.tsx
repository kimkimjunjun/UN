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
import { MainPreferencePanel } from './MainPreferencePanel'
import { MainSubCategoryPanel } from './MainSubCategoryPanel'
import { registerPreferCategories } from '../../services/mainService'
import { MainEmailRegisterPanel } from './MainEmailRegisterPanel'
import { MainEmailLoginPanel } from './MainEmailLoginPanel'

export const MainLoginPage = () => {
    // 패널 상태: 로그인, 약관동의, 선호, SUB
    const [currPanel, setCurrPanel] = useState<
        'LOGIN' | 'TOS' | 'PREFERENCE' | 'SUB' | 'EMAIL' | 'REGISTER'
    >('LOGIN')
    const [currTos, setCurrTos] = useState<TosAgreements>({
        isServiceTosAccepted: false,
        isPersonalInfoAccepted: false,
        isOver14: false,
        isNotifyAccepted: false
    })
    const [nextPanelAfterTos, setNextPanelAfterTos] = useState<
        'REGISTER' | 'PREFERENCE'
    >('PREFERENCE')
    const [selectedMainCategoryIds, setSelectedMainCategoryIds] = useState<
        number[]
    >([])
    const loginMethod = useRef<'KAKAO' | 'Google' | 'APPLE' | undefined>(
        undefined
    )
    const idToken = useRef<string | undefined>(undefined)
    const authStoreLogin = useAuthStore((state) => state.login)
    const setFirstSignUp = useAuthStore((state) => state.setFirstSignUp)
    const navigate = useNavigate()

    const handleLoginSuccess = useCallback(
        (isFirstLogin: boolean) => {
            navigate('/main', { state: { isFirstLogin } })
        },
        [navigate]
    )

    const handleKakaoClick = useCallback(async () => {
        const kakaoIdToken = await kakaoLogin()
        if (!kakaoIdToken) return
        loginMethod.current = 'KAKAO'
        idToken.current = kakaoIdToken
        const hasAccount = await checkSignupRequest('KAKAO', kakaoIdToken)
        if (!hasAccount) {
            setNextPanelAfterTos('PREFERENCE')
            setCurrPanel('TOS')
            return
        }
        const response = await loginRequest('KAKAO', kakaoIdToken, 'deviceId')
        if (!response) return
        authStoreLogin(response.accessToken, response.refreshToken)
        handleLoginSuccess(false)
    }, [authStoreLogin, handleLoginSuccess])

    const handleGoogleClick = useCallback(async () => {
        const googleIdToken = await googleLogin()
        if (!googleIdToken) return
        loginMethod.current = 'Google'
        idToken.current = googleIdToken
        const hasAccount = await checkSignupRequest('Google', googleIdToken)
        if (!hasAccount) {
            setNextPanelAfterTos('PREFERENCE')
            setCurrPanel('TOS')

            return
        }
        const response = await loginRequest('Google', googleIdToken, 'deviceId')
        if (!response) return
        authStoreLogin(response.accessToken, response.refreshToken)
        handleLoginSuccess(false)
    }, [authStoreLogin, handleLoginSuccess])

    const handleAppleClick = useCallback(async () => {
        const appleIdToken = await appleLogin()
        if (!appleIdToken) return
        loginMethod.current = 'APPLE'
        idToken.current = appleIdToken
        const hasAccount = await checkSignupRequest('APPLE', appleIdToken)
        if (!hasAccount) {
            setNextPanelAfterTos('PREFERENCE')
            setCurrPanel('TOS')
            return
        }
        const response = await loginRequest('APPLE', appleIdToken, 'deviceId')
        if (!response) return
        authStoreLogin(response.accessToken, response.refreshToken)
        handleLoginSuccess(false)
    }, [authStoreLogin, handleLoginSuccess])

    const handleRegisterClick = useCallback(() => {
        setNextPanelAfterTos('REGISTER')
        setCurrPanel('TOS')
    }, [])

    const handleEmailClick = useCallback(() => {
        setCurrPanel('EMAIL')
    }, [])

    const handleEmailRegisterComplete = useCallback(() => {
        setCurrPanel('PREFERENCE')
    }, [])

    const handleTos = useCallback(
        async (tos: TosAgreements) => {
            setCurrTos(tos)
            setCurrPanel(nextPanelAfterTos)
        },
        [nextPanelAfterTos]
    )

    const handlePreference = useCallback(
        async (selectedCategoryIds: number[]) => {
            setSelectedMainCategoryIds(selectedCategoryIds)
            setCurrPanel('SUB')
        },
        []
    )

    const handleSub = useCallback(
        async (selectedSubCategoryIds: number[]) => {
            console.log(selectedSubCategoryIds)

            // 소셜 로그인 플로우
            if (loginMethod.current && idToken.current) {
                const response = await signupRequest(
                    loginMethod.current,
                    idToken.current,
                    'deviceId',
                    currTos
                )
                if (!response) return

                authStoreLogin(response.accessToken, response.refreshToken)
                setFirstSignUp(true)
            }

            // if (!loginMethod.current || !idToken.current) return

            registerPreferCategories(selectedMainCategoryIds)
            handleLoginSuccess(true)
        },
        [authStoreLogin, currTos, handleLoginSuccess, selectedMainCategoryIds]
    )

    return (
        <div
            className={`flex h-full w-full flex-1 flex-col items-center justify-center`}
        >
            {currPanel === 'LOGIN' && (
                <MainLoginPanel
                    onKakaoClick={handleKakaoClick}
                    onGoogleClick={handleGoogleClick}
                    onAppleClick={handleAppleClick}
                    onRegisterClick={handleRegisterClick}
                    onEmailClick={handleEmailClick}
                />
            )}
            {currPanel === 'TOS' && <MainTosPanel onAccepted={handleTos} />}
            {currPanel === 'PREFERENCE' && (
                <MainPreferencePanel handleNextClick={handlePreference} />
            )}
            {currPanel === 'SUB' && (
                <MainSubCategoryPanel
                    selectedMainCategoryIds={selectedMainCategoryIds}
                    handleNextClick={handleSub}
                />
            )}
            {currPanel === 'REGISTER' && (
                <MainEmailRegisterPanel
                    onKakaoClick={handleKakaoClick}
                    handleNextClick={handleEmailRegisterComplete}
                    currTos={currTos}
                    authStoreLogin={authStoreLogin}
                />
            )}
            {currPanel === 'EMAIL' && (
                <MainEmailLoginPanel
                    onKakaoClick={handleKakaoClick}
                    authStoreLogin={authStoreLogin}
                    handleLoginSuccess={handleLoginSuccess}
                />
            )}
        </div>
    )
}
