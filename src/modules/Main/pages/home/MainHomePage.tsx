import { useMainHomePage } from '@/modules/Main/pages/home/hooks/useMainHomePage.ts'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { UrCoursesSection } from '@/modules/Main/pages/home/sections/UrCoursesSection.tsx'
import { UrMessageBanner } from '@/modules/Main/components/UrMessageBanner.tsx'
import Banner1Image from '@/assets/images/main/banner_1.svg'
import Banner2Image from '@/assets/images/main/banner_2.svg'
import { UrCourseCategoriesFilterBar } from '@/modules/Main/components/UrCourseCategoriesFilterBar.tsx'
import UrPopupModal from '@/components/unretired/UrPopupModal.tsx'
import { useAuthStore } from '@/store/authStore.ts'
import { UrText } from '@/components/unretired/UrText'
// import { useLocation } from 'react-router-dom'
import { useBreakpoint } from '@/hooks/useBreakpoint'

export const MainHomePage = () => {
    const {
        courses,
        categories,
        popularCourses,
        coursesWithBadges,
        previewUsage
    } = useMainHomePage()
    const [showWelcomeModal, setShowWelcomeModal] = useState(false)
    const breakpoint = useBreakpoint()

    const setFirstSignUp = useAuthStore((state) => state.setFirstSignUp)
    const isFirstSignUp = useAuthStore((state) => state.isFirstSignUp)

    useEffect(() => {
        if (isFirstSignUp && previewUsage?.isUsed === false) {
            setShowWelcomeModal(true)
            setFirstSignUp(false)
        }
    }, [isFirstSignUp, previewUsage, setFirstSignUp])

    const handleWelcomeModalClose = () => {
        setShowWelcomeModal(false)
        // setFirstLogin(false)
    }

    //TODO: Temp dev because recommended and popular are empty from server
    const recommendedCourses = coursesWithBadges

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

    // 사용하지 않는 카테고리는 보이지 않게 처리(토스 심사)
    // const filteredCategories = useMemo(() => {
    //     if (!categories || !recommendedCourses) return []

    //     return categories.filter((category) =>
    //         recommendedCourses.some(
    //             (course) =>
    //                 course.mainCategory.mainCategoryId ===
    //                 category.mainCategoryId
    //         )
    //     )
    // }, [recommendedCourses, categories])

    return (
        <div className="h-full w-full">
            <UrPopupModal
                open={showWelcomeModal}
                onOpenChange={setShowWelcomeModal}
                title="첫 가입을 축하합니다!"
                confirmText="확인"
                onConfirm={handleWelcomeModalClose}
            >
                <div className="flex h-[72px] w-full items-center justify-center">
                    <UrText
                        text={
                            '첫 가입 고객을 위한\n1회 무료 수강 쿠폰이 발급되었습니다.\n지금 바로 확인해 보세요! 🎁✨'
                        }
                        variant="body-l"
                        className="text-ur-gray-scale-900 text-center whitespace-pre-wrap"
                    />
                </div>
            </UrPopupModal>
            <div
                className={`mobile:pt-[24px] tablet:pt-[40px] m-auto flex w-full max-w-[1440px] flex-1 flex-col gap-[80px] overflow-hidden px-[16px] pb-[80px]`}
            >
                <UrCoursesSection
                    popular={popularCourses || []}
                    courses={courses || []}
                    itemSize={'lg'}
                />
                <UrCoursesSection
                    courses={filteredRecommendedCourses || []}
                    title={'추천하는 콘텐츠'}
                    itemSize={
                        breakpoint === 'mobile' || breakpoint === 'tablet'
                            ? 'sm'
                            : 'md'
                    }
                    filterBar={
                        <UrCourseCategoriesFilterBar
                            categories={categories || []}
                            selectedCategoryId={selectedCategoryId}
                            onCategorySelected={handleCategorySelected}
                        />
                    }
                    more={true}
                />

                <div
                    className={`flex flex-row flex-wrap gap-x-[24px] gap-y-[8px]`}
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
                        formLink="https://forms.gle/WMZ2Uabdb8qpPTiu8"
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
                        formLink="https://forms.gle/JTXjkWAykA2GjNJM8"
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
