import { useEffect, useState } from 'react'
import { useMypagePage } from './hooks/useMypagePage'
import { twMerge } from 'tailwind-merge'
import { UrText } from '@/components/unretired/UrText'
import UrIcon from '@/components/unretired/UrIcon'
import { UrButton } from '@/components/unretired/UrButton'
import IntroLearnerEmoji from '@/assets/images/main/level-emojis/intro_learner_emoji.svg'
import { UrMessageBanner } from '../../components/UrMessageBanner'
import Banner1Image from '@/assets/images/main/banner_1.svg'
import MypageBanner2Image from '@/assets/images/mypage_banner_2.svg'
import { useAuthStore } from '@/store/authStore'
import { useNavigate } from 'react-router-dom'
import UrModal from '@/components/unretired/UrModal'
import { UrTextArea } from '@/components/unretired/UrTextArea'
import UrPopupModal from '@/components/unretired/UrPopupModal'
import { CONFIG } from '@/services/config'
import KakaoInviteProfile from '@assets/images/kakao_invite_profile.png'
import { useBreakpoint } from '@/hooks/useBreakpoint'
import { UrUserProfileSection } from '@/modules/Main/components/UrUserProfileSection.tsx'
import { UrLessonProgressSection } from '@/modules/Main/components/UrLessonProgressSection.tsx'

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
                imageUrl: KakaoInviteProfile,
                link: {
                    mobileWebUrl: 'https://unretired.kr/invite?ref=friend',
                    webUrl: 'https://unretired.kr/invite?ref=friend'
                }
            },
            buttons: [
                {
                    title: '지금 참여하기',
                    link: {
                        mobileWebUrl: 'https://unretired.kr/invite?ref=friend',
                        webUrl: 'https://unretired.kr/invite?ref=friend'
                    }
                }
            ]
        })
    }

    useEffect(() => {
        // console.log('myProfile :', myProfile)
    }, [myProfile])

    if (!myProfile) {
        return (
            <div className={`flex w-full flex-row items-center justify-center`}>
                로딩 중...
            </div>
        )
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
                <UrUserProfileSection />
                <UrLessonProgressSection
                    levelEmojiImageSrc={IntroLearnerEmoji}
                    emojiLabelText={'입문자'}
                    emojiLabelColor={'bg-ur-primary'}
                    emojiBackgroundColor={'bg-ur-primary/40'}
                />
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
