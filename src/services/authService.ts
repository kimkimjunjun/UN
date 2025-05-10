// src/services/authService.ts

import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'

export const loginRequest = async (
    loginType: string,
    idToken: string,
    deviceId: string
) => {
    try {
        const url = `${API_BASE_URL}/api/auth/signin/open-id`
        const body = {
            loginType,
            idToken,
            device: { deviceId: deviceId, os: 'ANDROID', type: 'PC' }
        }

        const res = await axios.post(url, body, {
            headers: { 'Content-Type': 'application/json' }
        })

        return res.data // accessToken, refreshToken 반환
    } catch (error) {
        console.error('Login API error:', error)
        return null
    }
}

export const signupRequest = async (
    loginType: string,
    idToken: string,
    deviceId: string
) => {
    try {
        const url = `${API_BASE_URL}/api/auth/signup/open-id`
        const body = {
            loginType,
            idToken,
            device: { deviceId: deviceId, os: 'ANDROID', type: 'PC' },
            termInfo: {
                serviceConsent: true,
                privatePolicyConsent: true,
                ageOver14: true,
                serviceNotification: true
            }
        }

        const res = await axios.post(url, body, {
            headers: { 'Content-Type': 'application/json' }
        })

        return res.data // accessToken, refreshToken 반환
    } catch (error) {
        console.error('Login API error:', error)
        return null
    }
}

// 소셜 로그인 회원 가입 체크 여부 로직
// API : /api/auth/signup/open-id/check
// params : { loginType: "KAKAO" or "GOOGLE" or "APPLE", idToken: string }
// response : { isRegistered: boolean }
export const checkSignupRequest = async (
    loginType: string,
    idToken: string
) => {
    try {
        const url = `${API_BASE_URL}/api/auth/signup/open-id/check`
        const params = { loginType, idToken }

        const res = await axios.get(url, {
            headers: { 'Content-Type': 'application/json' },
            params
        })

        return res.data.isRegistered // boolean 값 반환
    } catch (error) {
        console.error('회원가입 체크 API 에러:', error)
        return null
    }
}
