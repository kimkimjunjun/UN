import { useEffect } from 'react'
import { useMypagePage } from './hooks/useMypagePage'
import { twMerge } from 'tailwind-merge'
import { UrText } from '@/components/unretired/UrText'
import UrIcon from '@/components/unretired/UrIcon'
import { UrButton } from '@/components/unretired/UrButton'
import IntroLearnerEmoji from '@/assets/images/main/level-emojis/intro_learner_emoji.svg'
import { UrMessageBanner } from '../../components/UrMessageBanner'
import MypageBanner1Image from '@/assets/images/mypage_banner_1.svg'
import MypageBanner2Image from '@/assets/images/mypage_banner_2.svg'
import { useAuthStore } from '@/store/authStore'
import { useNavigate } from 'react-router-dom'
import { UrTooltip } from '@/components/unretired/UrTooltip'

export const MypagePage = () => {
    const navigate = useNavigate()
    const logout = useAuthStore((state) => state.logout)
    const {
        myProfile,
        logout: logoutApi,
        signout: signoutApi
    } = useMypagePage()

    const editProfile = () => {
        navigate('/main/mypage/modify/nickname')
    }
    const goToMyCoupon = () => {
        navigate('/main/mypage/mycoupon')
    }
    const onLogout = () => {
        logoutApi()
        logout()
    }
    const onSignout = async () => {
        const isOk = await signoutApi()
        if (!isOk) return
        logoutApi()
        logout()
    }

    useEffect(() => {
        console.log('myProfile :', myProfile)
    }, [myProfile])

    if (!myProfile) {
        return <div>로딩 중...</div>
    }

    return (
        <div
            className={twMerge(
                'mx-auto flex w-full max-w-[1440px] flex-col gap-[80px] px-[16px] pt-[40px] pb-[120px]'
            )}
        >
            <div className={twMerge('flex w-full flex-row gap-[24px]')}>
                <div
                    className={twMerge(
                        'bg-ur-gray-scale-150 flex h-full w-full flex-1 flex-col justify-between gap-[24px] rounded-[12px] px-[16px] py-[20px]'
                    )}
                >
                    <div
                        className={twMerge(
                            'flex w-full flex-row justify-between'
                        )}
                    >
                        <div className="flex flex-row items-center justify-start gap-[4px]">
                            <img
                                src={
                                    myProfile?.profileImageUrl
                                        ? myProfile.profileImageUrl
                                        : `https://dummyimage.com/300.png/000/fff&text=${myProfile.nickname[0]}`
                                }
                                className={twMerge(
                                    'h-[60px] w-[60px] items-center rounded-[100px]'
                                )}
                                alt="사용자 프로필 이미지"
                            />
                            <div
                                className={twMerge(
                                    'mr-[12px] flex w-full flex-1 flex-col gap-[4px]'
                                )}
                            >
                                <UrText
                                    text={myProfile?.nickname}
                                    variant="title-m"
                                    className={twMerge(
                                        'text-ur-gray-scale-900'
                                    )}
                                />
                                <UrText
                                    text={myProfile?.email}
                                    variant="body-l"
                                    className={twMerge(
                                        'text-ur-gray-scale-600'
                                    )}
                                />
                            </div>
                        </div>
                        <UrIcon
                            name="edit_icon"
                            size={24}
                            onClick={editProfile}
                        />
                    </div>
                    <div className="bg-ur-blue-scale-100 flex w-full flex-row items-center justify-between rounded-[12px] p-[16px]">
                        <UrText
                            text="내 쿠폰"
                            variant="title-s"
                            className="text-ur-primary"
                        />
                        <UrButton
                            text={`쿠폰 ${1}`}
                            onClick={goToMyCoupon}
                            textVariant="body-m"
                            className="text-ur-gray-scale-100 rounded-[100px] px-[16px] py-[8px]"
                        />
                    </div>
                </div>
                <div
                    className={twMerge(
                        'bg-ur-gray-scale-150 flex h-full w-full flex-1 flex-col justify-between gap-[24px] rounded-[12px] px-[16px] py-[20px]'
                    )}
                >
                    <div className="flex flex-row items-center justify-between">
                        <div className="flex flex-row items-center gap-[12px]">
                            <UrText
                                text="나의 학습 등급"
                                variant="title-m"
                                className="text-ur-gray-scale-900 leading-[0px]"
                            />
                            <div className="flex flex-row items-center justify-center gap-[4px]">
                                <div className="flex flex-row items-center gap-[8px]">
                                    <UrText
                                        text={`${10}`}
                                        variant="title-s"
                                        className="text-ur-secondary"
                                    />
                                    <UrText
                                        text={` ${'/ 1000 EXP'}`}
                                        variant="title-s"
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
                        <UrButton
                            text="친구 초대"
                            textVariant="title-xs"
                            leading={<UrIcon name="plus_icon" size={16} />}
                            className="text-ur-gray-scale-100 bg-ur-primary flex flex-row gap-[4px] px-[16px] py-[8px]"
                        />
                    </div>
                    <div className="flex flex-row items-center justify-between gap-[32px]">
                        <div className="relative h-[92px] w-[80px]">
                            <img
                                src={IntroLearnerEmoji}
                                alt="사용자 레벨 이미지"
                                className="absolute top-0 left-0 h-[80px] w-[80px]"
                            />
                            <UrText
                                text="입문자"
                                variant="title-xxxs"
                                className="bg-ur-primary text-ur-gray-scale-100 absolute right-0 bottom-0 left-0 mx-auto h-[20px] w-fit rounded-[4px] px-[4px] py-[2px]"
                            />
                        </div>
                        <div className="flex w-full flex-row items-center">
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
                                        className="flex w-full flex-row items-center"
                                    >
                                        <div
                                            className={
                                                'flex h-[60px] w-[60px] items-center justify-center rounded-full border-2 font-semibold ' +
                                                (idx === currentLevel
                                                    ? 'bg-ur-primary border-ur-primary text-ur-gray-scale-100'
                                                    : 'border-ur-gray-scale-400 text-ur-gray-scale-600 bg-ur-gray-scale-100 border-[1.5px]')
                                            }
                                        >
                                            <UrText
                                                text={level}
                                                variant="title-xs"
                                            />
                                        </div>
                                        {idx < levels.length - 1 && (
                                            <div className="bg-ur-gray-scale-400 h-[1.5px] w-[62px]" />
                                        )}
                                    </div>
                                ))
                            })()}
                        </div>
                    </div>
                </div>
            </div>
            <div className={`flex flex-row flex-wrap gap-x-[24px] gap-y-[8px]`}>
                <UrMessageBanner
                    className={'flex-1'}
                    image={
                        <img
                            src={MypageBanner1Image}
                            alt={'mypagebanner1'}
                            className={`aspect-auto h-full`}
                        />
                    }
                    mainText={'얼리버드 오픈 절찬 이벤트중!'}
                    subText={'5 / 31 - 6 / 6 단 7일간 진행'}
                />
                <UrMessageBanner
                    className={'flex-1'}
                    image={
                        <img
                            src={MypageBanner2Image}
                            alt={'mypagebanner2'}
                            className={`aspect-auto h-full`}
                        />
                    }
                    mainText={'지식 순환 플랫폼 Un:Retired'}
                    subText={'50세 이상의 베테랑과 전문가'}
                />
            </div>
            <div className="flex w-full flex-col">
                <div
                    className="flex w-full cursor-pointer flex-row items-center justify-between p-[16px]"
                    onClick={() => navigate('/main/mypage/payment-history')}
                >
                    <UrText
                        text="결제 내역"
                        variant="title-s"
                        className="text-ur-gray-scale-900"
                    />
                    <UrIcon name="next_icon" />
                </div>
                <div
                    className="border-t-ur-gray-scale-200 flex w-full cursor-pointer flex-row items-center justify-between border-t-[1px] p-[16px]"
                    onClick={() => {}}
                >
                    <UrText
                        text="1:1 문의"
                        variant="title-s"
                        className="text-ur-gray-scale-900"
                    />
                    <UrIcon name="next_icon" />
                </div>
                <div
                    className="border-t-ur-gray-scale-200 flex w-full cursor-pointer flex-row items-center justify-between border-t-[1px] p-[16px]"
                    onClick={() =>
                        window.open(
                            'https://amused-cell-b5b.notion.site/1a3c2c93536980b7818cfcddb0b27570?source=copy_link',
                            '_blank'
                        )
                    }
                >
                    <UrText
                        text="이용약관"
                        variant="title-s"
                        className="text-ur-gray-scale-900"
                    />
                    <UrIcon name="next_icon" />
                </div>
                {/* <div
                    className="border-t-ur-gray-scale-200 flex w-full cursor-pointer flex-row items-center justify-between border-t-[1px] p-[16px]"
                    onClick={() => {}}
                >
                    <UrText
                        text="교재주문"
                        variant="title-s"
                        className="text-ur-gray-scale-900"
                    />
                    <UrIcon name="next_icon" />
                </div> */}
                <div
                    className="border-t-ur-gray-scale-200 flex w-full cursor-pointer flex-row items-center justify-between border-t-[1px] p-[16px]"
                    onClick={onLogout}
                >
                    <UrText
                        text="로그아웃"
                        variant="title-s"
                        className="text-ur-gray-scale-550"
                    />
                </div>
                <div
                    className="border-t-ur-gray-scale-200 flex w-full cursor-pointer flex-row items-center justify-between border-t-[1px] p-[16px]"
                    onClick={onSignout}
                >
                    <UrText
                        text="회원탈퇴"
                        variant="title-s"
                        className="text-ur-gray-scale-550"
                    />
                </div>
            </div>
        </div>
    )
}
