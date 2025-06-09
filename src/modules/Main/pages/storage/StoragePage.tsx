import IntroLearnerEmoji from '@/assets/images/intro_learner_emoji.svg'
import StorageBoxImg from '@assets/images/storagebox.svg'
import { UrText } from '@/components/unretired/UrText'
import { useState } from 'react'
import { UrButton } from '@/components/unretired/UrButton'
import { useNavigate } from 'react-router-dom'

export const StoragePage = () => {
    const navigate = useNavigate()
    const [activeTab, setActiveTab] = useState<
        'mycontents' | 'favoriteContents'
    >('mycontents')
    return (
        <div className="box-border h-full w-full">
            <div className="mx-auto h-full w-full max-w-[680px] px-[16px] py-[40px]">
                <div className="bg-ur-gray-scale-150 flex h-fit w-full flex-col gap-[24px] rounded-[12px] p-[24px]">
                    <div className="flex h-fit w-full flex-row gap-[16px]">
                        <img
                            src={IntroLearnerEmoji}
                            alt="사용자 레벨 이미지"
                            className="h-[52px] w-[52px]"
                        />
                        <div className="flex h-fit w-full flex-col gap-[8px]">
                            <div className="flex flex-row items-center justify-start gap-[12px]">
                                <UrText
                                    text="나의 학습 등급"
                                    variant="title-xs"
                                    className="text-ur-gray-scale-900"
                                />
                                <UrText
                                    text="입문자"
                                    variant="title-xxxs"
                                    className="text-ur-gray-scale-100 bg-ur-primary h-[20px] w-fit rounded-[4px] px-[4px] py-[2px]"
                                />
                            </div>
                            <div className="flex flex-row items-center justify-start gap-[4px]">
                                <UrText
                                    text={`${10}`}
                                    variant="title-xxs"
                                    className="text-ur-secondary"
                                />
                                <UrText
                                    text={` ${'/ 1000 EXP'}`}
                                    variant="title-xxs"
                                    className="text-ur-gray-scale-500"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="flex h-fit w-full flex-col gap-[16px]">
                        <UrText
                            text="내 학습 여정"
                            variant="title-xs"
                            className="text-ur-gray-scale-900"
                        />
                        <div className="flex h-fit w-full flex-row items-center justify-between">
                            {(() => {
                                const levels = [
                                    '입문',
                                    '초급',
                                    '중급',
                                    '고수',
                                    '전문가'
                                ]
                                const currentLevel = 0
                                return levels.map((level, idx) => (
                                    <div
                                        key={level}
                                        className="flex w-fit flex-1 flex-row items-center"
                                    >
                                        <div
                                            className={
                                                'flex h-[60px] w-[60px] items-center justify-center rounded-full border-2 font-semibold ' +
                                                (idx === currentLevel
                                                    ? 'bg-ur-primary border-ur-primary text-ur-gray-scale-100'
                                                    : 'border-ur-gray-scale-500 text-ur-gray-scale-500 bg-ur-gray-scale-100 border-[1.5px]')
                                            }
                                        >
                                            <UrText
                                                text={level}
                                                variant="title-xs"
                                            />
                                        </div>
                                        {idx < levels.length - 1 && (
                                            <div className="bg-ur-gray-scale-400 h-[1.5px] w-[75px] flex-1" />
                                        )}
                                    </div>
                                ))
                            })()}
                        </div>
                    </div>
                </div>
                {/* 탭 네비게이션 */}
                <div className="flex w-full">
                    <div className="relative flex w-full justify-between">
                        <button
                            onClick={() => setActiveTab('mycontents')}
                            className={`relative flex-1/2 bg-transparent py-[16px] focus:border-none ${
                                activeTab === 'mycontents'
                                    ? 'text-ur-gray-scale-900'
                                    : 'text-ur-gray-scale-600'
                            }`}
                        >
                            <UrText text={`내 콘텐츠`} variant="title-xs" />
                        </button>
                        <button
                            onClick={() => setActiveTab('favoriteContents')}
                            className={`relative flex-1/2 bg-transparent py-[16px] focus:border-none ${
                                activeTab === 'favoriteContents'
                                    ? 'text-ur-gray-scale-900'
                                    : 'text-ur-gray-scale-600'
                            }`}
                        >
                            <UrText text={`찜한 콘텐츠`} variant="title-xs" />
                        </button>
                        <div
                            className="bg-ur-primary absolute bottom-0 h-[2px] transition-all duration-300 ease-in-out"
                            style={{
                                left: activeTab === 'mycontents' ? '0%' : '50%',
                                width: '50%'
                            }}
                        />
                    </div>
                </div>
                <div className="flex h-fit flex-1 items-center justify-center">
                    <div className="my-auto flex h-[499px] w-full flex-col items-center justify-center gap-[24px] py-[24px]">
                        <img
                            src={StorageBoxImg}
                            alt="보관함 이미지"
                            className="h-[100px] w-[100px]"
                        />
                        <UrText
                            text={
                                '내 콘텐츠가 없어요\n콘텐츠 구매하러 가볼까요?'
                            }
                            className="text-ur-orange-scale-900 h-[48px] w-fit text-center whitespace-pre-wrap"
                            variant="body-l"
                        />
                        <UrButton
                            text="콘텐츠 구매하러 가기"
                            textVariant="title-xs"
                            className="text-ur-gray-scale-100 bg-ur-secondary h-[56px] w-fit rounded-[12px] px-[32px] py-[12px]"
                            onClick={() => navigate(`/main`)}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}
