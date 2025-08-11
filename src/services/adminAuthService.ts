import axios from 'axios'
import { TokenResponse } from './authService'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'

export interface adminLoginResponse {
    maskedEmail: string
    adminId: number
    required2FA: boolean
}

export const adminLoginRequest = async (
    loginId: string,
    password: string
): Promise<adminLoginResponse | null> => {
    const url = `${API_BASE_URL}/api/admin/auth/signin/basic`
    const body = {
        loginId,
        password
    }

    try {
        const res = await axios.post<adminLoginResponse>(url, body, {
            headers: { 'Content-Type': 'application/json' }
        })
        return res.data
    } catch (error: unknown) {
        if (axios.isAxiosError(error)) {
            console.error(
                'Admin Basic SignIn API error:',
                error.response?.data || error.message
            )
        } else {
            console.error('Unexpected signin error:', error)
        }
        return null
    }
}

export const admin2FARequest = async (
    adminId: number,
    code: string
): Promise<TokenResponse | null> => {
    const url = `${API_BASE_URL}/api/admin/auth/signin/2fa`
    const body = {
        adminId,
        code
    }

    try {
        const res = await axios.post<TokenResponse>(url, body, {
            headers: { 'Content-Type': 'application/json' }
        })
        return res.data
    } catch (error: unknown) {
        if (axios.isAxiosError(error)) {
            console.error(
                'Admin 2FA API error:',
                error.response?.data || error.message
            )
        } else {
            console.error('Unexpected 2FA error:', error)
        }
        return null
    }
}
