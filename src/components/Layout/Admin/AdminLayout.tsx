import { ReactNode } from 'react'
import { UrHeader } from '@/components/unretired/UrHeader.tsx'
import { UrSidebar } from '@/components/unretired/UrSidebar'
import { UrFooter } from '@/components/unretired/UrFooter'
import { useNavigate } from 'react-router-dom'
interface AdminLayoutProps {
    children: ReactNode
}

export const AdminLayout = ({ children }: AdminLayoutProps) => {
    const navigate = useNavigate()
    // TODO: api 응답 받아와 대체
    const mockAdminRole: 'top' | 'content' | 'cs' = 'top'

    return (
        <div className={'flex h-full w-full flex-col'}>
            <UrHeader
                title="관리자 센터"
                onClickAlarm={() => {
                    navigate('/lecturer-center/alarms')
                }}
                onClickProfile={() => {
                    navigate('/lecturer-center/profile')
                }}
            />
            <div className={`flex w-full flex-row`}>
                <div
                    className={`dark:text-ur-white text-ur-black flex h-full flex-1 bg-white dark:bg-black`}
                >
                    {children}
                </div>
            </div>
            <UrFooter />
        </div>
    )
}
