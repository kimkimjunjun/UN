import ExpertLearnerEmoji from '@/assets/images/main/level-emojis/expert_learner_emoji.png'
import { UrText } from '@/components/unretired/UrText'
import { twMerge } from 'tailwind-merge'
import UrIcon from '@/components/unretired/UrIcon.tsx'
import { UrButton } from '@/components/unretired/UrButton.tsx'

type LearningProgressSectionProps = {
    className?: string
}

export const LearningProgressSection = ({
    className
}: LearningProgressSectionProps) => {
    return (
        <div
            className={twMerge(
                'bg-ur-gray-scale-150 relative flex h-fit w-full flex-col gap-[24px] rounded-[12px] px-[16px] py-[20px]',
                className
            )}
        >
            <div className={`flex w-full flex-row justify-between`}>
                <div className={`flex flex-row gap-[12px]`}>
                    <UrText
                        className={'text-ur-gray-scale-900'}
                        text={'나의 학습 등급'}
                        variant={'title-m'}
                    />
                    <div className={`flex flex-row items-center gap-[4px]`}>
                        <span>
                            <UrText
                                className={'text-ur-secondary'}
                                text={'10'}
                                variant={'title-s'}
                            />
                            <UrText
                                className={'text-ur-gray-scale-500'}
                                text={' / 1000 EXP'}
                                variant={'title-s'}
                            />
                        </span>
                        <UrIcon
                            className={'text-ur-gray-scale-500'}
                            name={'MdOutlineInfo'}
                            size={24}
                        />
                    </div>
                </div>
                <UrButton
                    className={'gap-[4px] px-[16px] py-[8px]'}
                    text={'친구추가'}
                    variant={'outline-primary'}
                    leading={<UrIcon name={'MdAdd'} />}
                />
            </div>
            <div className={`flex w-full flex-row gap-[32px]`}>
                <div className={`relative h-[92px] w-[80px]`}>
                    <img
                        src={ExpertLearnerEmoji}
                        alt="사용자 레벨 이미지"
                        className="bg-ur-orange-scale-300/40 aspect-square w-full rounded-full p-[4px]"
                    />
                    <div
                        className={`bg-ur-orange-scale-500 absolute right-0 bottom-0 left-0 mx-auto flex w-fit flex-row items-center justify-center rounded-[4px] px-[4px] py-[2px]`}
                    >
                        <UrText
                            text={'전문가'}
                            variant={'title-xxxs'}
                            className={'text-ur-white'}
                        />
                    </div>
                </div>
                <div className={`relative h-[92px] flex-1 py-[16px]`}>
                    <div
                        className={`relative z-20 flex h-full w-full flex-row justify-between px-[16px]`}
                    >
                        <LearningLevelIndicator
                            levelDisplayName={'입문'}
                            isFilled={false}
                        />
                        <LearningLevelIndicator
                            levelDisplayName={'초급'}
                            isFilled={false}
                        />
                        <LearningLevelIndicator
                            levelDisplayName={'중급'}
                            isFilled={false}
                        />
                        <LearningLevelIndicator
                            levelDisplayName={'고수'}
                            isFilled={false}
                        />
                        <LearningLevelIndicator
                            levelDisplayName={'전문가'}
                            isFilled={false}
                        />
                    </div>
                    <div
                        className={`absolute top-0 right-[16px] bottom-0 left-[16px] z-10 flex flex-col justify-center`}
                    >
                        <div
                            className={`bg-ur-gray-scale-500 h-[1.5px] w-full`}
                        />
                    </div>
                    {/*Under Construction*/}
                    <div
                        className={`bg-ur-gray-scale-900/40 absolute inset-0 z-30 flex flex-row items-center justify-center rounded-[12px]`}
                    >
                        <UrText
                            className={`text-ur-gray-scale-100`}
                            text={
                                '더 나은 학습 경험을 위해 레벨업 시스템을 준비중이에요!'
                            }
                            variant={'title-xxs'}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

type LearningLevelIndicatorProps = {
    levelDisplayName: string
    isFilled?: boolean
    className?: string
}

const LearningLevelIndicator = ({
    className,
    levelDisplayName,
    isFilled
}: LearningLevelIndicatorProps) => {
    const bgStyle = isFilled ? `bg-ur-primary` : `bg-ur-gray-scale-100`
    const borderStyle = isFilled
        ? `border-ur-primary`
        : `border-ur-gray-scale-500`
    const textStyle = isFilled
        ? `text-ur-gray-scale-100`
        : `text-ur-gray-scale-500`
    return (
        <div
            className={twMerge(
                'flex aspect-square h-full flex-col items-center justify-center rounded-full border-[1.5px]',
                borderStyle,
                bgStyle,
                className
            )}
        >
            <UrText
                className={textStyle}
                text={levelDisplayName}
                variant={'title-xs'}
            />
        </div>
    )
}
