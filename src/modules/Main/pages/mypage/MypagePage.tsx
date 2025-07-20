import { useEffect, useState } from 'react'
import { useMypagePage } from './hooks/useMypagePage'
import { twMerge } from 'tailwind-merge'
import { UrText } from '@/components/unretired/UrText'
import UrIcon from '@/components/unretired/UrIcon'
import { UrButton } from '@/components/unretired/UrButton'
import IntroLearnerEmoji from '@/assets/images/main/level-emojis/intro_learner_emoji.svg'
import { UrMessageBanner } from '../../components/UrMessageBanner'
// import MypageBanner1Image from '@/assets/images/mypage_banner_1.svg'
import Banner1Image from '@/assets/images/main/banner_1.svg'
import MypageBanner2Image from '@/assets/images/mypage_banner_2.svg'
import { useAuthStore } from '@/store/authStore'
import { useNavigate } from 'react-router-dom'
import { UrTooltip } from '@/components/unretired/UrTooltip'
import UrModal from '@/components/unretired/UrModal'
import { UrTextArea } from '@/components/unretired/UrTextArea'
import UrPopupModal from '@/components/unretired/UrPopupModal'
import { CONFIG } from '@/services/config'
import KakaoInviteProfile from '@assets/images/kakao_invite_profile.png'
import { useBreakpoint } from '@/hooks/useBreakpoint'

