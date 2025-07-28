import { UrButton } from '@/components/unretired/UrButton'
import UrIcon from '@/components/unretired/UrIcon'
import { UrText } from '@/components/unretired/UrText'
import { twMerge } from 'tailwind-merge'
import { useBreakpoint } from '@/hooks/useBreakpoint.ts'
import { useNavigate } from 'react-router-dom'
import { useMypagePage } from '@/modules/Main/pages/mypage/hooks/useMypagePage.ts'
import IntroLearnerEmoji from '@/assets/images/main/level-emojis/intro_learner_emoji.svg'

type UrUserProfileSectionProps = {
    coupon: boolean
    className?: string
}

export const UrUserProfileSection = ({
    coupon,
    className
}: UrUserProfileSectionProps) => {
    const breakpoint = useBreakpoint()
    const navigate = useNavigate()
    const { myProfile } = useMypagePage()
    const editProfile = () => {
        navigate('/main/mypage/modify/nickname')
    }
    const goToMyCoupon = () => {
        navigate('/main/mypage/mycoupon')
    }

    if (!myProfile) {
        return <div>로딩중...</div>
    }

    return (
        <div
            className={twMerge(
                'bg-ur-gray-scale-150 flex flex-1 flex-col justify-between gap-[24px] rounded-[12px] px-[16px] py-[20px]',
                className
            )}
        >
            <div className={twMerge('flex w-full flex-row justify-between')}>
                <div className="flex w-full flex-row items-start justify-start gap-[16px]">
                    <img
                        src={
                            myProfile?.profileImageUrl ===
                            'https://cdn.unretired.co.kr/'
                                ? IntroLearnerEmoji
                                : myProfile?.profileImageUrl
                        }
                        className={twMerge(
                            'aspect-square min-h-[40px] w-full max-w-[60px] self-center rounded-full'
                        )}
                        alt="사용자 프로필 이미지"
                    />
                    <div
                        className={twMerge(
                            'tablet:gap-[4px] flex w-full flex-1 flex-col gap-0'
                        )}
                    >
                        <UrText
                            text={myProfile?.nickname}
                            variant={
                                breakpoint === 'mobile' ? 'title-s' : 'title-m'
                            }
                            className={twMerge('text-ur-gray-scale-900')}
                        />
                        <UrText
                            text={myProfile?.email}
                            variant={
                                breakpoint === 'mobile' ? 'body-m' : 'body-l'
                            }
                            className={twMerge('text-ur-gray-scale-600')}
                        />
                    </div>
                    <UrIcon name="edit_icon" size={24} onClick={editProfile} />
                </div>
            </div>
            <div className="bg-ur-blue-scale-100 flex w-full flex-row items-center justify-between rounded-[12px] p-[16px]">
                <UrText
                    text="내 쿠폰"
                    variant="title-s"
                    className="text-ur-primary"
                />
                <UrButton
                    text={`쿠폰 ${coupon ? 0 : 1}`}
                    onClick={goToMyCoupon}
                    textVariant="body-m"
                    className="text-ur-gray-scale-100 rounded-[100px] px-[16px] py-[8px]"
                />
            </div>
        </div>
    )
}
