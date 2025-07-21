import { twMerge } from 'tailwind-merge'
import { UrStorageCourseEpisode } from '@/modules/Main/services/mainService.ts'
import { UrText } from '@/components/unretired/UrText.tsx'
import UrIcon from '@/components/unretired/UrIcon.tsx'
import { useCallback } from 'react'
import { RadialProgressIndicator } from '@/modules/Main/pages/storage-detail/components/RadialProgressIndicator.tsx'
import { useBreakpoint } from '@/hooks/useBreakpoint'

type CourseEpisodeCardProps = {
    className?: string
    episode: UrStorageCourseEpisode
    isExpanded: boolean
    onToggleExpanded: (episodeId: number) => void
    onUnitSelected: (episodeId: number, unitId: number) => void
    thumbnail: string
}

export const CourseEpisodeCard = ({
    className,
    episode,
    isExpanded,
    onToggleExpanded,
    onUnitSelected,
    thumbnail
}: CourseEpisodeCardProps) => {
    const breakpoint = useBreakpoint()
    const handleClick = useCallback(() => {
        onToggleExpanded(episode.id)
    }, [episode.id, onToggleExpanded])

    const handleUnitClick = useCallback(
        (unitId: number) => {
            onUnitSelected(episode.id, unitId)
        },
        [episode.id, onUnitSelected]
    )

    const animationSpec = 'duration-400 ease-in-out'

    return (
        <div
            className={twMerge(
                'w-full overflow-hidden rounded-[12px] border-[1.5px] transition-colors',
                `transition-colors ${animationSpec}`,
                isExpanded
                    ? 'border-ur-gray-scale bg-white'
                    : 'border-ur-gray-scale-150 bg-ur-gray-scale-150',
                '[interpolate-size:allow-keywords]',
                className
            )}
        >
            <div className="flex flex-col">
                <button className="w-full p-[24px]" onClick={handleClick}>
                    <div className="flex items-center justify-between text-start">
                        <UrText
                            text={
                                episode.isPrologue
                                    ? `${episode.name}`
                                    : `Episode ${episode.sequence} ${episode.name}`
                            }
                            variant="title-xs"
                        />
                        <UrIcon
                            className={twMerge(
                                isExpanded ? '-rotate-90' : 'rotate-90',
                                `transition-transform ${animationSpec}`
                            )}
                            name={'MdChevronRight'}
                        />
                    </div>
                </button>
                <div
                    className={twMerge(
                        `transition-[height] ${animationSpec}`,
                        'overflow-hidden',
                        isExpanded ? `h-auto` : `h-0`
                    )}
                >
                    <div
                        className={twMerge(
                            `flex flex-col gap-[24px] px-[24px] pb-[24px]`,
                            `transition-opacity ${animationSpec}`,
                            isExpanded ? `opacity-100` : `opacity-0`
                        )}
                    >
                        {episode.units.map((unit, index) => {
                            // TODO: Separate this out into a component
                            return (
                                <button
                                    key={unit.id}
                                    className={twMerge(
                                        `cursor-pointer`,
                                        `hover:opacity-80`,
                                        `transition-opacity duration-200 ease-in-out`
                                    )}
                                    onClick={() => {
                                        handleUnitClick(unit.id)
                                    }}
                                >
                                    <div
                                        key={unit.id}
                                        className={`flex w-full flex-row gap-[16px]`}
                                    >
                                        <div
                                            className={`bg-ur-gray-scale-400 relative aspect-[16/9] w-[108px] rounded-[4px]`}
                                        >
                                            <img
                                                src={thumbnail}
                                                alt={'courseImage'}
                                                className={`mx-auto h-full object-cover`}
                                            />
                                        </div>
                                        <UrText
                                            className={twMerge(
                                                'flex-1 text-start',
                                                breakpoint === 'mobile' &&
                                                    'max-w-[calc(100%-128px)] truncate overflow-hidden whitespace-nowrap'
                                            )}
                                            text={`${index + 1}. ${unit.name}`}
                                            variant={
                                                breakpoint === 'mobile'
                                                    ? 'body-m'
                                                    : 'body-l'
                                            }
                                        />
                                        <div
                                            className={`relative h-[60px] w-[60px]`}
                                        >
                                            <RadialProgressIndicator
                                                fillPercentage={
                                                    unit.progressRatio
                                                }
                                                className={`h-full w-full`}
                                                strokeWidth={10}
                                                fillStyle={`stroke-ur-primary`}
                                                trackStyle={
                                                    'stroke-ur-gray-scale-400'
                                                }
                                            />
                                            <div
                                                className={`absolute inset-0 flex flex-col items-center justify-center`}
                                            >
                                                <UrText
                                                    text={`${unit.progressRatio}`}
                                                    variant={'title-xxs'}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </button>
                            )
                        })}
                        <div className={`flex w-fit flex-row self-end`}>
                            {/*<button className={`w-fit self-end`}>*/}
                            {/*    <span*/}
                            {/*        className={`text-ur-secondary flex flex-row items-end underline underline-offset-3`}*/}
                            {/*    >*/}
                            {/*        <UrIcon*/}
                            {/*            className={''}*/}
                            {/*            name={'MdArrowDownward'}*/}
                            {/*            size={18}*/}
                            {/*        />*/}
                            {/*        <UrText*/}
                            {/*            text={`수업 자료 다운로드`}*/}
                            {/*            variant={'title-xxs'}*/}
                            {/*        />*/}
                            {/*    </span>*/}
                            {/*</button>*/}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
