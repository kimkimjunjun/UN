import { useNavigate, useParams } from 'react-router-dom'
import { UrLoadingSpinner } from '@/modules/Main/components/UrLoadingSpinner.tsx'
import { useCategoryDetailsPage } from '@/modules/Main/pages/category-details/hooks/useCategoryDetailsPage.ts'
import { UrCourseCard } from '@/modules/Main/components/UrCourseCard.tsx'
import { useMainHomePage } from '@/modules/Main/pages/home/hooks/useMainHomePage.ts'
import { useCallback, useMemo } from 'react'
import { UrText } from '@/components/unretired/UrText.tsx'
import UrIcon from '@/components/unretired/UrIcon.tsx'

export const CategoryDetailsPage = () => {
    const { categoryId } = useParams<{ categoryId: string }>()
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

    return (
        <div
            className={`mx-auto flex w-full max-w-[1440px] flex-col gap-[16px] px-[16px] py-[40px]`}
        >
            <div className={`flex w-full flex-row gap-[4px]`}>
                <UrText
                    className={`text-ur-gray-scale-500`}
                    text={'카테고리'}
                    variant={'body-l'}
                />
                <UrIcon
                    className={'text-ur-gray-scale-500'}
                    name={'MdChevronRight'}
                />
                <UrText
                    className={`text-ur-gray-scale-900`}
                    text={categoryName}
                    variant={'body-l'}
                />
            </div>
            {isLoading || !courses ? (
                <div
                    className={`flex h-full w-full flex-col items-center justify-center`}
                >
                    <UrLoadingSpinner />
                </div>
            ) : (
                <>
                    {courses.length > 0 ? (
                        <div
                            className={`flex flex-row flex-wrap gap-x-[24px] gap-y-[16px]`}
                        >
                            {courses.map((c) => (
                                <UrCourseCard
                                    key={c.courseId}
                                    course={c}
                                    size={'md'}
                                    onClick={handleCourseClick}
                                />
                            ))}
                        </div>
                    ) : (
                        <div
                            className={`flex h-[400px] w-full flex-col items-center justify-center`}
                        >
                            <UrText text={'해당 영상이 없습니다'} />
                        </div>
                    )}
                </>
            )}
        </div>
    )
}
