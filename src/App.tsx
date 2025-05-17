import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './routes/routes'
import { useEffect } from 'react'
import { initializeAuth } from '@/services/socialAuth.ts'
import { useAuthStore } from '@/store/authStore.ts'

const App: React.FC = () => {
    const login = useAuthStore((state) => state.login)

    useEffect(() => {
        initializeAuth()
        const accessToken = localStorage.getItem('urMainAccessToken')
        const refreshToken = localStorage.getItem('urMainRefreshToken')
        if (accessToken && refreshToken) {
            login(accessToken, refreshToken)
        }
    }, [login])

    return (
        <BrowserRouter>
            <AppRoutes />
        </BrowserRouter>
    )
}

export default App
