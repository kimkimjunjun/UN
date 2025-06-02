import { ReactNode, useCallback } from 'react'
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

interface MainLayoutProps {
    children: ReactNode
}

export const MainLayout = ({ children }: MainLayoutProps) => {
    const logout = useAuthStore((state) => state.logout)
    const windowDimensions = useWindowDimensions()
    const isMobile = windowDimensions.width < MAIN_TABLET_LAYOUT_BREAKPOINT

    const handleAlarmClick = useCallback(() => {
        alert('Notifications noop')
    }, [])

    const handleProfileClick = useCallback(() => {
        //TODO: Temp for dev
        logout()
    }, [logout])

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
            onClick: () => {}
        },
        {
            id: 'calendar',
            displayText: '캘린더',
            iconUrl: CalendarIcon,
            onClick: () => {}
        },
        {
            id: 'community',
            displayText: '커뮤니티',
            iconUrl: CommunityIcon,
            onClick: () => {}
        }
    ]

    return (
        <div className={`flex h-full w-full flex-col`}>
            <UrMainHeader
                navItems={navItems}
                onAlarmClick={handleAlarmClick}
                onProfileClick={handleProfileClick}
            />
            <div className={`flex w-full flex-1`}>{children}</div>
            {/* Footer 높이만큼 여백 추가 */}
            <div className="h-[298px]" />
            <UrMainFooter />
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
