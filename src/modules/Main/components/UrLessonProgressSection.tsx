import { UrText } from '@/components/unretired/UrText'
import { twMerge } from 'tailwind-merge'
import { UrTooltip } from '@/components/unretired/UrTooltip.tsx'
import UrIcon from '@/components/unretired/UrIcon'
import { UrButton } from '@/components/unretired/UrButton.tsx'
import { useBreakpoint } from '@/hooks/useBreakpoint.ts'
import { CONFIG } from '@/services/config'

type UrLessonProgressSectionProps = {
    className?: string
    levelEmojiImageSrc: string
    emojiLabelText: string
    emojiLabelColor: string
    emojiBackgroundColor: string
}

export const UrLessonProgressSection = ({
    className,
    levelEmojiImageSrc,
    emojiLabelText,
    emojiLabelColor,
    emojiBackgroundColor
}: UrLessonProgressSectionProps) => {
    const breakpoint = useBreakpoint()
    const sendKakaoInvite = () => {
        if (!window.Kakao.isInitialized()) {
            window.Kakao.init(CONFIG.KAKAO_JS_KEY) // 안전하게 체크
        }

        window.Kakao.Link.sendDefault({
            objectType: 'feed',
            content: {
                title: 'Un:Retired에서 나만의 인생 강의 초대하기!',
                description: '50+ 베테랑 강사들의 인생 수업을 함께 들으세요!',
                imageUrl:
                    'https://k.kakaocdn.net/dn/nVIVJ/bl4O1KEIUmd/QjXhc4ATCMTg4hijZBQ7OK/kakaolink40_original.png',
                link: {
                    mobileWebUrl: 'https://www.unretired.co.kr/main/',
                    webUrl: 'https://www.unretired.co.kr/main/'
                }
            },
            buttons: [
                {
                    title: '지금 참여하기',
                    link: {
                        mobileWebUrl: 'https://www.unretired.co.kr/main/',
                        webUrl: 'https://www.unretired.co.kr/main/'
                    }
                }
            ]
        })
    }
    // 카카오 이미지 업로드 시 사용: 100일 간 유효합니다.
    // const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    //     const files = e.target.files
    //     if (!files || files.length === 0) return

    //     const fileList = Array.from(files)

    //     try {
    //         const res = await window.Kakao.Share.uploadImage({ file: fileList })
    //         const imageUrl = res.infos.original.url

    //         console.log('카카오 업로드 성공 이미지 URL:', imageUrl)

    //         sendKakaoInvite(imageUrl)
    //     } catch (error) {
    //         console.error('카카오 이미지 업로드 실패:', error)
    //     }
    // }

    return (
        <div
            className={twMerge(
                'bg-ur-gray-scale-150 flex h-full flex-1 flex-col justify-between gap-[24px] rounded-[12px] px-[16px] py-[20px]',
                className
            )}
        >
            <div className="flex flex-row items-center justify-between gap-[8px]">
                <div className="flex w-fit flex-row flex-wrap items-center gap-x-[12px] gap-y-[8px]">
                    <UrText
                        text="나의 학습 등급"
                        variant={
                            breakpoint === 'mobile' ? 'title-xs' : 'title-m'
                        }
                        className="text-ur-gray-scale-900"
                    />
                    <div className="flex flex-row items-start justify-center gap-[4px]">
                        <div className="flex flex-row items-start gap-[8px]">
                            <UrText
                                text={`${10}`}
                                variant={
                                    breakpoint === 'mobile'
                                        ? 'title-xxs'
                                        : 'title-s'
                                }
                                className="text-ur-secondary"
                            />
                            <UrText
                                text={` ${'/ 1000 EXP'}`}
                                variant={
                                    breakpoint === 'mobile'
                                        ? 'title-xxs'
                                        : 'title-s'
                                }
                                className="text-ur-gray-scale-500"
                            />
                        </div>
                        {/* Info icon with tooltip */}
                        <UrTooltip
                            content={
                                <div className="flex flex-col gap-[12px]">
                                    <div className="flex flex-col gap-[8px]">
                                        <UrText
                                            text="학습등급이란?"
                                            variant="title-xs"
                                            className="text-ur-gray-scale-900 h-[24px] w-[228px]"
                                        />
                                        <UrText
                                            text="학습 등급은 내가 획득한 EXP 점수에 따라 결정되는 나의 학습 단계예요."
                                            variant="body-m"
                                            className="text-ur-gray-scale-600 whitespace-pre-wrap"
                                        />
                                    </div>
                                    <div className="flex flex-col">
                                        <UrText
                                            text="입문자 (0~99 EXP)"
                                            variant="body-m"
                                        />
                                        <UrText
                                            text="초급자 (100~249 EXP)"
                                            variant="body-m"
                                        />
                                        <UrText
                                            text="중급자 (250~499 EXP)"
                                            variant="body-m"
                                        />
                                        <UrText
                                            text="고수 (500~999 EXP)"
                                            variant="body-m"
                                        />
                                        <UrText
                                            text="전문가 (1000 EXP 이상)"
                                            variant="body-m"
                                        />
                                    </div>
                                </div>
                            }
                        >
                            <UrIcon name="info_icon" size={24} />
                        </UrTooltip>
                    </div>
                </div>
                {breakpoint !== 'mobile' && (
                    <UrButton
                        text="친구 초대"
                        textVariant="title-xs"
                        leading={<UrIcon name="plus_icon" size={16} />}
                        onClick={sendKakaoInvite}
                        className="text-ur-gray-scale-100 bg-ur-primary flex shrink-0 flex-row gap-[4px] px-[16px] py-[8px] text-nowrap"
                    />
                )}
                {/* 카카오 파일 이미지 업로드 시 사용 */}
                {/* <input
                    type="file"
                    accept="image/*"
                    id="upload-image"
                    onChange={handleFileChange}
                /> */}
            </div>
            <div className="mobile:gap-[16px] tablet:gap-[32px] flex flex-row items-center justify-between gap-[8px]">
                <div
                    className={twMerge(
                        'relative max-h-[92px] min-h-[69px] w-full max-w-[80px] min-w-[60px] rounded-full'
                    )}
                >
                    <img
                        src={levelEmojiImageSrc}
                        alt="사용자 레벨 이미지"
                        className={twMerge(
                            'rounded-full',
                            emojiBackgroundColor
                        )}
                    />
                    <UrText
                        text={emojiLabelText}
                        variant="title-xxxs"
                        className={twMerge(
                            'text-ur-gray-scale-100 absolute right-0 bottom-0 left-0 mx-auto h-[20px] w-fit rounded-[4px] px-[4px] py-[2px]',
                            emojiLabelColor
                        )}
                    />
                </div>
                <div className="relative flex w-full flex-row items-center justify-between gap-[4px]">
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
                                className={twMerge(
                                    'z-[2] flex aspect-square max-h-[60px] min-h-[40px] w-full max-w-[60px] min-w-[40px] items-center justify-center rounded-full border-2 font-semibold',
                                    idx === currentLevel
                                        ? 'bg-ur-primary border-ur-primary text-ur-gray-scale-100'
                                        : 'border-ur-gray-scale-500 text-ur-gray-scale-600 bg-ur-gray-scale-100 border-[1.5px]'
                                )}
                            >
                                <UrText
                                    text={level}
                                    variant={
                                        breakpoint === 'mobile'
                                            ? 'title-xxxs'
                                            : 'title-xs'
                                    }
                                    className={'text-ur-gray-scale-500'}
                                />
                            </div>
                        ))
                    })()}
                    <div className="bg-ur-gray-scale-500 absolute top-[50%] right-[8%] bottom-0 left-[8%] z-[1] h-[1.5px]"></div>
                    <div className="absolute -inset-[8px] z-[3] rounded-[16px] bg-black opacity-30"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <UrText
                            variant={'title-xxs'}
                            text={
                                '더 나은 학습 경험을 위해 레벨업 시스템을 준비중이에요!'
                            }
                            className="text-ur-gray-scale-100 z-20 text-center"
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}
