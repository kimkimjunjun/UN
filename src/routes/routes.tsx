// 모든 라우트를 여기에 정의
import { Route, Routes } from 'react-router-dom'
import Layout from '@/components/Layout/Layout'
import MainPage from '@/pages/MainPage'
import Alarm from '@/pages/Alarm'
import Mypage from '@/pages/Mypage'
import SelectPlanning from '@/pages/Lecture/SelectPlanning'
import SpeechInfo from '@/components/Lecture/Speech/SpeechInfo'
import LectureInfo from '@/components/Lecture/Lect/LectureInfo'
// import AdminPage from '@/pages/Admin/AdminPage'
import SpeechVolunteer from '@/pages/Admin/SpeechVolunteer'
import LectureVolunteer from '@/pages/Admin/LectureVolunteer'
import NoticeNewPage from '@/pages/Admin/NoticeNewPage'
import NotFoundPage from '@/pages/NotFound'
import ProtectedRoute from '@/components/common/ProtectedRoute'
import { ComponentShowcasePage } from '@/pages/ComponentShowcase/ComponentShowcasePage.tsx'
import { LecturerCenterAnnouncementsPage } from '@/pages/LecturerCenter/LecturerCenterAnnouncementsPage.tsx'
import { LecturerCenterLayout } from '@/components/Layout/LecturerCenter/LecturerCenterLayout'
import LecturerCenterAlarmsPage from '@/pages/LecturerCenter/LecturerCenterAlarmsPage'
import LecturerCenterProfilePage from '@/pages/LecturerCenter/LecturerCenterProfilePage'
import LecturerCenterLoginPage from '@/pages/LecturerCenter/LecturerCenterLoginPage'
import LecturerCenterMainPage from '@/pages/LecturerCenter/LecturerCenterMainPage'
import { mainRoutes } from '@/modules/Main/mainRoutes.tsx'
import { LecturerCenterMyPagePage } from '@/pages/LecturerCenter/LecturerCenterMyPagePage.tsx'
import { LecturerCenterMyApplyPage } from '@/pages/LecturerCenter/LecturerCenterMyApplyPage.tsx'
import { LecturerCenterTalkCurriculumPage } from '@/pages/LecturerCenter/LecturerCenterTalkCurriculumPage.tsx'
import { LecturerCenterTalkInformationDetailPage } from '@/pages/LecturerCenter/LecturerCenterTalkInformationDetailPage.tsx'
import { LecturerCenterTalkInformationPage } from '@/pages/LecturerCenter/LecturerCenterTalkInformationPage.tsx'
import { LecturerCenterChoosePage } from '@/pages/LecturerCenter/LecturerCenterChoosePage.tsx'
import { TestAuthPage } from '@/pages/TestAuthPage.tsx'
import { AdminLayout } from '@/components/Layout/Admin/AdminLayout'
import { AdminLoginPage } from '@/modules/Admin/pages/login/AdminLoginPage'
import { AdminMemberInformationPage } from '@/modules/Admin/pages/member-information/AdminMemberInformationPage'
import AdminPayment from '@/modules/Admin/pages/payments/AdminPayment'
import AdminVolunteerInformationPage from '@/modules/Admin/pages/volunteer-information/AdminVolunteerInformationPage'
import VolunteerInstructorDetailPage from '@/modules/Admin/pages/volunteer-instructor-detail/VolunteerInstructorDetailPage'

