import Logo from '@/assets/images/main/main_logo_with_text_horiz.png'
import { UrText } from '@/components/unretired/UrText.tsx'
import { MdAccountCircle, MdNotifications } from 'react-icons/md'
import { twMerge } from 'tailwind-merge'
import { useWindowDimensions } from '@/hooks/useWindowDimensions.ts'
import { MainNavMenuItem } from '@/modules/Main/layouts/MainLayout.tsx'
import { MAIN_TABLET_LAYOUT_BREAKPOINT } from '@/modules/Main/config/main.config.ts'
import { useMemo } from 'react'
import { useBreakpoint } from '@/hooks/useBreakpoint'
import { IoIosMenu } from 'react-icons/io'

type UrMainHeaderProps = {
    className?: string
    navItems: MainNavMenuItem[]
    onAlarmClick?: () => void
    onProfileClick?: () => void
}

export const UrMainHeader = ({
    className,
    navItems,
    onAlarmClick,
    onProfileClick
}: UrMainHeaderProps) => {
    const breakpoint = useBreakpoint()
    const { width: windowWidth } = useWindowDimensions()
    const homeNavItem = navItems.find((item) => item.id === 'home')
    const navItemsToShow = useMemo(() => {
        return navItems.filter((item) => item.id !== 'home')
    }, [navItems])

    return (
        <div
            className={twMerge(
                `border-b-ur-gray-scale-300 bg-ur-gray-scale-100 sticky top-0 z-100 box-border w-full border-b-[1px] px-[10px] py-[25px]`,
                className
            )}
        >
            <div
                className={`mobile:px-[16px] m-auto flex max-w-[1440px] flex-row items-center justify-between`}
            >
                <div className={`flex flex-row items-center gap-[80px]`}>
                    <button
                        className={`cursor-pointer transition-opacity hover:opacity-60`}
                        onClick={(e) => {
                            e.preventDefault()
                            e.stopPropagation()
                            homeNavItem?.onClick?.(homeNavItem.id)
                        }}
                    >
                        <img
                            src={Logo}
                            alt={'logo'}
                            className={`h-[24px] w-[146px]`}
                        />
                    </button>
                    {windowWidth >= MAIN_TABLET_LAYOUT_BREAKPOINT && (
                        <div
                            className={`flex flex-row items-center gap-[40px]`}
                        >
                            {navItemsToShow.map((item) => (
                                <button
                                    key={item.id}
                                    className={`cursor-pointer transition-opacity hover:opacity-60`}
                                    onClick={(e) => {
                                        e.preventDefault()
                                        e.stopPropagation()
                                        item.onClick?.(item.id)
                                    }}
                                >
                                    <UrText
                                        text={item.displayText}
                                        variant={'title-s'}
                                    />
                                </button>
                            ))}
                        </div>
                    )}
                </div>
                {breakpoint !== 'web' && (
                    <>
                        <IoIosMenu size={24} />
                    </>
                )}
                {breakpoint === 'web' && (
                    <div className={`flex flex-row items-center gap-[18px]`}>
                        <MdNotifications
                            className={'text-ur-gray-scale-600 size-[24px]'}
                            onClick={onAlarmClick}
                        />
                        <MdAccountCircle
                            className={'text-ur-gray-scale-600 size-[24px]'}
                            onClick={onProfileClick}
                        />
                    </div>
                )}
            </div>
        </div>
    )
}
