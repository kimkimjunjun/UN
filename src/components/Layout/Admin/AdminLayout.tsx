import { ReactNode } from 'react'
import { UrHeader } from '@/components/unretired/UrHeader.tsx'
// import { UrSidebar } from '@/components/unretired/UrSidebar'
import { UrFooter } from '@/components/unretired/UrFooter'
import { useNavigate } from 'react-router-dom'
interface AdminLayoutProps {
    children: ReactNode
}

export const AdminLayout = ({ children }: AdminLayoutProps) => {
    const navigate = useNavigate()
    // TODO: api 응답 받아와 대체
    // const mockAdminRole: 'top' | 'content' | 'cs' = 'top'

    return (
        <div className={'flex h-screen w-full flex-col justify-between'}>
            <UrHeader
                title="관리자 센터"
                onClickAlarm={() => {
                    navigate('/lecturer-center/alarms')
                }}
                // onClickProfile={() => {
                //     navigate('/lecturer-center/profile')
                // }}
            />
            <div className={`flex w-full flex-1 flex-row`}>
                <div className={`text-ur-black flex h-full w-full bg-white`}>
                    {children}
                </div>
            </div>
            <UrFooter />
        </div>
    )
}
