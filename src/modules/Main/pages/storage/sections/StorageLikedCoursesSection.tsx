import { twMerge } from 'tailwind-merge'
import { UrLikedCourse } from '@/modules/Main/services/mainService.ts'
import { StorageCourseCard } from '@/modules/Main/pages/storage/components/StorageCourseCard.tsx'
import { StorageCoursesEmptyIndicator } from '@/modules/Main/pages/storage/components/StorageCoursesEmptyIndicator.tsx'
import { UrLoadingSpinner } from '@/modules/Main/components/UrLoadingSpinner.tsx'

type StorageLikedCoursesSectionProps = {
    className?: string
    likedCourses: UrLikedCourse[] | undefined
    onCourseClick?: (courseId: number) => void
    onRemoveCourse?: (courseId: number) => void
    onPinToggle?: (courseId: number, pinned: boolean) => void
}

export const StorageLikedCoursesSection = ({
    className,
    likedCourses,
    onCourseClick,
    onRemoveCourse
}: StorageLikedCoursesSectionProps) => {
    return (
        <div
            className={twMerge(
                'flex w-full items-center justify-center overflow-hidden',
                className
            )}
        >
            {likedCourses ? (
                <>
                    {likedCourses.length > 0 ? (
                        <div
                            className={`flex w-full flex-col gap-[24px] overflow-y-auto py-[24px]`}
                        >
                            {likedCourses.map((course, index) => (
                                <StorageCourseCard
                                    key={`${course.courseId}_${index}`}
                                    course={course}
                                    onCourseClick={onCourseClick}
                                    onRemoveClick={onRemoveCourse}
                                />
                            ))}
                        </div>
                    ) : (
                        <StorageCoursesEmptyIndicator />
                    )}
                </>
            ) : (
                <UrLoadingSpinner />
            )}
        </div>
    )
}
