import { ReactNode, useCallback, useState } from 'react'
import { UrMainHeader } from '@/modules/Main/components/UrMainHeader.tsx'
import { UrMainFooter } from '@/modules/Main/components/UrMainFooter.tsx'
import { useAuthStore } from '@/store/authStore.ts'
import HomeIcon from '@/assets/icons/main/bottomNav/bottom_nav_home_icon.svg'
import ArchiveIcon from '@/assets/icons/main/bottomNav/bottom_nav_archive_icon.svg'
import CalendarIcon from '@/assets/icons/main/bottomNav/bottom_nav_calendar_icon.svg'
import CommunityIcon from '@/assets/icons/main/bottomNav/bottom_nav_community_icon.svg'
import { useWindowDimensions } from '@/hooks/useWindowDimensions.ts'
import { MAIN_TABLET_LAYOUT_BREAKPOINT } from '@/modules/Main/config/main.config.ts'
import { UrBottomNavBar } from '@/modules/Main/components/UrBottomNavBar.tsx'
import { useNavigate } from 'react-router-dom'
import UrPopupModal from '@/components/unretired/UrPopupModal'
import { UrText } from '@/components/unretired/UrText'

interface MainLayoutProps {
    children: ReactNode
    isFooterFixed: boolean
}

export const MainLayout = ({ children, isFooterFixed }: MainLayoutProps) => {
    const navigate = useNavigate()
    const [showWipModal, setShowWipModal] = useState(false)
    const logout = useAuthStore((state) => state.logout)
    const windowDimensions = useWindowDimensions()
    const isMobile = windowDimensions.width < MAIN_TABLET_LAYOUT_BREAKPOINT

    const handleAlarmClick = useCallback(() => {
        alert('Notifications noop - Logging out')
        // TODO: Temp for dev
        logout()
    }, [logout])

    const handleProfileClick = useCallback(() => {
        navigate('/main/mypage')
    }, [navigate])

    const handleWipClick = () => {
        setShowWipModal(true)
    }

    const navItems: MainNavMenuItem[] = [
        {
            id: 'home',
            displayText: '홈',
            iconUrl: HomeIcon,
            onClick: () => {}
        },
        {
            id: 'archive',
            displayText: '보관함',
            iconUrl: ArchiveIcon,
            onClick: () => {
                navigate('/main/storage')
            }
        },
        {
            id: 'calendar',
            displayText: '캘린더',
            iconUrl: CalendarIcon,
            onClick: () => {
                handleWipClick()
            }
        },
        {
            id: 'community',
            displayText: '커뮤니티',
            iconUrl: CommunityIcon,
            onClick: () => {
                handleWipClick()
            }
        }
    ]

    return (
        <div className={`flex h-screen w-screen flex-col`}>
            <UrMainHeader
                navItems={navItems}
                onAlarmClick={handleAlarmClick}
                onProfileClick={handleProfileClick}
            />
            <div className={`flex w-full flex-1`}>{children}</div>
            <UrPopupModal
                open={showWipModal}
                onOpenChange={setShowWipModal}
                title={`페이지 준비 중입니다☺️\n준비되면 알림으로 알려드릴게요!`}
                confirmText="확인"
                onConfirm={() => setShowWipModal(false)}
            >
                <></>
            </UrPopupModal>

            <UrMainFooter isFooterFixed={isFooterFixed} />
            {isMobile && <UrBottomNavBar navItems={navItems} />}
        </div>
    )
}

export type MainNavMenuItem = {
    id: string
    displayText: string
    iconUrl?: string
    onClick?: (id: string) => void
}
