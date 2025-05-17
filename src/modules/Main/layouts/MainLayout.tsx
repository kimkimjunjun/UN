import { ReactNode, useCallback } from 'react'
import { UrMainHeader } from '@/modules/Main/components/UrMainHeader.tsx'
import { UrMainFooter } from '@/modules/Main/components/UrMainFooter.tsx'
import { useAuthStore } from '@/store/authStore.ts'

interface MainLayoutProps {
    children: ReactNode
}

export const MainLayout = ({ children }: MainLayoutProps) => {
    const logout = useAuthStore((state) => state.logout)
    const handleAlarmClick = useCallback(() => {
        alert('Notifications noop')
    }, [])

    const handleProfileClick = useCallback(() => {
        //TODO: Temp for dev
        logout()
    }, [logout])

    return (
        <div className={`flex h-full w-full flex-col`}>
            <UrMainHeader
                onAlarmClick={handleAlarmClick}
                onProfileClick={handleProfileClick}
            />
            <div className={`flex w-full flex-1`}>{children}</div>
            <UrMainFooter />
        </div>
    )
}
