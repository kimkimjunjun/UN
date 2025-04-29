import { UrButton } from './UrButton'
import { UrText } from './UrText'

type UrSelectPanelProps = {
    lectureType: '강연' | '강의'
    onClick: () => void
}

export const UrSelectPanel = ({
    lectureType = '강연',
    onClick
}: UrSelectPanelProps) => {
    return (
        <div
            className={`bg-ur-white flex h-full max-h-[400px] w-full max-w-[500px] flex-col items-center justify-center gap-[40px] rounded-[10px] py-[40px]`}
        >
            <div className={`flex flex-col gap-[24px]`}>
                <div
                    className={`flex flex-col items-center justify-center gap-[8px]`}
                >
                    <div
                        className={`w-fit items-center justify-center rounded-[100px] border-[1px] border-[#333333] px-[16px] py-[8px]`}
                    >
                        <UrText
                            variant="body-m"
                            text={`${lectureType === '강연' ? '단' : '장'} 시간 커리큘럼`}
                            className={`text-[#333333]`}
                        />
                    </div>
                    <UrText
                        variant="heading-l"
                        text={`${lectureType} 기획하기`}
                        className={`text-ur-grey-3 flex`}
                    />
                </div>
                <div className="flex flex-row items-baseline justify-center">
                    <UrText
                        variant="title-s"
                        text="최소"
                        className={`text-ur-grey-3`}
                    />{' '}
                    {lectureType === '강연' && (
                        <UrText
                            variant="title-m"
                            text="30분 이상"
                            className={`text-ur-blue-1`}
                        />
                    )}
                    {lectureType === '강의' && (
                        <UrText
                            variant="title-m"
                            text="3시간 이상"
                            className={`text-ur-orange-1`}
                        />
                    )}
                    <UrText
                        variant="title-s"
                        text="의 커리큘럼"
                        className={`text-ur-grey-3`}
                    />
                </div>
            </div>
            <UrButton
                text="선택하기"
                onClick={onClick}
                className={`text-ur-title-xs w-fit max-w-[280px] rounded-[12px] px-[32px] py-[12px] ${lectureType === '강연' ? 'bg-ur-blue-1' : 'bg-ur-orange-1'}`}
            />
        </div>
    )
}
