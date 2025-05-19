import { UrLecturerCenterCard } from '@/components/unretired/UrLecturerCenterCard.tsx'
import { UrText } from '@/components/unretired/UrText.tsx'
import { UrButton } from '@/components/unretired/UrButton.tsx'
import { useCallback } from 'react'
import { MdChevronLeft, MdMoreVert } from 'react-icons/md'
import { useQuery } from '@tanstack/react-query'
import { fetchMyCourses } from '@/services/lecturerCenterService.ts'

export const LecturerCenterMyApplyPage = () => {
    const { data: myCourses } = useQuery({
        queryKey: ['lectureCenter', 'myApply'],
        queryFn: fetchMyCourses
    })

    const handleNewApplicationClick = useCallback(() => {
        alert('new application')
    }, [])

    const handleBackClick = useCallback(() => {
        alert('back')
    }, [])

    return (
        <div className={`flex flex-col gap-[40px]`}>
            <div
                className={`flex cursor-pointer flex-row items-center gap-[24px]`}
                onClick={handleBackClick}
            >
                <MdChevronLeft className={`h-[24px] w-[24px]`} />
                <UrText text={'내 지원서 열람하기'} variant={'heading-s'} />
            </div>
            <div className={`flex h-fit w-full flex-row flex-wrap gap-[40px]`}>
                <UrLecturerCenterCard
                    variant={'neutral'}
                    action={
                        <UrButton
                            className={`w-full`}
                            text={'새 지원서 작성'}
                            variant={'solid-neutral'}
                            onClick={handleNewApplicationClick}
                        />
                    }
                >
                    <UrText
                        className={'text-ur-gray-scale-600 mb-[16px]'}
                        text={'새 지원서 작성하기'}
                        variant={'title-m'}
                    />
                </UrLecturerCenterCard>
                {myCourses?.map((course) => {
                    const variant =
                        course.type === 'long' ? 'secondary' : 'primary'
                    const tagText =
                        course.type === 'long'
                            ? '장 시간 커리큘럼'
                            : '단 시간 커리큘럼'
                    return (
                        <UrLecturerCenterCard
                            key={course.id}
                            variant={variant}
                            tagText={tagText}
                            action={
                                <UrButton
                                    className={`w-full`}
                                    text={'내 지원서 열람'}
                                    variant={`solid-${variant}`}
                                    onClick={handleNewApplicationClick}
                                />
                            }
                            footer={
                                <div
                                    className={`text-ur-gray-scale-600 flex w-full flex-row justify-between`}
                                >
                                    <UrText
                                        text={`제출일: ${course.submittedDate}`}
                                    />
                                    {/*TODO: Make an IconButton component*/}
                                    <div
                                        className={`bg-ur-gray-scale-200 p- flex h-[32px] w-[32px] items-center justify-center rounded-[4px] p-[4px]`}
                                    >
                                        <MdMoreVert />
                                    </div>
                                </div>
                            }
                        >
                            <UrText
                                className={'mb-[16px]'}
                                text={'강연 기획하기'}
                                variant={'title-m'}
                            />
                        </UrLecturerCenterCard>
                    )
                })}
            </div>
        </div>
    )
}
