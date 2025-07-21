import { useNavigate, useParams } from 'react-router-dom'
import { UrLoadingSpinner } from '@/modules/Main/components/UrLoadingSpinner.tsx'
import { useCategoryDetailsPage } from '@/modules/Main/pages/category-details/hooks/useCategoryDetailsPage.ts'
import { UrCourseCard } from '@/modules/Main/components/UrCourseCard.tsx'
import { useMainHomePage } from '@/modules/Main/pages/home/hooks/useMainHomePage.ts'
import { useCallback, useMemo, useState } from 'react'
import { UrText } from '@/components/unretired/UrText.tsx'
import UrIcon from '@/components/unretired/UrIcon.tsx'
import { useBreakpoint } from '@/hooks/useBreakpoint'

export const CategoryDetailsPage = () => {
    const breakpoint = useBreakpoint()
    const isMobileOrTablet = breakpoint === 'mobile' || breakpoint === 'tablet'
    const { categoryId } = useParams<{ categoryId: string }>()
    const [isDrawerOpen, setIsDrawerOpen] = useState(false)
    const { categories } = useMainHomePage()
    const { courses, isLoading } = useCategoryDetailsPage(categoryId)
    const navigate = useNavigate()
    const categoryName = useMemo(() => {
        if (!categoryId || !categories) return ''
        return (
            categories.find((c) => `${c.mainCategoryId}` === categoryId)
                ?.name || ''
        )
    }, [categories, categoryId])

    const handleCourseClick = useCallback(
        (courseId: string) => {
            navigate(`/main/lecture/${courseId}`)
        },
        [navigate]
    )

    if (!categories) {
        return <div>로딩중...</div>
    }

    return (
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-[16px] px-[16px] py-[40px]">
            {/* 카테고리 경로 영역: 항상 표시 */}
            <div className="flex w-full items-center gap-[4px]">
                {isMobileOrTablet ? (
                    <button
                        className="flex items-center gap-[4px]"
                        onClick={() => setIsDrawerOpen(true)}
                    >
                        <UrText
                            className="text-ur-gray-scale-500 underline"
                            text="카테고리"
                            variant="body-l"
                        />
                        <UrIcon
                            className="text-ur-gray-scale-500"
                            name="MdChevronRight"
                        />
                    </button>
                ) : (
                    <>
                        <UrText
                            className="text-ur-gray-scale-500"
                            text="카테고리"
                            variant="body-l"
                        />
                        <UrIcon
                            className="text-ur-gray-scale-500"
                            name="MdChevronRight"
                        />
                    </>
                )}

                {/* 상세 카테고리명은 항상 표시 */}
                <UrText
                    className="text-ur-gray-scale-900"
                    text={categoryName}
                    variant="body-l"
                />
            </div>

            {/* 드로어 메뉴 */}
            {isDrawerOpen && (
                <div
                    className="fixed inset-0 z-9999 bg-black/30"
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
                                            WebkitMaskRepeat: 'no-repeat',
                                            WebkitMaskSize: '100% 100%'
                                        }}
                                    />
                                    <UrText
                                        text={c.name}
                                        variant="title-xs"
                                        className={`${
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

            {/* 강의 목록 */}
            {isLoading || !courses ? (
                <div className="flex h-full w-full flex-col items-center justify-center">
                    <UrLoadingSpinner />
                </div>
            ) : courses.length > 0 ? (
                <div className="flex flex-row flex-wrap gap-x-[24px] gap-y-[16px]">
                    {courses.map((c) => (
                        <UrCourseCard
                            key={c.courseId}
                            course={c}
                            size="md"
                            onClick={handleCourseClick}
                        />
                    ))}
                </div>
            ) : (
                <div className="flex h-[400px] w-full flex-col items-center justify-center">
                    <UrText text="해당 영상이 없습니다" />
                </div>
            )}
        </div>
    )
}
