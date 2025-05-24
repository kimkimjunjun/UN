import { Route } from 'react-router-dom'
import { MainLoginPage } from '@/modules/Main/pages/login/MainLoginPage.tsx'
import { MainLayout } from '@/modules/Main/layouts/MainLayout.tsx'
import { MainProtectedRoute } from '@/components/common/MainProtectedRoute.tsx'
import { LecturePage } from './lecture/LecturePage'
import { MainHomePage } from '@/modules/Main/pages/home/MainHomePage.tsx'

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
        <Route
            path={'/main/lecture/:courseId'}
            element={
                <MainLayout>
                    <MainProtectedRoute>
                        <LecturePage />
                    </MainProtectedRoute>
                </MainLayout>
            }
        />
    </>
)
