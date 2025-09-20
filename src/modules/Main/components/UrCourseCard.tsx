import { UrCourse } from '@/modules/Main/services/mainService.ts'
import { twMerge } from 'tailwind-merge'
import { UrText } from '@/components/unretired/UrText.tsx'
import { UrChip } from '@/components/unretired/UrChip.tsx'

type UrCourseCardProps = {
    className?: string
    course: UrCourse
    size: 'lg' | 'md' | 'sm'
    onClick?: (courseId: string) => void
}

export const UrCourseCard = ({
    className,
    course,
    size = 'md',
    onClick
}: UrCourseCardProps) => {
    const widthStyle = widthStyles[size]
    const imgHeightStyle = imgHeightStyles[size]
    console.log(course)
    return (
        <div
            className={twMerge(
                'flex shrink-0 flex-col gap-[8px]',
                'cursor-pointer transition-opacity',
                widthStyle,
                className
            )}
            onClick={() => {
                onClick?.(`${course.courseId}`)
            }}
        >
            {/* 카테고리 */}
            {size !== 'lg' && (
                <div className={`flex flex-row gap-[5px]`}>
                    <div
                        className={'bg-ur-gray-scale-600 h-[24px] w-[24px]'}
                        style={{
                            WebkitMaskImage: `url(https://cdn.unretired.co.kr${course.mainCategory.imageUrl.path})`,
                            WebkitMaskRepeat: 'no-repeat',
                            WebkitMaskSize: '100% 100%'
                        }}
                    />
                    <UrText text={course.mainCategory.name} />
                </div>
            )}
            <div
                className={twMerge(
                    `relative w-full overflow-hidden rounded-[12px]`
                )}
            >
                <img
                    className={twMerge(`w-full object-cover`, imgHeightStyle)}
                    src={`https://cdn.unretired.co.kr${course.thumbnail.path}`}
                    alt={course.thumbnailTitle}
                />

                {/* 인기 콘텐츠 배너 */}
                {size === 'lg' && (
                    <>
                        <div
                            className={
                                'absolute start-[16px] top-[16px] z-20 flex flex-row gap-[8px]'
                            }
                        >
                            <UrChip
                                className={twMerge('', 'bg-ur-red-scale-300')}
                                text={'인기콘텐츠'}
                                size={'sm'}
                            />
                        </div>
                    </>
                )}
            </div>
            <div className={`flex flex-col gap-[8px]`}>
                <div className={`flex flex-col`}>
                    {size === 'lg' && (
                        <>
                            <UrText
                                text={course.mainTitle}
                                variant={'body-xl'}
                            />
                            <UrText text={course.subTitle} variant={'body-l'} />
                        </>
                    )}
                    {size === 'sm' && (
                        <UrText
                            text={course.thumbnailTitle}
                            variant={'body-m'}
                        />
                    )}
                    {size === 'md' && (
                        <UrText text={course.subTitle} variant={'body-m'} />
                    )}
                </div>
                {size === 'md' && course.tags && (
                    <div className={'flex flex-row gap-[8px]'}>
                        {course.badges
                            ?.filter((badge) => badge.name !== '인기 콘텐츠')
                            .map((badge) => (
                                <UrChip
                                    key={badge.badgeId}
                                    backgroundColor={badge.color}
                                    text={badge.name}
                                    size={'sm'}
                                />
                            ))}
                    </div>
                )}
            </div>
        </div>
    )
}

const widthStyles: Record<'lg' | 'md' | 'sm', string> = {
    lg: 'mobile:w-[328px] tablet:w-[640px]',
    md: 'w-[334px]',
    sm: 'w-[240px]'
}
const imgHeightStyles: Record<'lg' | 'md' | 'sm', string> = {
    lg: 'mobile:h-[194.75px] tablet:h-[380px]',
    md: 'h-[200px]',
    sm: 'h-[140px]'
}
