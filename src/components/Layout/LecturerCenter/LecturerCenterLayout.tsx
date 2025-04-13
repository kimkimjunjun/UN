import { ReactNode } from 'react'
import { UrHeader } from '@/components/unretired/UrHeader.tsx'
import { UrSidebar } from '@/components/unretired/UrSidebar'
import { UrFooter } from '@/components/unretired/UrFooter'

interface LecturerCenterLayoutProps {
    children: ReactNode
}

export const LecturerCenterLayout = ({
    children
}: LecturerCenterLayoutProps) => {
    return (
        <div className={'flex w-full flex-col bg-black'}>
            <UrHeader />
            <div className={`flex w-full flex-row`}>
                <UrSidebar />
                <div
                    className={`min-h-[80dvh] flex-1 bg-black px-[24px] py-[32px] text-white`}
                >
                    {children}
                </div>
            </div>
            <UrFooter />
        </div>
    )
}
