import { UrLikedCourse } from '@/modules/Main/services/mainService.ts'
import { twMerge } from 'tailwind-merge'
import UrIcon from '@/components/unretired/UrIcon.tsx'
import { UrText } from '@/components/unretired/UrText.tsx'

type StorageCourseCardProps = {
    className?: string
    course: UrLikedCourse
    onCourseClick?: (courseId: number) => void
    onRemoveClick?: (courseId: number) => void
}

export const StorageCourseCard = ({
    className,
    course,
    onCourseClick,
    onRemoveClick
}: StorageCourseCardProps) => {
    return (
        <div
            className={twMerge(
                'border-ur-gray-scale border-ur-gray-scale-400 flex cursor-pointer flex-row gap-[12px] rounded-[12px] border-[1px] px-[12px] py-[16px]',
                'hover:opacity-80',
                'transition-opacity duration-200 ease-in-out',
                className
            )}
            onClick={() => onCourseClick?.(course.courseId)}
        >
            <div
                className={`relative h-[92px] w-[92px] overflow-clip rounded-[8px]`}
            >
                <img
                    src={course.thumbnailUrl}
                    alt={'courseImage'}
                    className={`mx-auto h-full object-cover`}
                />
                <UrIcon
                    className={`text-ur-white absolute top-[8px] left-[8px] rounded-full outline-2 outline-offset-2 outline-red-600`}
                    size={16}
                    name={'MdPushPin'}
                />
                <UrText
                    text={'백엔드 진행 대기'}
                    variant={'body-s'}
                    className={`absolute top-7 left-0 bg-black text-red-600`}
                />
            </div>
            <div className={`flex flex-1 flex-col justify-between`}>
                <div className={`flex w-full flex-col gap-[4px]`}>
                    <div
                        className={`relative flex w-full flex-row justify-between`}
                    >
                        <UrText text={course.mainTitle} variant={'title-xs'} />
                        {onRemoveClick && (
                            <button
                                onClick={() => {
                                    onRemoveClick(course.courseId)
                                }}
                            >
                                <UrIcon
                                    name={'MdClear'}
                                    size={24}
                                    className={`text-ur-gray-scale-600 cursor-pointer transition-opacity hover:opacity-60`}
                                />
                            </button>
                        )}
                    </div>
                    <UrText
                        text={course.subTitle}
                        variant={'body-m'}
                        className={'text-ur-gray-scale-600'}
                    />
                </div>
                <span>
                    <UrText
                        text={`수강 기간: 25.5.17 - 26.5.17`}
                        variant={'title-xxxs'}
                        className={'text-ur-gray-scale-600'}
                    />
                    <UrText
                        text={`<- 백엔드 진행 대기`}
                        variant={'title-xxxs'}
                        className={'ms-[8px] text-red-600'}
                    />
                </span>
            </div>
        </div>
    )
}
