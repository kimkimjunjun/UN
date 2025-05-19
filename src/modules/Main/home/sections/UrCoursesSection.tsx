import { twMerge } from 'tailwind-merge'
import { UrCourse } from '@/modules/Main/services/mainService.ts'
import { ReactNode } from 'react'
import { UrText } from '@/components/unretired/UrText.tsx'
import { UrCourseCarousel } from '@/modules/Main/components/UrCourseCarousel.tsx'

type UrCoursesSectionProps = {
    className?: string
    courses: UrCourse[]
    title?: string
    filterBar?: ReactNode
}

export const UrCoursesSection = ({
    className,
    courses,
    title,
    filterBar
}: UrCoursesSectionProps) => {
    return (
        <div
            className={twMerge(
                'flex w-full flex-col gap-[24px] overflow-hidden',
                className
            )}
        >
            {title && <UrText text={title} variant={'title-m'} />}
            {filterBar && filterBar}
            {courses.length > 0 ? (
                <UrCourseCarousel courses={courses} />
            ) : (
                <div
                    className={`flex h-[400px] w-full flex-col items-center justify-center`}
                >
                    <UrText text={'콘텐츠가 없습니다'} />
                </div>
            )}
        </div>
    )
}
