import { twMerge } from 'tailwind-merge'
import { UrCourse } from '@/modules/Main/services/mainService.ts'
import { ReactNode } from 'react'
import { UrText } from '@/components/unretired/UrText.tsx'
import { UrCourseCarousel } from '@/modules/Main/components/UrCourseCarousel.tsx'
import { useNavigate } from 'react-router-dom'

type UrCoursesSectionProps = {
    className?: string
    courses: UrCourse[]
    title?: string
    filterBar?: ReactNode
    itemSize?: 'lg' | 'md' | 'sm'
    more?: boolean
    popular?: UrCourse[]
}

export const UrCoursesSection = ({
    className,
    courses,
    title,
    filterBar,
    itemSize = 'lg',
    popular,
    more
}: UrCoursesSectionProps) => {
    const navigate = useNavigate()
    return (
        <div
            className={twMerge(
                'flex w-full flex-col gap-[24px] overflow-hidden',
                className
            )}
        >
            <div
                className={more ? 'flex flex-row items-center' : ''}
                onClick={() => navigate('/main/category/2')}
            >
                {title && <UrText text={title} variant={'title-m'} />}
                {more && (
                    <UrText
                        text={'더보기'}
                        variant="title-xxs"
                        className="ml-auto cursor-pointer"
                    />
                )}
            </div>

            {filterBar && filterBar}
            {(popular ?? courses).length > 0 ? (
                <UrCourseCarousel
                    courses={popular ?? courses}
                    itemSize={itemSize}
                />
            ) : (
                <div className="flex h-[300px] w-full flex-col items-center justify-center">
                    <UrText text="좋은 콘텐츠는 시간과 정성으로 빚어집니다. 곧 만나요 🌱" />
                </div>
            )}
        </div>
    )
}
