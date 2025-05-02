import { twMerge } from 'tailwind-merge'
import { UrText } from './UrText'
import UrIcon from '@/components/unretired/UrIcon.tsx'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

type UrSidebarProps = {
    className?: string
}

type SidebarItem = {
    name: string
    onClick: () => void
}

export const UrSidebar = ({ className }: UrSidebarProps) => {
    const navigate = useNavigate()
    const [activeItem, setActiveItem] = useState<string>('메인 페이지')
    const section1Items = [
        {
            name: '메인 페이지',
            onClick: () => {
                setActiveItem('메인 페이지')
                navigate('/lecturer-center/main')
            }
        }
    ]
    const section2Items = [
        {
            name: '강연 | 강의',
            onClick: () => {
                setActiveItem('강연 | 강의')
                navigate('/lecturer-center/lecture')
            }
        },
        {
            name: '성과 분석 (준비중)',
            onClick: () => {
                setActiveItem('성과 분석 (준비중)')
                navigate('/lecturer-center/lecture')
            }
        },
        {
            name: 'Un:Retired 초대',
            onClick: () => {
                setActiveItem('Un:Retired 초대')
                navigate('/lecturer-center/invite')
            }
        }
    ]
    const section3Items = [
        {
            name: '파일 요청 내역',
            onClick: () => {
                setActiveItem('파일 요청 내역')
                navigate('/lecturer-center/file-request')
            }
        },
        {
            name: '주문 및 배송 (준비중)',
            onClick: () => {
                setActiveItem('주문 및 배송 (준비중)')
                navigate('/lecturer-center/order')
            }
        },
        {
            name: '클래스 정산 (준비중)',
            onClick: () => {
                setActiveItem('클래스 정산 (준비중)')
                navigate('/lecturer-center/class-settlement')
            }
        }
    ]
    const section4Items = [
        {
            name: '강사 고객 센터',
            onClick: () => {
                setActiveItem('강사 고객 센터')
                navigate('/lecturer-center/customer-center')
            }
        }
    ]
    return (
        <div
            className={twMerge(
                `bg-ur-white dark:bg-ur-grey-3 text-ur-gray-scale-900 dark:text-ur-white flex w-[360px] flex-col gap-[40px]`,
                className
            )}
        >
            <SidebarSection items={section1Items} activeItem={activeItem} />
            <SidebarSection items={section2Items} activeItem={activeItem} />
            <SidebarSection items={section3Items} activeItem={activeItem} />
            <SidebarSection items={section4Items} activeItem={activeItem} />
        </div>
    )
}

type SidebarSectionProps = {
    className?: string
    items: SidebarItem[]
    activeItem: string
}

const SidebarSection = ({
    className,
    items,
    activeItem
}: SidebarSectionProps) => {
    return (
        <div className={twMerge('flex w-full flex-col', className)}>
            {items.map((item, index) => (
                <SidebarItem
                    key={`${item.name}_${index}`}
                    displayName={item.name}
                    isActive={item.name === activeItem}
                    onClick={item.onClick}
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
                'flex w-full flex-row justify-between p-[16px] text-white',
                isActive
                    ? `bg-ur-primary-1 text-white`
                    : `text-ur-gray-scale-900 dark:text-ur-white bg-transparent`,
                className
            )}
            onClick={onClick}
        >
            <UrText variant={'title-s'} text={displayName} />
        </div>
    )
}
