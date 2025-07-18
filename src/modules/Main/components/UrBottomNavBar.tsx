import { twMerge } from 'tailwind-merge'
import { MainNavMenuItem } from '@/modules/Main/layouts/MainLayout.tsx'
import { UrText } from '@/components/unretired/UrText.tsx'

type UrBottomNavBarProps = {
    className?: string
    navItems: MainNavMenuItem[]
}

export const UrBottomNavBar = ({
    className,
    navItems
}: UrBottomNavBarProps) => {
    return (
        <nav
            className={twMerge(
                'bg-ur-gray-scale-100 text-ur-gray-scale-600 sticky bottom-0 z-100 flex w-full flex-row items-center justify-around',
                className
            )}
        >
            {navItems.map((item) => {
                return (
                    <div
                        key={item.id}
                        className={`flex h-[60px] flex-col items-center justify-center`}
                        onClick={(e) => {
                            e.preventDefault()
                            e.stopPropagation()
                            item.onClick?.(item.id)
                        }}
                    >
                        <img
                            src={item.iconUrl}
                            alt={item.id}
                            className={`h-[24px] w-[24px]`}
                        />
                        <UrText
                            text={item.displayText}
                            variant={'body-s'}
                            // className={`text-ur-gray-scale-600`}
                        />
                    </div>
                )
            })}
        </nav>
    )
}
