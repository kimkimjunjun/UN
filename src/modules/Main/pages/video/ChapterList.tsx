import { UrText } from '@/components/unretired/UrText'
import { UrEpisode } from '../../services/mainService'
import { secondsToTime } from '@/utils/timeUtils'

import { twMerge } from 'tailwind-merge'

type ChapterListProps = {
    episode: UrEpisode
    onUnitClick?: (unitId: number) => void
    currentUnitId?: number
}

export const ChapterList = ({
    episode,
    onUnitClick,
    currentUnitId
}: ChapterListProps) => {
    return (
        <div className="flex flex-col gap-[16px] px-[32px]">
            {episode.units.map((unit, unitIdx) => (
                <div
                    key={unit.unitId}
                    className="flex w-full cursor-pointer flex-row justify-between gap-[16px] rounded"
                    onClick={() => {
                        onUnitClick?.(unit.unitId)
                    }}
                >
                    <UrText
                        text={`chapter ${unitIdx + 1}.`}
                        className={twMerge(
                            'text-ur-gray-scale-600 min-w-fit tabular-nums',
                            unit.unitId === currentUnitId && 'text-ur-primary'
                        )}
                        variant="body-l"
                    />
                    <UrText
                        text={unit.title}
                        variant="body-l"
                        className={twMerge(
                            'text-ur-gray-scale-600 flex-1',
                            unit.unitId === currentUnitId && 'text-ur-primary'
                        )}
                    />
                    <UrText
                        text={secondsToTime(unit.runningTime)}
                        variant="body-l"
                        className={twMerge(
                            'text-ur-gray-scale-600',
                            unit.unitId === currentUnitId && 'text-ur-primary'
                        )}
                    />
                </div>
            ))}
        </div>
    )
}
