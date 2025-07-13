import { UrLikedCourse } from '@/modules/Main/services/mainService.ts'
import { twMerge } from 'tailwind-merge'
import UrIcon from '@/components/unretired/UrIcon.tsx'
import { UrText } from '@/components/unretired/UrText.tsx'
import { utcToKstDate } from '@/utils/timeUtils'

type StorageCourseCardProps = {
    className?: string
    course: UrLikedCourse
    onCourseClick?: (courseId: number) => void
    onRemoveClick?: (courseId: number) => void
    onPinToggle?: (courseId: number, pinned: boolean) => void
}

export const StorageCourseCard = ({
    className,
    course,
    onCourseClick,
    onRemoveClick,
    onPinToggle
}: StorageCourseCardProps) => {
    const formattedDate = (date: Date) => {
        return utcToKstDate(date).format('YY. M. DD')
    }
    return (
        <div
            className={twMerge(
                'border-ur-gray-scale flex cursor-pointer flex-row gap-[12px] rounded-[12px] border-[1px] px-[12px] py-[16px]',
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

                {course.isPinned && (
                    <button
                        onClick={(e) => {
                            e.stopPropagation()
                            onPinToggle?.(course.courseId, course.isPinned)
                        }}
                        className="absolute top-[8px] left-[8px] h-[32px] w-[32px] cursor-pointer"
                    >
                        <UrIcon
                            name={'MdPushPin'}
                            size={20}
                            className={twMerge(
                                'text-ur-white transition-colors',
                                course.isPinned
                                    ? 'text-ur-primary'
                                    : 'text-ur-white'
                            )}
                        />
                    </button>
                )}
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
                {course.expiredAt && (
                    <span>
                        {course.isExpired ? (
                            <UrText
                                text="수강 기간 만료"
                                variant="title-xxxs"
                                className="text-ur-red-scale-300"
                            />
                        ) : (
                            <UrText
                                text={`수강 기간: ${formattedDate(course.createdAt)} - ${formattedDate(course.expiredAt)}`}
                                variant="title-xxxs"
                                className="text-ur-gray-scale-600"
                            />
                        )}
                    </span>
                )}
            </div>
        </div>
    )
}
