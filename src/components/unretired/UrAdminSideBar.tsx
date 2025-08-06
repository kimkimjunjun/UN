import { twMerge } from 'tailwind-merge'
import { UrText } from './UrText'
import { useLocation, useNavigate } from 'react-router-dom'
// import { useState } from 'react'
import { useBreakpoint } from '@/hooks/useBreakpoint'
// import { a } from 'node_modules/framer-motion/dist/types.d-D0HXPxHm'

type UrAdminSidebarProps = {
    className?: string
}

type SidebarItem = {
    name: string
    // onClick: () => void
    path: string
}

export const UrAdminSideBar = ({ className }: UrAdminSidebarProps) => {
    const navigate = useNavigate()
    const location = useLocation()
    const breakpoint = useBreakpoint()
    const isMobile = breakpoint === 'mobile'
    // const [activeItem, setActiveItem] = useState<string>('회원 정보 관리')
    // console.log(activeItem)
    const section1Items = [
        {
            name: '회원 정보 관리',
            path: '/admin/members'
        },
        {
            name: '지원자 정보 열람',
            path: '/admin/applicants-information'
        },
        {
            name: '관리자 권한 관리',
            path: ''
        },
        {
            name: '강사 활동 내역 열람',
            path: ''
        },
        {
            name: '고객 지원 관리',
            path: ''
        },
        {
            name: '고객 결제 관리',
            path: '/admin/payments'
        },
        {
            name: '강사 정산 관리',
            path: ''
        },
        {
            name: '이벤트 알림 관리',
            path: ''
        },
        {
            name: '공지 사항 관리',
            path: ''
        },
        {
            name: '운영 통계 열람',
            path: ''
        }
    ]
    // const section1Items = [
    //     {
    //         name: '회원 정보 관리',
    //         onClick: () => {
    //             setActiveItem('회원 정보 관리')
    //             navigate('/admin/members')
    //         }
    //     },
    //     {
    //         name: '지원자 정보 열람',
    //         onClick: () => {
    //             navigate('/admin/applicants-information')
    //             setActiveItem('지원자 정보 열람')
    //         }
    //     },
    //     {
    //         name: '관리자 권한 관리',
    //         onClick: () => {
    //             setActiveItem('관리자 권한 관리')
    //             // navigate('/lecturer-center/main')
    //         }
    //     },
    //     {
    //         name: '강사 활동 내역 열람',
    //         onClick: () => {
    //             setActiveItem('강사 활동 내역 열람')
    //             // navigate('/lecturer-center/main')
    //         }
    //     },
    //     {
    //         name: '고객 지원 관리',
    //         onClick: () => {
    //             setActiveItem('고객 지원 관리')
    //             // navigate('/lecturer-center/main')
    //         }
    //     },
    //     {
    //         name: '고객 결제 관리',
    //         onClick: () => {
    //             setActiveItem('고객 결제 관리')
    //             // navigate('/lecturer-center/main')
    //         }
    //     },
    //     {
    //         name: '강사 정산 관리',
    //         onClick: () => {
    //             setActiveItem('강사 정산 관리')
    //             // navigate('/lecturer-center/main')
    //         }
    //     },
    //     {
    //         name: '이벤트 알림 관리',
    //         onClick: () => {
    //             setActiveItem('이벤트 알림 관리')
    //             // navigate('/lecturer-center/main')
    //         }
    //     },
    //     {
    //         name: '공지 사항 관리',
    //         onClick: () => {
    //             setActiveItem('공지 사항 관리')
    //             // navigate('/lecturer-center/main')
    //         }
    //     },
    //     {
    //         name: '운영 통계 열람',
    //         onClick: () => {
    //             setActiveItem('운영 통계 열람')
    //             // navigate('/lecturer-center/main')
    //         }
    //     }
    // ]

    return (
        <div
            className={twMerge(
                `bg-ur-gray-scale-300 text-ur-gray-scale-900 flex h-full w-[260px] flex-col`,
                isMobile ? 'w-full' : 'w-[260px]',
                className
            )}
        >
            <SidebarSection
                items={section1Items}
                activePath={location.pathname}
                onItemClick={(path) => navigate(path)}
            />
            {/* <SidebarSection items={section2Items} activeItem={activeItem} />
            <SidebarSection items={section3Items} activeItem={activeItem} />
            <SidebarSection items={section4Items} activeItem={activeItem} /> */}
        </div>
    )
}

type SidebarSectionProps = {
    className?: string
    items: SidebarItem[]
    activePath: string
    onItemClick: (path: string) => void
}

const SidebarSection = ({
    className,
    items,
    activePath,
    onItemClick
}: SidebarSectionProps) => {
    return (
        <div className={twMerge('flex h-full flex-1 flex-col', className)}>
            {items.map((item, index) => (
                <SidebarItem
                    key={`${item.name}_${index}`}
                    displayName={item.name}
                    isActive={item.path === activePath}
                    onClick={() => onItemClick(item.path)}
                />
            ))}
        </div>
    )
}

type SidebarItemProps = {
    className?: string
    displayName: string
    isActive?: boolean
    onClick: () => void
}

const SidebarItem = ({
    className,
    displayName,
    isActive,
    onClick
}: SidebarItemProps) => {
    return (
        <div
            className={twMerge(
                'top-0 flex w-full flex-row justify-between p-[16px] text-white',
                isActive
                    ? `bg-ur-primary-1 text-white`
                    : `text-ur-gray-scale-900 bg-transparent`,
                className
            )}
            onClick={onClick}
        >
            <UrText variant={'title-xs'} text={displayName} />
        </div>
    )
}
