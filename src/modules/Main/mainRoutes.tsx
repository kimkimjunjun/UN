import { Route } from 'react-router-dom'
import { MainLoginPage } from '@/modules/Main/pages/login/MainLoginPage.tsx'
import { MainLayout } from '@/modules/Main/layouts/MainLayout.tsx'
import { MainProtectedRoute } from '@/components/common/MainProtectedRoute.tsx'
import { LecturePage } from './pages/lecture/LecturePage'
import { MainHomePage } from '@/modules/Main/pages/home/MainHomePage.tsx'
import { MypagePage } from './pages/mypage/MypagePage'
import { MypageModifyNicknamePage } from './pages/mypage/MypageModifyNicknamePage'
import { MypageMyCouponPage } from './pages/mypage/MypageMyCouponPage'
import { LecturePaymentPage } from './pages/lecture/LecturePaymentPage'

export const mainRoutes = (
    <>
        <Route path={'/main-login'} element={<MainLoginPage />} />
        <Route
            path={'/main/home'}
            element={
                <MainLayout isFooterFixed={false}>
                    <MainProtectedRoute>
                        <MainHomePage />
                    </MainProtectedRoute>
                </MainLayout>
            }
        />
        <Route
            path={'/main/lecture/:courseId'}
            element={
                <MainLayout isFooterFixed={true}>
                    <MainProtectedRoute>
                        <LecturePage />
                    </MainProtectedRoute>
                </MainLayout>
            }
        />
        <Route
            path={'/main/lecture/:courseId/payment'}
            element={
                <MainLayout isFooterFixed={false}>
                    <MainProtectedRoute>
                        <LecturePaymentPage />
                    </MainProtectedRoute>
                </MainLayout>
            }
        />
        <Route
            path={'/main/mypage'}
            element={
                <MainLayout isFooterFixed={false}>
                    <MainProtectedRoute>
                        <MypagePage />
                    </MainProtectedRoute>
                </MainLayout>
            }
        />
        <Route
            path={'/main/mypage/modify/nickname'}
            element={
                <MainLayout isFooterFixed={false}>
                    <MainProtectedRoute>
                        <MypageModifyNicknamePage />
                    </MainProtectedRoute>
                </MainLayout>
            }
        />
        <Route
            path={'/main/mypage/mycoupon'}
            element={
                <MainLayout isFooterFixed={false}>
                    <MainProtectedRoute>
                        <MypageMyCouponPage />
                    </MainProtectedRoute>
                </MainLayout>
            }
        />
    </>
)
