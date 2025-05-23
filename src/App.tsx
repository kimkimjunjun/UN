import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './routes/routes'
import { useEffect } from 'react'
import { initializeAuth } from '@/services/socialAuth.ts'
import { useAuthStore } from '@/store/authStore.ts'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const queryClient = new QueryClient()

const App: React.FC = () => {
    const login = useAuthStore((state) => state.login)

    useEffect(() => {
        initializeAuth()
        const accessToken = localStorage.getItem('urMainAccessToken')
        const refreshToken = localStorage.getItem('urMainRefreshToken')
        // console.log('accessToken', accessToken)
        // console.log('refreshToken', refreshToken)
        if (accessToken && refreshToken) {
            login(accessToken, refreshToken)
        }
    }, [login])

    return (
        <QueryClientProvider client={queryClient}>
            <BrowserRouter>
                <AppRoutes />
            </BrowserRouter>
        </QueryClientProvider>
    )
}

export default App
