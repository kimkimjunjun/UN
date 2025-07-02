// src/services/authService.ts

import axios from 'axios'
import { TosAgreements } from '@/modules/Main/pages/login/MainTosPanel.tsx'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'

export interface TokenResponse {
    accessToken: string
    refreshToken: string
}

/**
 * 로그인 (소셜 signin)
 * @returns {TokenResponse} or null on error
 */
export const loginRequest = async (
    loginType: string,
    idToken: string,
    deviceId: string
): Promise<TokenResponse | null> => {
    const url = `${API_BASE_URL}/api/auth/signin/open-id`
    const body = {
        loginType,
        idToken,
        device: { deviceId, os: 'ANDROID', type: 'PC' as const }
    }

    try {
        const res = await axios.post<TokenResponse>(url, body, {
            headers: { 'Content-Type': 'application/json' }
        })
        return res.data
    } catch (error: unknown) {
        if (axios.isAxiosError(error)) {
            console.error(
                'Login API error:',
                error.response?.data || error.message
            )
        } else {
            console.error('Unexpected login error:', error)
        }
        return null
    }
}

/**
 * 로그인 (basic(이메일) signin)
 * @returns {TokenResponse} or null on error
 */
export const basicLoginRequest = async (
    loginId: string,
    password: string,
    deviceId: string
): Promise<TokenResponse | null> => {
    const url = `${API_BASE_URL}/api/auth/signin/basic`
    const body = {
        loginId,
        password,
        device: { deviceId, os: 'ANDROID', type: 'PC' as const }
    }

    try {
        const res = await axios.post<TokenResponse>(url, body, {
            headers: { 'Content-Type': 'application/json' }
        })
        return res.data
    } catch (error: unknown) {
        if (axios.isAxiosError(error)) {
            console.error(
                'Basic SignIn API error:',
                error.response?.data || error.message
            )
        } else {
            console.error('Unexpected signin error:', error)
        }
        return null
    }
}

/**
 * 회원가입 (소셜 signup)
 * @returns {TokenResponse} or null on error
 */
export const signupRequest = async (
    loginType: string,
    idToken: string,
    deviceId: string,
    tosAgreements: TosAgreements = {
        isServiceTosAccepted: true,
        isPersonalInfoAccepted: true,
        isOver14: true,
        isNotifyAccepted: true
    }
): Promise<TokenResponse | null> => {
    const url = `${API_BASE_URL}/api/auth/signup/open-id`
    const body = {
        loginType,
        idToken,
        device: { deviceId, os: 'ANDROID', type: 'PC' as const },
        termInfo: {
            serviceConsent: tosAgreements.isServiceTosAccepted,
            privatePolicyConsent: tosAgreements.isPersonalInfoAccepted,
            ageOver14: tosAgreements.isOver14,
            serviceNotification: tosAgreements.isNotifyAccepted
        }
    }

    try {
        const res = await axios.post<TokenResponse>(url, body, {
            headers: { 'Content-Type': 'application/json' }
        })
        return res.data
    } catch (error: unknown) {
        if (axios.isAxiosError(error)) {
            console.error(
                'Signup API error:',
                error.response?.data || error.message
            )
        } else {
            console.error('Unexpected signup error:', error)
        }
        return null
    }
}

/**
 * 회원가입 (basic(이메일) signup)
 * @returns {TokenResponse} or null on error
 */
export const basicSignupRequest = async (
    loginId: string,
    password: string,
    email: string,
    nickname: string,
    deviceId: string,
    tosAgreements: TosAgreements = {
        isServiceTosAccepted: true,
        isPersonalInfoAccepted: true,
        isOver14: true,
        isNotifyAccepted: true
    }
): Promise<TokenResponse | null> => {
    const url = `${API_BASE_URL}/api/auth/signup/basic`
    const body = {
        loginId,
        password,
        email,
        nickname,
        device: { deviceId, os: 'ANDROID', type: 'PC' as const },
        termInfo: {
            serviceConsent: tosAgreements.isServiceTosAccepted,
            privatePolicyConsent: tosAgreements.isPersonalInfoAccepted,
            ageOver14: tosAgreements.isOver14,
            serviceNotification: tosAgreements.isNotifyAccepted
        }
    }

    try {
        const res = await axios.post<TokenResponse>(url, body, {
            headers: { 'Content-Type': 'application/json' }
        })
        return res.data
    } catch (error: unknown) {
        if (axios.isAxiosError(error)) {
            console.error(
                'Signup API error:',
                error.response?.data || error.message
            )
        } else {
            console.error('Unexpected signup error:', error)
        }
        return null
    }
}

/**
 * 소셜 가입 여부 체크
 * @returns {boolean} 가입되어 있으면 true, 에러 시 false
 */
export const checkSignupRequest = async (
    loginType: string,
    idToken: string
): Promise<boolean> => {
    const url = `${API_BASE_URL}/api/auth/signup/open-id/check`

    try {
        const res = await axios.get<{ isRegistered: boolean }>(url, {
            headers: { 'Content-Type': 'application/json' },
            params: { loginType, idToken }
        })
        return res.data.isRegistered
    } catch (error: unknown) {
        if (axios.isAxiosError(error)) {
            console.error(
                'Signup check API error:',
                error.response?.data || error.message
            )
        } else {
            console.error('Unexpected signup check error:', error)
        }
        return false
    }
}

/**
 * 리프레시 토큰으로 새로운 액세스 토큰 발급 받아 저장
 * @throws {Error} 리프레시 토큰이 없거나 발급 실패 시
 */
export async function refreshToken(): Promise<TokenResponse> {
    const stored = localStorage.getItem('refreshToken')
    if (!stored) {
        throw new Error('No refresh token available')
    }

    const url = `${API_BASE_URL}/api/auth/token/reissue`

    try {
        const { data } = await axios.post<TokenResponse>(url, {
            refreshToken: stored
        })
        localStorage.setItem('accessToken', data.accessToken)
        localStorage.setItem('refreshToken', data.refreshToken)
        return data
    } catch (error: unknown) {
        if (axios.isAxiosError(error)) {
            console.error(
                'Token reissue API error:',
                error.response?.data || error.message
            )
        } else {
            console.error('Unexpected token reissue error:', error)
        }
        throw error
    }
}
