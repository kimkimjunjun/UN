import UrIcon from '@/components/unretired/UrIcon'
import { UrText } from '@/components/unretired/UrText'
import { UrCourseDetail } from '../../services/mainService'
import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { twMerge } from 'tailwind-merge'
import { ChapterList } from './ChapterList'

type EpisodeListProps = {
    courseDetail: UrCourseDetail
    onUnitClick?: (unitId: number) => void
    currentUnitId?: number
}

export const EpisodeList = ({
    courseDetail,
    onUnitClick,
    currentUnitId
}: EpisodeListProps) => {
    const [currentEpisodeId, setCurrentEpisodeId] = useState<number | null>(0)

    // 현재 재생 중인 unit의 episode
    const episodeInCurrentUnit = useMemo(() => {
        return courseDetail.episodes.find((episode) =>
            episode.units.some((unit) => unit.unitId === currentUnitId)
        )
    }, [courseDetail, currentUnitId])

    const handleEpisodeToggle = (id: number) => {
        setCurrentEpisodeId((prev) => (prev === id ? null : id))
    }

    useEffect(() => {
        if (episodeInCurrentUnit) {
            setCurrentEpisodeId(episodeInCurrentUnit.episodeId)
        } else {
            setCurrentEpisodeId(courseDetail.episodes[0].episodeId)
        }
    }, [courseDetail, episodeInCurrentUnit])

    return (
        <div className="flex w-full flex-col">
            {courseDetail.episodes.map((episode) => {
                const isOpen = currentEpisodeId === episode.episodeId
                return (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className={twMerge(
                            'border-ur-gray-scale-300 overflow-hidden border-b-[1px] py-[16px]',
                            isOpen ? 'bg-ur-gray-scale-150' : 'inherit'
                        )}
                        key={episode.episodeId}
                    >
                        <motion.div
                            className={twMerge(
                                'flex cursor-pointer justify-between gap-4 px-[16px]'
                            )}
                            onClick={() =>
                                handleEpisodeToggle(episode.episodeId)
                            }
                            animate={{
                                paddingTop: isOpen ? '0px' : '16px',
                                paddingBottom: '16px'
                            }}
                            transition={{ duration: 0.2, ease: 'easeInOut' }}
                            // className="overflow-hidden"
                        >
                            <UrText
                                text={
                                    episode.isPrologue
                                        ? `${episode.name}`
                                        : `Episode ${episode.sequence}. ${episode.name}`
                                }
                                variant="title-xs"
                                className="text-ur-gray-scale-900"
                            />

                            <motion.div
                                className={'h-fit origin-center'}
                                animate={{ rotate: isOpen ? -180 : 0 }}
                                transition={{ duration: 0.2 }}
                            >
                                <UrIcon name="down_s_icon" size={24} />
                            </motion.div>
                        </motion.div>

                        {/* 챕터 리스트 */}
                        <motion.div
                            initial={false}
                            animate={{
                                height: isOpen ? 'auto' : 0,
                                opacity: isOpen ? 1 : 0
                            }}
                            transition={{ duration: 0.2, ease: 'easeInOut' }}
                            className="overflow-hidden"
                        >
                            <ChapterList
                                episode={episode}
                                onUnitClick={onUnitClick}
                                currentUnitId={currentUnitId}
                            />
                        </motion.div>
                    </motion.div>
                )
            })}
        </div>
    )
}
