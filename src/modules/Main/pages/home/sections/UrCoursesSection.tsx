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
    itemSize?: 'lg' | 'md' | 'sm'
}

export const UrCoursesSection = ({
    className,
    courses,
    title,
    filterBar,
    itemSize = 'lg'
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
                <UrCourseCarousel courses={courses} itemSize={itemSize} />
            ) : (
                <div
                    className={`flex h-[300px] w-full flex-col items-center justify-center`}
                >
                    <UrText text={'열심히 콘텐츠를 만들어 가고 있어요!'} />
                </div>
            )}
        </div>
    )
}