export const MypagePage = () => {
    const navigate = useNavigate()
    const logout = useAuthStore((state) => state.logout)
    const breakpoint = useBreakpoint()
    const {
        myProfile,
        logout: logoutApi,
        deleteAccount: handleDeleteAccount
    } = useMypagePage()
    const [showOpenModal, setShowOpenModal] = useState(false)
    const [selected, setSelected] =
        useState<DeleteAccountReasons>('NOT_SATISFIED')
    const [customReason, setCustomReason] = useState('')
    const [error, setError] = useState('')
    const [showDeleteDoneModal, setShowDeleteDoneModal] = useState(false)
    const [showLogoutModal, setShowLogoutModal] = useState(false)

    const editProfile = () => {
        navigate('/main/mypage/modify/nickname')
    }
    const goToMyCoupon = () => {
        navigate('/main/mypage/mycoupon')
    }
    const onLogout = async () => {
        try {
            await logoutApi()
            logout()
            navigate('/main', { replace: true })
        } catch (error) {
            console.error('로그아웃 실패:', error)
        }
    }
    const onClickCancel = () => {
        setShowLogoutModal(false)
    }

    const onClickDeleteAccount = () => {
        setShowOpenModal(true)
    }

    const onClickDeleteConfirm = () => {
        setShowDeleteDoneModal(false)
        logoutApi()
        logout()
    }

    const onDeleteAccount = async () => {
        const isOk = await handleDeleteAccount(
            selected,
            selected === 'ETC'
                ? customReason.trim()
                : DELETE_ACCOUNT_REASONS[selected]
        )
        if (!isOk) {
            setError('탈퇴 사유를 입력해 주세요.')
            return
        }
        setShowOpenModal(false)
        setShowDeleteDoneModal(true)
    }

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
                    'https://unretired.co.kr/imgs/logo/kakao_invite_profile.png',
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

    useEffect(() => {
        console.log('myProfile :', myProfile)
    }, [myProfile])

    if (!myProfile) {
        return <div>로딩 중...</div>
    }

    return (
        <div
            className={twMerge(
                'tablet:gap-[80px] mx-auto flex w-full max-w-[1440px] flex-col gap-[16px] px-[16px] pt-[40px] pb-[120px]'
            )}
        >
            <div
                className={twMerge(
                    'flex w-full',
                    breakpoint === 'web'
                        ? 'flex-row gap-[24px]'
                        : 'flex-col gap-[16px]'
                )}
            >
                <div
                    className={twMerge(
                        'bg-ur-gray-scale-150 flex flex-1 flex-col justify-between gap-[24px] rounded-[12px] px-[16px] py-[20px]'
                    )}
                >
                    <div
                        className={twMerge(
                            'flex w-full flex-row justify-between'
                        )}
                    >
                        <div className="flex w-full flex-row items-start justify-start gap-[16px]">
                            <img
                                src={
                                    myProfile?.profileImageUrl ===
                                    'https://cdn.unretired.co.kr/'
                                        ? IntroLearnerEmoji
                                        : myProfile.profileImageUrl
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
                                        breakpoint === 'mobile'
                                            ? 'title-s'
                                            : 'title-m'
                                    }
                                    className={twMerge(
                                        'text-ur-gray-scale-900'
                                    )}
                                />
                                <UrText
                                    text={myProfile?.email}
                                    variant={
                                        breakpoint === 'mobile'
                                            ? 'body-m'
                                            : 'body-l'
                                    }
                                    className={twMerge(
                                        'text-ur-gray-scale-600'
                                    )}
                                />
                            </div>
                            <UrIcon
                                name="edit_icon"
                                size={24}
                                onClick={editProfile}
                            />
                        </div>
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
                        'bg-ur-gray-scale-150 flex h-full flex-1 flex-col justify-between gap-[24px] rounded-[12px] px-[16px] py-[20px]'
                    )}
                >
                    <div className="flex flex-row items-center justify-between gap-[8px]">
                        <div className="flex w-fit flex-row flex-wrap items-center gap-x-[12px] gap-y-[8px]">
                            <UrText
                                text="나의 학습 등급"
                                variant={
                                    breakpoint === 'mobile'
                                        ? 'title-xs'
                                        : 'title-m'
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
                        <UrButton
                            text="친구 초대"
                            textVariant="title-xs"
                            leading={<UrIcon name="plus_icon" size={16} />}
                            className="text-ur-gray-scale-100 bg-ur-primary flex shrink-0 flex-row gap-[4px] px-[16px] py-[8px] text-nowrap"
                            onClick={sendKakaoInvite}
                        />
                    </div>
                    <div className="mobile:gap-[16px] tablet:gap-[32px] flex flex-row items-center justify-between gap-[8px]">
                        <div className="relative max-h-[92px] min-h-[69px] w-full max-w-[80px] min-w-[60px]">
                            <img
                                src={IntroLearnerEmoji}
                                alt="사용자 레벨 이미지"
                            />
                            <UrText
                                text="입문자"
                                variant="title-xxxs"
                                className="bg-ur-primary text-ur-gray-scale-100 absolute right-0 bottom-0 left-0 mx-auto h-[20px] w-fit rounded-[4px] px-[4px] py-[2px]"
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
            </div>
            <div className={`flex flex-row flex-wrap gap-x-[24px] gap-y-[8px]`}>
                <UrMessageBanner
                    className={'flex-1'}
                    image={
                        <img
                            src={Banner1Image}
                            alt={'banner1'}
                            className={`aspect-auto h-full`}
                        />
                    }
                    mainText={'보고 싶은 콘텐츠가 있으신가요?'}
                    subText={'여러분의 제안으로 새로운 콘텐츠가 만들어집니다.'}
                    formLink="https://forms.gle/WMZ2Uabdb8qpPTiu8"
                />
                {/* 배너 변경 요청 */}
                {/* <UrMessageBanner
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
                /> */}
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
                    formLink="https://forms.gle/JTXjkWAykA2GjNJM8"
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
                    onClick={() => {
                        window.open('https://pf.kakao.com/_xhFcBn')
                    }}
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
                    onClick={() => setShowLogoutModal(true)}
                >
                    <UrText
                        text="로그아웃"
                        variant="title-s"
                        className="text-ur-gray-scale-550"
                    />
                </div>
                <div
                    className="border-t-ur-gray-scale-200 flex w-full cursor-pointer flex-row items-center justify-between border-t-[1px] p-[16px]"
                    onClick={onClickDeleteAccount}
                >
                    <UrText
                        text="회원탈퇴"
                        variant="title-s"
                        className="text-ur-gray-scale-550"
                    />
                </div>
            </div>
            <UrPopupModal
                open={showLogoutModal}
                onOpenChange={setShowLogoutModal}
                title="로그아웃 하시겠어요?"
                confirmText="로그아웃"
                cancelText="취소"
                onConfirm={onLogout}
                onCancel={onClickCancel}
                widthSize="w-[316px]"
                padding="p-[32px]"
            >
                <></>
            </UrPopupModal>
            <UrModal
                open={showOpenModal}
                onOpenChange={setShowOpenModal}
                title="이용 중 불편한 점이 있으셨나요?"
                headerSpacing={'mb-0'}
                contentClassName="w-full"
                description={
                    <UrText
                        variant="body-l"
                        text={
                            '더 나은 서비스를 제공하기 위해 의견을 듣고 싶어요.\n탈퇴 이유를 알려주시면 개선에 반영하겠습니다. '
                        }
                        className="whitespace-pre-wrap"
                    />
                }
                footer={
                    <div className="flex w-full justify-center gap-[24px]">
                        <UrButton
                            text={`취소`}
                            onClick={() => setShowOpenModal(false)}
                            textVariant="title-s"
                            variant="solid-outline-neutral"
                            className="text-ur-gray-scale-100 w-full basis-1/2 rounded-[12px] py-4"
                        />
                        <UrButton
                            text={`탈퇴`}
                            onClick={onDeleteAccount}
                            textVariant="title-s"
                            className="text-ur-gray-scale-100 w-full basis-1/2 rounded-[12px] py-4"
                        />
                    </div>
                }
            >
                <div className="flex flex-col items-start gap-6">
                    <UrText variant="title-s" text={'탈퇴 사유'} />
                    {Object.entries(DELETE_ACCOUNT_REASONS).map(
                        ([key, label]) => (
                            <label
                                key={key}
                                className="flex flex-row items-center gap-2"
                            >
                                <input
                                    type="radio"
                                    name="exit_reason"
                                    checked={selected === key}
                                    onChange={() =>
                                        setSelected(key as DeleteAccountReasons)
                                    }
                                />
                                <UrText
                                    variant="body-l"
                                    text={label}
                                    className={
                                        selected === key
                                            ? 'text-ur-gray-scale-900'
                                            : 'text-ur-gray-scale-600'
                                    }
                                ></UrText>
                            </label>
                        )
                    )}
                </div>
                <UrTextArea
                    placeholder="탈퇴 사유를 입력해 주세요."
                    value={customReason}
                    onChange={setCustomReason}
                    maxLength={100}
                    maxRows={24}
                    rows={1}
                    className="mt-2"
                    onFocus={() => {
                        setSelected('ETC')
                        setError('')
                    }}
                    error={error}
                />
            </UrModal>
            <UrPopupModal
                open={showDeleteDoneModal}
                onOpenChange={setShowDeleteDoneModal}
                title="소중한 의견 감사합니다."
                confirmText="확인"
                onConfirm={onClickDeleteConfirm}
            >
                <div className="flex h-[72px] w-full items-center justify-center">
                    <UrText
                        text={
                            '고객님의 의견을 바탕으로 더 나은 서비스를 제공할 수 있도록 노력하겠습니다. 탈퇴가 완료되었으며,\n다시 돌아오실 날을 기다릴게요. 😊'
                        }
                        variant="body-l"
                        className="text-ur-gray-scale-900 text-center whitespace-pre-wrap"
                    />
                </div>
            </UrPopupModal>
        </div>
    )
}

const DELETE_ACCOUNT_REASONS = {
    NOT_SATISFIED: '서비스가 기대에 미치치 못함',
    SWITCH_TO_OTHER_SERVICE: '다른 서비스를 이용할 계획',
    TEMPORALLY_SIGN_OUT: '일시적으로 사용하지 않음',
    ETC: '직접 입력'
} as const

type DeleteAccountReasons = keyof typeof DELETE_ACCOUNT_REASONS
