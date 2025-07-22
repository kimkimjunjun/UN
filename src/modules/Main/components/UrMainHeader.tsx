import Logo from '@/assets/images/main/main_logo_with_text_horiz.png'
import { UrText } from '@/components/unretired/UrText.tsx'
import { MdAccountCircle } from 'react-icons/md'
import { twMerge } from 'tailwind-merge'
import { useWindowDimensions } from '@/hooks/useWindowDimensions.ts'
import { MainNavMenuItem } from '@/modules/Main/layouts/MainLayout.tsx'
import { MAIN_TABLET_LAYOUT_BREAKPOINT } from '@/modules/Main/config/main.config.ts'
import { useMemo, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { UrCategoryMenuBar } from '@/modules/Main/components/UrCategoryMenuBar.tsx'
import { UrButton } from '@/components/unretired/UrButton'
import { useAuthStore } from '@/store/authStore'
import UrIcon from '@/components/unretired/UrIcon'
import { useMainHomePage } from '../pages/home/hooks/useMainHomePage'

type UrMainHeaderProps = {
    className?: string
    navItems: MainNavMenuItem[]
    onAlarmClick?: () => void
    onProfileClick?: () => void
}

export const UrMainHeader = ({
    className,
    navItems,
    onProfileClick
}: UrMainHeaderProps) => {
    const navigate = useNavigate()
    const { width: windowWidth } = useWindowDimensions()
    const { isLoggedIn } = useAuthStore()
    const { categories } = useMainHomePage()
    const { categoryId } = useParams<{ categoryId: string }>()
    const navItemsToShow = useMemo(() => {
        return navItems.filter((item) => item.id !== 'home')
    }, [navItems])

    const [isCategoryMenuOpen, setIsCategoryMenuOpen] = useState(false)
    const [isDrawerOpen, setIsDrawerOpen] = useState(false)
    const categorySubMenuHideTimeout = useRef<NodeJS.Timeout | null>(null)

    const handleCategoryMouseEnter = () => {
        if (categorySubMenuHideTimeout.current) {
            clearTimeout(categorySubMenuHideTimeout.current)
            categorySubMenuHideTimeout.current = null
        }
        setIsCategoryMenuOpen(true)
    }

    const handleCategoryMouseLeave = () => {
        if (categorySubMenuHideTimeout.current) {
            clearTimeout(categorySubMenuHideTimeout.current)
            categorySubMenuHideTimeout.current = null
        }
        categorySubMenuHideTimeout.current = setTimeout(() => {
            setIsCategoryMenuOpen(false)
        }, 500)
    }

    if (!categories) {
        return <div>로딩중...</div>
    }

    return (
        <div
            className={twMerge(
                `border-b-ur-gray-scale-300 bg-ur-gray-scale-100 sticky top-0 z-100 box-border w-full border-b-[1px] px-[10px]`,
                className
            )}
        >
            <div
                className={twMerge(
                    `m-auto flex max-w-[1440px] flex-row items-center justify-between px-[16px] py-[16px]`,
                    `web:py-[28px]`
                )}
            >
                <div
                    className={twMerge(
                        `flex flex-row items-center gap-[80px]`,
                        windowWidth <= MAIN_TABLET_LAYOUT_BREAKPOINT &&
                            'gap-[24px]'
                    )}
                >
                    {windowWidth <= MAIN_TABLET_LAYOUT_BREAKPOINT && (
                        <UrIcon
                            name="three_line_icon"
                            size={24}
                            onClick={() => setIsDrawerOpen(true)}
                        />
                    )}
                    {/* 드로어 메뉴 */}
                    {isDrawerOpen && (
                        <div
                            className="fixed inset-0 z-10001 bg-black/30"
                            onClick={() => setIsDrawerOpen(false)}
                        >
                            <div
                                className="absolute top-0 left-0 h-screen w-full overflow-y-auto bg-white p-6"
                                onClick={(e) => e.stopPropagation()}
                            >
                                {/* 상단 뒤로가기 + 중앙 타이틀 */}
                                <div className="relative mb-6 flex h-[24px] items-center justify-center">
                                    {/* 가운데 정렬된 텍스트 */}
                                    <UrText
                                        text="카테고리"
                                        variant="title-s"
                                        className="text-ur-gray-scale-900 absolute left-1/2 -translate-x-1/2"
                                    />
                                    {/* 왼쪽 아이콘 */}
                                    <UrIcon
                                        name="prev_icon"
                                        size={24}
                                        className="absolute left-0 cursor-pointer"
                                        onClick={() => setIsDrawerOpen(false)}
                                    />
                                </div>

                                {/* 카테고리 목록 */}
                                <ul className="flex flex-col gap-4">
                                    {categories.map((c) => (
                                        <li
                                            key={c.mainCategoryId}
                                            className="flex cursor-pointer items-center gap-[12px] py-4"
                                            onClick={() => {
                                                navigate(
                                                    `/main/category/${c.mainCategoryId}`
                                                )
                                                setIsDrawerOpen(false)
                                            }}
                                        >
                                            <div
                                                className="bg-ur-gray-scale-600 h-[24px] w-[24px] shrink-0"
                                                style={{
                                                    WebkitMaskImage: `url(${c.imageUrl})`,
                                                    WebkitMaskRepeat:
                                                        'no-repeat',
                                                    WebkitMaskSize: '100% 100%'
                                                }}
                                            />
                                            <UrText
                                                text={c.name}
                                                variant="title-xs"
                                                className={`${
                                                    categoryId &&
                                                    c.mainCategoryId ===
                                                        Number(categoryId)
                                                        ? 'text-ur-primary-1 font-bold'
                                                        : 'text-ur-gray-scale-900'
                                                }`}
                                            />
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    )}
                    <img
                        src={Logo}
                        alt={'logo'}
                        className={`h-[24px] w-[146px] cursor-pointer transition-opacity hover:opacity-60`}
                        onClick={() => navigate('/main')}
                    />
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
                            <div
                                onMouseEnter={handleCategoryMouseEnter}
                                onMouseLeave={handleCategoryMouseLeave}
                            >
                                <UrText
                                    text={'카테고리'}
                                    variant={'title-s'}
                                    className="cursor-pointer"
                                />
                                {isCategoryMenuOpen && (
                                    <div className="border-t-ur-gray-scale-300 absolute top-[100%] right-0 left-0 z-50 border-t-[1px]">
                                        <UrCategoryMenuBar
                                            className={`px-[10px] py-[24px]`}
                                        />
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
                {/* {breakpoint !== 'web' && (
                    <>
                        <IoIosMenu size={24} />
                    </>
                )} */}
                {/* {breakpoint === 'web' && ( */}
                <div className={`flex flex-row items-center gap-[18px]`}>
                    {/* <MdNotifications
                        className={'text-ur-gray-scale-600 size-[24px]'}
                        onClick={onAlarmClick}
                    /> */}
                    {isLoggedIn ? (
                        <MdAccountCircle
                            className={'text-ur-gray-scale-600 size-[24px]'}
                            onClick={onProfileClick}
                        />
                    ) : (
                        <UrButton
                            onClick={() => navigate('/main/login')}
                            text="로그인"
                            variant="solid-secondary"
                            className="bg-ur-secondary flex rounded-[12px] px-[24px] py-[10px]"
                        />
                    )}
                </div>
                {/* )} */}
            </div>
        </div>
    )
}
