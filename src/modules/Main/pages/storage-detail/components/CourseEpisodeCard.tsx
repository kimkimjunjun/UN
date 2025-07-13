import { twMerge } from 'tailwind-merge'
import { UrEpisode } from '@/modules/Main/services/mainService.ts'
import { UrText } from '@/components/unretired/UrText.tsx'
import UrIcon from '@/components/unretired/UrIcon.tsx'
import { useCallback } from 'react'

type CourseEpisodeCardProps = {
    className?: string
    episode: UrEpisode
    isExpanded: boolean
    onToggleExpanded: (episodeId: number) => void
    onUnitSelected: (episodeId: number, unitId: number) => void
}

export const CourseEpisodeCard = ({
    className,
    episode,
    isExpanded,
    onToggleExpanded,
    onUnitSelected
}: CourseEpisodeCardProps) => {
    const handleClick = useCallback(() => {
        onToggleExpanded(episode.episodeId)
    }, [episode.episodeId, onToggleExpanded])

    const handleUnitClick = useCallback(
        (unitId: number) => {
            onUnitSelected(episode.episodeId, unitId)
        },
        [episode.episodeId, onUnitSelected]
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
                    <div className="flex items-center justify-between">
                        <UrText
                            text={`Episode ${episode.sequence + 1} ${episode.name}`}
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
                                    key={unit.unitId}
                                    className={twMerge(
                                        `cursor-pointer`,
                                        `hover:opacity-80`,
                                        `transition-opacity duration-200 ease-in-out`
                                    )}
                                    onClick={() => {
                                        handleUnitClick(unit.unitId)
                                    }}
                                >
                                    <div
                                        key={unit.unitId}
                                        className={`flex w-full flex-row gap-[16px]`}
                                    >
                                        <div
                                            className={`bg-ur-gray-scale-400 relative aspect-[16/9] w-[108px] rounded-[4px]`}
                                        >
                                            {/*<UrText*/}
                                            {/*    className={*/}
                                            {/*        'absolute top-2 left-2 text-red-600'*/}
                                            {/*    }*/}
                                            {/*    text={'백엔드?'}*/}
                                            {/*/>*/}
                                        </div>
                                        <UrText
                                            className={`flex-1`}
                                            text={`${index + 1}. ${unit.title}`}
                                            variant={'body-l'}
                                        />
                                        {/*TODO: Make this component*/}
                                        <div
                                            className={`border-ur-primary relative flex h-[60px] w-[60px] flex-col items-center justify-center rounded-full border-4`}
                                        >
                                            <UrText
                                                text={'100'}
                                                variant={'title-xxs'}
                                            />
                                            {/*<UrText*/}
                                            {/*    className={*/}
                                            {/*        'absolute bottom-1 text-red-600'*/}
                                            {/*    }*/}
                                            {/*    text={'백엔드?'}*/}
                                            {/*/>*/}
                                        </div>
                                    </div>
                                </button>
                            )
                        })}
                        <div className={`flex w-fit flex-row self-end`}>
                            {/*<UrText*/}
                            {/*    className={'text-red-600'}*/}
                            {/*    text={'백엔드?'}*/}
                            {/*/>*/}
                            <button className={`w-fit self-end`}>
                                <span
                                    className={`text-ur-secondary flex flex-row items-end underline underline-offset-3`}
                                >
                                    <UrIcon
                                        className={''}
                                        name={'MdArrowDownward'}
                                        size={18}
                                    />
                                    <UrText
                                        text={`수업 자료 다운로드`}
                                        variant={'title-xxs'}
                                    />
                                </span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
