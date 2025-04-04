// src/hooks/useAuth.ts
import { useAuthStore } from '../store/authStore'
import { loginRequest } from '../services/authService'
import { useNavigate } from 'react-router-dom'

export const useAuth = () => {
    const { login } = useAuthStore()
    const navigate = useNavigate()

    const handleLogin = async (
        loginType: string,
        idToken: string,
        deviceId: string
    ) => {
        const userData = await loginRequest(loginType, idToken, deviceId)
        if (userData) {
            login(userData.accessToken, userData.refreshToken)
            navigate('/main')
        }
    }

    return { handleLogin }
}
