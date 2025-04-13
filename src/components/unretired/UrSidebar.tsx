import { twMerge } from 'tailwind-merge'
import { UrText } from './UrText'
import UrIcon from '@/components/unretired/UrIcon.tsx'

type UrSidebarProps = {
    className?: string
}

export const UrSidebar = ({ className }: UrSidebarProps) => {
    const section1Items = ['메인 페이지']
    const section2Items = [
        '강연 | 강의',
        '성과 분석 (준비중)',
        'Un:Retired 초대'
    ]
    const section3Items = [
        '파일 요청 내역',
        '주문 및 배송 (준비중)',
        '클래스 정산 (준비중)'
    ]
    const section4Items = ['강사 고객 센터']
    return (
        <div
            className={twMerge(`flex w-[360px] flex-col gap-[40px]`, className)}
        >
            <SidebarSection items={section1Items} />
            <SidebarSection items={section2Items} />
            <SidebarSection items={section3Items} />
            <SidebarSection items={section4Items} />
        </div>
    )
}

type SidebarSectionProps = {
    className?: string
    items: string[]
}

const SidebarSection = ({ className, items }: SidebarSectionProps) => {
    return (
        <div className={twMerge('flex w-full flex-col', className)}>
            {items.map((item, index) => (
                <SidebarItem
                    key={`${item}_${index}`}
                    displayName={item}
                    isActive={item === '메인 페이지'}
                />
            ))}
        </div>
    )
}

type SidebarItemProps = {
    className?: string
    displayName: string
    isActive?: boolean
}

const SidebarItem = ({
    className,
    displayName,
    isActive
}: SidebarItemProps) => {
    return (
        <div
            className={twMerge(
                'flex w-full flex-row justify-between p-[16px] text-white',
                isActive ? `bg-ur-primary-1 text-white` : `bg-transparent`,
                className
            )}
        >
            <UrText variant={'title-s'} text={displayName} />
            <UrIcon name={'MdChevronRight'} />
        </div>
    )
}
