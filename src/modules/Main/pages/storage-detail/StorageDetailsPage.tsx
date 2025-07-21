import { useNavigate, useParams } from 'react-router-dom'
import { useStorageDetailsPage } from '@/modules/Main/pages/storage-detail/hooks/useStorageDetailsPage.ts'
import UrIcon from '@/components/unretired/UrIcon.tsx'
import { UrText } from '@/components/unretired/UrText.tsx'
import { UrLoadingSpinner } from '@/modules/Main/components/UrLoadingSpinner.tsx'
import { CourseEpisodeCard } from '@/modules/Main/pages/storage-detail/components/CourseEpisodeCard.tsx'
import { useCallback, useEffect, useState } from 'react'
import { twMerge } from 'tailwind-merge'
import { useBreakpoint } from '@/hooks/useBreakpoint'

export const StorageDetailsPage = () => {
    const breakpoint = useBreakpoint()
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
        setSelectedEpisodeId(courseDetails.episodes[0].id)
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
            navigate(`/main/video/${courseId}?unitId=${unitId}`)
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
                            className={`flex flex-row items-center gap-[16px] text-start`}
                        >
                            <UrIcon name={'MdChevronLeft'} size={24} />
                            <UrText
                                text={courseDetails.name}
                                variant={
                                    breakpoint === 'mobile'
                                        ? 'title-xs'
                                        : 'title-s'
                                }
                            />
                        </div>
                    </button>
                    {courseDetails.episodes.map((episode) => (
                        <CourseEpisodeCard
                            key={episode.id}
                            episode={episode}
                            isExpanded={selectedEpisodeId === episode.id}
                            onToggleExpanded={handleToggleExpanded}
                            onUnitSelected={handleUnitSelected}
                            thumbnail={courseDetails.thumbnail}
                        />
                    ))}
                </div>
            )}
        </div>
    )
}
