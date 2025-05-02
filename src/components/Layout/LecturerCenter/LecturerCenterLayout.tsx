import { ReactNode } from 'react'
import { UrHeader } from '@/components/unretired/UrHeader.tsx'
import { UrSidebar } from '@/components/unretired/UrSidebar'
import { UrFooter } from '@/components/unretired/UrFooter'
import { useNavigate } from 'react-router-dom'
interface LecturerCenterLayoutProps {
    children: ReactNode
}

export const LecturerCenterLayout = ({
    children
}: LecturerCenterLayoutProps) => {
    const navigate = useNavigate()

    return (
        <div className={'flex h-full w-full flex-col'}>
            <UrHeader
                onClickAlarm={() => {
                    navigate('/lecturer-center/alarms')
                }}
                onClickProfile={() => {
                    navigate('/lecturer-center/profile')
                }}
            />
            <div className={`flex h-full w-full flex-row`}>
                <UrSidebar />
                <div
                    className={`dark:text-ur-white text-ur-black flex h-full flex-1 bg-white px-[24px] py-[32px] dark:bg-black`}
                >
                    {children}
                </div>
            </div>
            <UrFooter />
        </div>
    )
}
