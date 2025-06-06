import { useMainHomePage } from '@/modules/Main/pages/home/hooks/useMainHomePage.ts'
import { useCallback, useMemo, useState } from 'react'
import { UrCoursesSection } from '@/modules/Main/pages/home/sections/UrCoursesSection.tsx'
import { UrMessageBanner } from '@/modules/Main/components/UrMessageBanner.tsx'
import Banner1Image from '@/assets/images/main/banner_1.svg'
import Banner2Image from '@/assets/images/main/banner_2.svg'
import { UrCourseCategoriesFilterBar } from '@/modules/Main/components/UrCourseCategoriesFilterBar.tsx'

export const MainHomePage = () => {
    const { courses, categories } = useMainHomePage()

    //TODO: Temp dev because recommended and popular are empty from server
    const recommendedCourses = courses
    const popularCourses = courses

    const [selectedCategoryId, setSelectedCategoryId] = useState<
        number | undefined
    >(undefined)

    const handleCategorySelected = useCallback((categoryId?: number) => {
        setSelectedCategoryId(categoryId)
    }, [])

    const filteredRecommendedCourses = useMemo(() => {
        if (!recommendedCourses) return []
        if (selectedCategoryId === undefined) return recommendedCourses
        return recommendedCourses.filter(
            (rc) => rc.mainCategory.mainCategoryId === selectedCategoryId
        )
    }, [recommendedCourses, selectedCategoryId])

    return (
        <div className="h-full w-full">
            <div
                className={`mobile:pt-[24px] tablet:pt-[40px] m-auto flex w-full max-w-[1440px] flex-1 flex-col gap-[80px] overflow-hidden px-[16px] pb-[80px]`}
            >
                <UrCoursesSection courses={courses || []} itemSize={'lg'} />
                <UrCoursesSection
                    courses={filteredRecommendedCourses || []}
                    title={'저희가 추천하는 콘텐츠에요.'}
                    itemSize={'md'}
                    filterBar={
                        <UrCourseCategoriesFilterBar
                            categories={categories || []}
                            selectedCategoryId={selectedCategoryId}
                            onCategorySelected={handleCategorySelected}
                        />
                    }
                />
                <div
                    className={`flex flex-row flex-wrap gap-x-[40px] gap-y-[8px]`}
                >
                    <UrMessageBanner
                        className={'flex-1'}
                        image={
                            <img
                                src={Banner1Image}
                                alt={'banner1'}
                                className={`aspect-auto h-full`}
                            />
                        }
                        mainText={'보고 싶은 콘텐츠가 있으신가요?'}
                        subText={
                            '여러분의 제안으로 새로운 콘텐츠가 만들어집니다.'
                        }
                    />
                    <UrMessageBanner
                        className={'flex-1'}
                        image={
                            <img
                                src={Banner2Image}
                                alt={'banner2'}
                                className={`aspect-auto h-full`}
                            />
                        }
                        mainText={'Un:Retired 강사모집!'}
                        subText={'50세 이상의 베테랑과 전문가 지식 순환 플렛폼'}
                    />
                </div>
                <UrCoursesSection
                    itemSize={'sm'}
                    courses={popularCourses || []}
                    title={'퇴근 후 이런 콘텐츠는 어때요?'}
                />
            </div>
        </div>
    )
}
