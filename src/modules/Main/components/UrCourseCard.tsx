import { UrCourse } from '@/modules/Main/services/mainService.ts'
import { twMerge } from 'tailwind-merge'
import { UrText } from '@/components/unretired/UrText.tsx'
import { UrChip } from '@/components/unretired/UrChip.tsx'
import { useBreakpoint } from '@/hooks/useBreakpoint'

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
    const breakpoint = useBreakpoint()
    const widthStyle = widthStyles[size]
    // const heightStyle = heightStyles[size]
    const imgHeightStyle = imgHeightStyles[size]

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
                            WebkitMaskImage: `url(${course.mainCategory.imageUrl})`,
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
                    src={course.thumbnail}
                    alt={course.thumbnailTitle}
                />

                {size === 'lg' && (
                    <>
                        <div
                            className={`absolute inset-0 z-10 bg-gradient-to-b from-transparent to-black`}
                        />
                        <div
                            className={
                                'absolute start-[16px] top-[16px] z-20 flex flex-row gap-[8px]'
                            }
                        >
                            {course.tags.map((tag) => (
                                <UrChip
                                    key={tag.text}
                                    className={twMerge('', tag.color)}
                                    text={tag.text}
                                    size={'sm'}
                                />
                            ))}
                        </div>
                        <UrText
                            className={
                                'text-ur-white absolute right-[16px] bottom-[16px] left-[16px] z-20'
                            }
                            text={course.thumbnailTitle}
                            variant={
                                breakpoint === 'mobile' ? 'title-m' : 'title-l'
                            }
                        />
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
                            variant={'title-xs'}
                        />
                    )}
                    {size === 'md' && (
                        <UrText text={course.subTitle} variant={'body-l'} />
                    )}
                </div>
                {size === 'md' && (
                    <div className={'flex flex-row gap-[8px]'}>
                        {course.tags.map((tag) => (
                            <UrChip
                                key={tag.text}
                                className={twMerge('', tag.color)}
                                text={tag.text}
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
const heightStyles: Record<'lg' | 'md' | 'sm', string> = {
    lg: 'h-[442px]',
    md: 'h-[200px]',
    sm: 'h-[140px]'
}
const imgHeightStyles: Record<'lg' | 'md' | 'sm', string> = {
    lg: 'mobile:h-[194.75px] tablet:h-[380px]',
    md: 'h-[200px]',
    sm: 'h-[140px]'
}
