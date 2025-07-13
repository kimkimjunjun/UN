import { Route } from 'react-router-dom'
import { MainLoginPage } from '@/modules/Main/pages/login/MainLoginPage.tsx'
import { MainLayout } from '@/modules/Main/layouts/MainLayout.tsx'
import { MainProtectedRoute } from '@/components/common/MainProtectedRoute.tsx'
import { LecturePage } from './pages/lecture/LecturePage'
import { MainHomePage } from '@/modules/Main/pages/home/MainHomePage.tsx'
import { MypagePage } from './pages/mypage/MypagePage'
import { MypageModifyNicknamePage } from './pages/mypage/MypageModifyNicknamePage'
import { MypageMyCouponPage } from './pages/mypage/MypageMyCouponPage'
import { PaymentHistoryPage } from './pages/mypage/PaymentHistoryPage'
import { LecturePaymentPage } from './pages/lecture/LecturePaymentPage'
import { LecturePaymentSuccessPage } from './pages/lecture/LecturePaymentSuccessPage'
import { LecturePaymentFailPage } from './pages/lecture/LecturePaymentFailPage'
import { StoragePage } from './pages/storage/StoragePage'
import { LectureVideoPage } from './pages/video/LectureVideoPage'
import { StorageDetailsPage } from '@/modules/Main/pages/storage-detail/StorageDetailsPage.tsx'
import { CategoryDetailsPage } from '@/modules/Main/pages/category-details/CategoryDetailsPage.tsx'

const NotFoundPage = () => {
    return (
        <div className="flex h-full w-full items-center justify-center">
            <div className="text-center">
                <h1 className="text-4xl font-bold">404</h1>
                <p className="mt-2">페이지를 찾을 수 없습니다.</p>
            </div>
        </div>
    )
}

export const mainRoutes = (
    <>
        <Route
            path={'/'}
            element={
                <MainLayout isFooterFixed={false}>
                    <MainProtectedRoute>
                        <MainHomePage />
                    </MainProtectedRoute>
                </MainLayout>
            }
        />
        <Route
            path={'/main'}
            element={
                <MainLayout isFooterFixed={false}>
                    <MainProtectedRoute>
                        <MainHomePage />
                    </MainProtectedRoute>
                </MainLayout>
            }
        />
        <Route path={'/main/login'} element={<MainLoginPage />} />
        <Route
            path={'/main/category/:categoryId'}
            element={
                <MainLayout isFooterFixed={false}>
                    <MainProtectedRoute>
                        <CategoryDetailsPage />
                    </MainProtectedRoute>
                </MainLayout>
            }
        />
        <Route
            path={'/main/lecture/:courseId'}
            element={
                <MainLayout isFooterFixed={false}>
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
            path={'/main/lecture/:courseId/payment/success'}
            element={
                <MainLayout isFooterFixed={false}>
                    <MainProtectedRoute>
                        <LecturePaymentSuccessPage />
                    </MainProtectedRoute>
                </MainLayout>
            }
        />
        <Route
            path={'/main/lecture/:courseId/payment/fail'}
            element={
                <MainLayout isFooterFixed={false}>
                    <MainProtectedRoute>
                        <LecturePaymentFailPage />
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
        <Route
            path={'/main/mypage/payment-history'}
            element={
                <MainLayout isFooterFixed={false}>
                    <MainProtectedRoute>
                        <PaymentHistoryPage />
                    </MainProtectedRoute>
                </MainLayout>
            }
        />
        <Route
            path={'/main/storage'}
            element={
                <MainLayout isFooterFixed={false}>
                    <MainProtectedRoute>
                        <StoragePage />
                    </MainProtectedRoute>
                </MainLayout>
            }
        />
        <Route
            path={`/main/storage/:courseId`}
            element={
                <MainLayout isFooterFixed={false}>
                    <MainProtectedRoute>
                        <StorageDetailsPage />
                    </MainProtectedRoute>
                </MainLayout>
            }
        />
        <Route
            path={'/main/video/:courseId'}
            element={
                <MainProtectedRoute>
                    <LectureVideoPage />
                </MainProtectedRoute>
            }
        />
        {/* 404 처리 */}
        <Route
            path={'/main/*'}
            element={
                <MainLayout isFooterFixed={false}>
                    <MainProtectedRoute>
                        <NotFoundPage />
                    </MainProtectedRoute>
                </MainLayout>
            }
        />
    </>
)
