import { twMerge } from 'tailwind-merge'
import { UrPaidCourse } from '@/modules/Main/services/mainService.ts'
import { UrLoadingSpinner } from '@/modules/Main/components/UrLoadingSpinner.tsx'
import { StorageCoursesEmptyIndicator } from '@/modules/Main/pages/storage/components/StorageCoursesEmptyIndicator.tsx'
import { StorageCourseCard } from '@/modules/Main/pages/storage/components/StorageCourseCard.tsx'

type StoragePaidCoursesSectionProps = {
    className?: string
    paidCourses: UrPaidCourse[] | undefined
    onNavigateCourse?: (courseId: number) => void
}

export const StoragePaidCoursesSection = ({
    className,
    paidCourses,
    onNavigateCourse
}: StoragePaidCoursesSectionProps) => {
    return (
        <div
            className={twMerge(
                'flex w-full items-center justify-center overflow-hidden',
                className
            )}
        >
            {paidCourses ? (
                <>
                    {paidCourses.length > 0 ? (
                        <div
                            className={`flex w-full flex-col gap-[24px] overflow-y-auto py-[24px]`}
                        >
                            {paidCourses.map((course, index) => (
                                <StorageCourseCard
                                    key={`${course.courseId}_${index}`}
                                    course={course}
                                    onCourseClick={onNavigateCourse}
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