const AppRoutes = () => {
    return (
        <Routes>
            {mainRoutes}
            <Route
                path="/main/*"
                element={
                    <Layout>
                        <ProtectedRoute element={<MainPage />} />
                    </Layout>
                }
            />
            <Route
                path="/alarm"
                element={
                    <Layout>
                        <ProtectedRoute element={<Alarm />} />
                    </Layout>
                }
            />
            <Route
                path="/mypage"
                element={
                    <Layout>
                        <ProtectedRoute element={<Mypage />} />
                    </Layout>
                }
            />
            <Route
                path="/lecture"
                element={
                    <Layout>
                        <ProtectedRoute element={<SelectPlanning />} />
                    </Layout>
                }
            />
            <Route
                path="/speechinfo"
                element={
                    <Layout>
                        <SpeechInfo />
                    </Layout>
                }
            />
            <Route
                path="/lectureinfo"
                element={
                    <Layout>
                        <LectureInfo />
                    </Layout>
                }
            />
            {/* TODO: membership 페이지로 이동, 비로그인 시 라우팅 */}
            <Route
                path="/admin"
                element={
                    <AdminLayout>
                        <AdminLoginPage />
                    </AdminLayout>
                }
            />
            <Route
                path="/admin/login"
                element={
                    <AdminLayout>
                        <AdminLoginPage />
                    </AdminLayout>
                }
            />
            <Route
                path="/admin/members"
                element={
                    <AdminLayout>
                        <AdminMemberInformationPage />
                    </AdminLayout>
                }
            />
            <Route
                path="/admin/volunteer-information"
                element={
                    <AdminLayout>
                        <AdminVolunteerInformationPage />
                    </AdminLayout>
                }
            />
            <Route
                path="/admin/volunteer-instructor-detail/:creatorId"
                element={
                    <AdminLayout>
                        <VolunteerInstructorDetailPage />
                    </AdminLayout>
                }
            />

            <Route
                path="/admin/speech-volunteer"
                element={
                    <Layout>
                        <ProtectedRoute element={<SpeechVolunteer />} />
                    </Layout>
                }
            />
            <Route
                path="/admin/lecture-volunteer"
                element={
                    <Layout>
                        <ProtectedRoute element={<LectureVolunteer />} />
                    </Layout>
                }
            />
            <Route
                path="/admin/notice/new"
                element={
                    <Layout>
                        <ProtectedRoute element={<NoticeNewPage />} />
                    </Layout>
                }
            />
            <Route
                path="/component-showcase"
                element={<ComponentShowcasePage />}
            />
            <Route
                path="/admin/payments"
                element={
                    <AdminLayout>
                        <AdminPayment />
                    </AdminLayout>
                }
            />
            {/* 강사센터 */}
            <Route
                path="/lecturer-center"
                element={
                    <LecturerCenterLayout>
                        <LecturerCenterAnnouncementsPage />
                    </LecturerCenterLayout>
                }
            />
            <Route
                path="/lecturer-center/login"
                element={
                    <LecturerCenterLayout>
                        <LecturerCenterLoginPage />
                    </LecturerCenterLayout>
                }
            />
            <Route
                path="/lecturer-center/main"
                element={
                    <LecturerCenterLayout>
                        <LecturerCenterMainPage />
                    </LecturerCenterLayout>
                }
            />
            <Route
                path="/lecturer-center/alarms"
                element={
                    <LecturerCenterLayout>
                        <LecturerCenterAlarmsPage />
                    </LecturerCenterLayout>
                }
            />
            <Route
                path="/lecturer-center/profile"
                element={
                    <LecturerCenterLayout>
                        <LecturerCenterProfilePage />
                    </LecturerCenterLayout>
                }
            />
            <Route
                path="/lecturer-center/my-page"
                element={
                    <LecturerCenterLayout>
                        <LecturerCenterMyPagePage />
                    </LecturerCenterLayout>
                }
            />
            <Route
                path="/lecturer-center/my-apply"
                element={
                    <LecturerCenterLayout>
                        <LecturerCenterMyApplyPage />
                    </LecturerCenterLayout>
                }
            />
            <Route
                path="/lecturer-center/talk-curriculum"
                element={
                    <LecturerCenterLayout>
                        <LecturerCenterTalkCurriculumPage />
                    </LecturerCenterLayout>
                }
            />
            <Route
                path="/lecturer-center/talk-information-detail"
                element={
                    <LecturerCenterLayout>
                        <LecturerCenterTalkInformationDetailPage />
                    </LecturerCenterLayout>
                }
            />
            <Route
                path="/lecturer-center/talk-information"
                element={
                    <LecturerCenterLayout>
                        <LecturerCenterTalkInformationPage />
                    </LecturerCenterLayout>
                }
            />
            <Route
                path="/lecturer-center/choose"
                element={
                    <LecturerCenterLayout>
                        <LecturerCenterChoosePage />
                    </LecturerCenterLayout>
                }
            />
            <Route
                path="/lecturer-center/*"
                element={
                    <LecturerCenterLayout>
                        <NotFoundPage />
                    </LecturerCenterLayout>
                }
            />
            <Route path="/test/auth" element={<TestAuthPage />} />
            <Route
                path="/*"
                element={
                    <Layout>
                        <NotFoundPage />
                    </Layout>
                }
            />
        </Routes>
    )
}

export default AppRoutes
