import { UrText } from '@/components/unretired/UrText'
import { useCallback, useState } from 'react'
import { useMainStoragePage } from '@/modules/Main/pages/storage/hooks/useMainStoragePage.ts'
import { StoragePaidCoursesSection } from '@/modules/Main/pages/storage/sections/StoragePaidCoursesSection.tsx'
import { StorageLikedCoursesSection } from '@/modules/Main/pages/storage/sections/StorageLikedCoursesSection.tsx'
import { useNavigate } from 'react-router-dom'
import ExpertLearnerEmoji from '@/assets/images/main/level-emojis/expert_learner_emoji.png'
import { UrLessonProgressSection } from '@/modules/Main/components/UrLessonProgressSection.tsx'
import { useBreakpoint } from '@/hooks/useBreakpoint'

export const StoragePage = () => {
    const navigate = useNavigate()
    const breakpoint = useBreakpoint()

    const { paidCourses, likedCourses, unlikeCourse, pinCourse, unpinCourse } =
        useMainStoragePage()
    const [activeTab, setActiveTab] = useState<'paidCourses' | 'likedCourses'>(
        'paidCourses'
    )

    const handleRemoveCourse = useCallback(
        async (courseId: number) => {
            await unlikeCourse(courseId)
        },
        [unlikeCourse]
    )

    const handleNavigateCourse = useCallback(
        async (courseId: number) => {
            navigate(`/main/storage/${courseId}`)
        },
        [navigate]
    )

    const handleLikedCourseClick = useCallback(
        (courseId: number) => {
            navigate(`/main/lecture/${courseId}`)
        },
        [navigate]
    )

    const handlePinToggle = useCallback(
        (courseId: number, isPinned: boolean) => {
            if (isPinned) {
                unpinCourse(courseId)
            } else {
                pinCourse(courseId)
            }
        },
        [pinCourse, unpinCourse]
    )
    return (
        <div className="flex h-full w-full items-center justify-center">
            <div className="h-full w-full max-w-[680px] px-[16px] py-[40px]">
                <UrLessonProgressSection
                    className={`h-fit`}
                    levelEmojiImageSrc={ExpertLearnerEmoji}
                    emojiLabelText={'전문가'}
                    emojiLabelColor={'bg-ur-orange-scale-500'}
                    emojiBackgroundColor={'bg-ur-orange-scale-300/40'}
                />
                {/*Tab Bar*/}
                <div className="flex w-full">
                    <div className="relative flex w-full justify-between">
                        <button
                            onClick={() => setActiveTab('paidCourses')}
                            className={`relative flex-1/2 bg-transparent py-[16px] focus:border-none ${
                                activeTab === 'paidCourses'
                                    ? 'text-ur-gray-scale-900'
                                    : 'text-ur-gray-scale-600'
                            }`}
                        >
                            <UrText text={`내 콘텐츠`} variant="title-xs" />
                        </button>
                        <button
                            onClick={() => setActiveTab('likedCourses')}
                            className={`relative flex-1/2 bg-transparent py-[16px] focus:border-none ${
                                activeTab === 'likedCourses'
                                    ? 'text-ur-gray-scale-900'
                                    : 'text-ur-gray-scale-600'
                            }`}
                        >
                            <UrText text={`찜한 콘텐츠`} variant={'title-xs'} />
                        </button>
                        <div
                            className="bg-ur-primary absolute bottom-0 h-[2px] transition-all duration-300 ease-in-out"
                            style={{
                                left:
                                    activeTab === 'paidCourses' ? '0%' : '50%',
                                width: '50%'
                            }}
                        />
                    </div>
                </div>
                {activeTab === 'paidCourses' ? (
                    <StoragePaidCoursesSection
                        paidCourses={paidCourses}
                        onNavigateCourse={handleNavigateCourse}
                        onPinToggle={handlePinToggle}
                    />
                ) : (
                    <StorageLikedCoursesSection
                        likedCourses={likedCourses}
                        onCourseClick={handleLikedCourseClick}
                        onRemoveCourse={handleRemoveCourse}
                    />
                )}
            </div>
        </div>
    )
}
