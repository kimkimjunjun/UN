import { UrText } from '@/components/unretired/UrText'
import { UrEpisode } from '../../services/mainService'
import { secondsToTime } from '@/utils/timeUtils'

import { twMerge } from 'tailwind-merge'

type ChapterListProps = {
    episode: UrEpisode
    onUnitClick: (unitId: number) => void
    currentUnitId?: number
}

export const ChapterList = ({
    episode,
    onUnitClick,
    currentUnitId
}: ChapterListProps) => {
    return (
        <div className="bg-ur-gray-scale-300 flex flex-col gap-2 p-4">
            {episode.units.map((unit, unitIdx) => (
                <div
                    key={unit.unitId}
                    className="flex w-full cursor-pointer justify-between rounded px-2 py-1"
                    onClick={() => {
                        onUnitClick(unit.unitId)
                    }}
                >
                    <div className="flex gap-2">
                        <UrText
                            text={`chapter ${unitIdx + 1}.`}
                            className={twMerge(
                                'text-ur-gray-scale-600 tabular-nums',
                                unit.unitId === currentUnitId &&
                                    'text-ur-primary'
                            )}
                            variant="body-l"
                        />
                        <UrText
                            text={unit.title}
                            variant="body-l"
                            className={twMerge(
                                'text-ur-gray-scale-600',
                                unit.unitId === currentUnitId &&
                                    'text-ur-primary'
                            )}
                        />
                    </div>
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
