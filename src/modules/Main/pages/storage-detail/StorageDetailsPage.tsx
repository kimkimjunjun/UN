import { useNavigate, useParams } from 'react-router-dom'
import { useStorageDetailsPage } from '@/modules/Main/pages/storage-detail/hooks/useStorageDetailsPage.ts'
import UrIcon from '@/components/unretired/UrIcon.tsx'
import { UrText } from '@/components/unretired/UrText.tsx'
import { UrLoadingSpinner } from '@/modules/Main/components/UrLoadingSpinner.tsx'
import { CourseEpisodeCard } from '@/modules/Main/pages/storage-detail/components/CourseEpisodeCard.tsx'
import { useCallback, useEffect, useState } from 'react'
import { twMerge } from 'tailwind-merge'

export const StorageDetailsPage = () => {
    const { courseId } = useParams<{ courseId: string }>()
    const { courseDetails, isLoading } = useStorageDetailsPage(courseId)
    const [selectedEpisodeId, setSelectedEpisodeId] = useState<
        number | undefined
    >(undefined)
    const navigate = useNavigate()

    useEffect(() => {
        if (!courseDetails || courseDetails.episodes.length <= 0) {
            setSelectedEpisodeId(undefined)
            return
        }
        setSelectedEpisodeId(courseDetails.episodes[0].episodeId)
    }, [courseDetails])

    const handleBackClick = useCallback(() => {
        navigate('/main/storage')
    }, [navigate])

    const handleToggleExpanded = useCallback((episodeId: number) => {
        setSelectedEpisodeId((prev) => {
            if (episodeId === prev) {
                return undefined
            }
            return episodeId
        })
    }, [])

    const handleUnitSelected = useCallback(
        (episodeId: number, unitId: number) => {
            console.log(`Selected episode ${episodeId} and unit ${unitId}`)
            navigate(`/main/video/${courseId}`)
        },
        [courseId, navigate]
    )

    return (
        <div className={`flex w-full justify-center`}>
            {isLoading || !courseDetails ? (
                <div
                    className={`flex h-full w-full flex-col items-center justify-center`}
                >
                    <UrLoadingSpinner />
                </div>
            ) : (
                <div
                    className={`text-ur-gray-scale-900 flex w-full max-w-[680px] flex-col gap-[24px] px-[16px] py-[40px]`}
                >
                    <button
                        className={twMerge(
                            `w-fit cursor-pointer`,
                            `hover:opacity-70`,
                            `transition-opacity duration-200 ease-in-out`
                        )}
                        onClick={handleBackClick}
                    >
                        <div
                            className={`flex flex-row items-center gap-[16px]`}
                        >
                            <UrIcon name={'MdChevronLeft'} size={24} />
                            <UrText
                                text={courseDetails.mainTitle}
                                variant={'title-s'}
                            />
                        </div>
                    </button>
                    {/*<div*/}
                    {/*    className={`bg-ur-blue-scale-50 flex w-full flex-row items-center gap-[16px] rounded-[8px] p-[24px]`}*/}
                    {/*>*/}
                    {/*    <img*/}
                    {/*        className={`h-[36px] w-[36px]`}*/}
                    {/*        src={courseDetails.creator.profileUrl}*/}
                    {/*        alt={`creatorProfile`}*/}
                    {/*    />*/}
                    {/*    <UrText*/}
                    {/*        className={`whitespace-pre-wrap`}*/}
                    {/*        text={`잘 하고 있어요.\n오늘은 에피소드 1, 2강 들을 차레에요!`}*/}
                    {/*        variant={'title-xs'}*/}
                    {/*    />*/}
                    {/*    <UrText*/}
                    {/*        className={`whitespace-pre-wrap text-red-600`}*/}
                    {/*        text={`<- 백엔드 진행 대기`}*/}
                    {/*        variant={'title-xs'}*/}
                    {/*    />*/}
                    {/*</div>*/}
                    {courseDetails.episodes.map((episode) => (
                        <CourseEpisodeCard
                            key={episode.episodeId}
                            episode={episode}
                            isExpanded={selectedEpisodeId === episode.episodeId}
                            onToggleExpanded={handleToggleExpanded}
                            onUnitSelected={handleUnitSelected}
                        />
                    ))}
                </div>
            )}
        </div>
    )
}
