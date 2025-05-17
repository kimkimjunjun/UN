import { Route } from 'react-router-dom'
import { MainLoginPage } from '@/modules/Main/login/MainLoginPage.tsx'
import { MainLayout } from '@/modules/Main/layouts/MainLayout.tsx'
import { MainProtectedRoute } from '@/components/common/MainProtectedRoute.tsx'
import { MainHomePage } from '@/modules/Main/home/MainHomePage.tsx'

export const mainRoutes = (
    <>
        <Route path={'/main-login'} element={<MainLoginPage />} />
        <Route
            path={'/main/home'}
            element={
                <MainLayout>
                    <MainProtectedRoute>
                        <MainHomePage />
                    </MainProtectedRoute>
                </MainLayout>
            }
        />
    </>
)
