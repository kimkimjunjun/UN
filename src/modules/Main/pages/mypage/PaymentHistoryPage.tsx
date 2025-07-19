import { twMerge } from 'tailwind-merge'
import { UrText } from '@/components/unretired/UrText'
import UrIcon from '@/components/unretired/UrIcon'
import { useNavigate } from 'react-router-dom'
import { UrButton } from '@/components/unretired/UrButton'
import { UrTooltip } from '@/components/unretired/UrTooltip'
import { useMypagePage } from './hooks/useMypagePage'
import IntroLearnerEmoji from '@/assets/images/main/level-emojis/intro_learner_emoji.svg'
import { useBreakpoint } from '@/hooks/useBreakpoint.ts'

const DUMMY_PAYMENT_HISTORY = [
    {
        date: '05. 14 11:30',
        courseName: '강남 3구 영여유치원 설립자의 필살 전략',
        paymentId: 'PH23960H',
        amount: '28,600',
        refundRequest: '환불 요청',
        paymentStatus: '결제 완료'
    },
    {
        date: '05. 14 11:30',
        courseName: '강남 3구 영여유치원 설립자의 필살 전략',
        paymentId: 'PH23960H',
        amount: '28,600',
        refundRequest: '환불 불가',
        paymentStatus: '환불 반려'
    },
    {
        date: '05. 14 11:30',
        courseName: '강남 3구 영여유치원 설립자의 필살 전략',
        paymentId: 'PH23960H',
        amount: '28,600',
        refundRequest: '환불 불가',
        paymentStatus: '환불 완료'
    },
    {
        date: '05. 14 11:30',
        courseName: '강남 3구 영여유치원 설립자의 필살 전략',
        paymentId: 'PH23960H',
        amount: '28,600',
        refundRequest: '환불 불가',
        paymentStatus: '결제 완료'
    },
    {
        date: '05. 14 11:30',
        courseName: '강남 3구 영여유치원 설립자의 필살 전략',
        paymentId: 'PH23960H',
        amount: '28,600',
        refundRequest: '환불 불가',
        paymentStatus: '결제 완료'
    }
]

export const PaymentHistoryPage = () => {
    const breakpoint = useBreakpoint()
    const navigate = useNavigate()
    const { myProfile } = useMypagePage()
    const editProfile = () => {
        navigate('/main/mypage/modify/nickname')
    }
    const goToMyCoupon = () => {
        navigate('/main/mypage/mycoupon')
    }
    return (
        <div
            className={twMerge(
                'mx-auto flex w-full max-w-[1440px] flex-col gap-[80px] px-[16px] pt-[40px] pb-[120px]'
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
                                    myProfile?.profileImageUrl
                                        ? myProfile?.profileImageUrl
                                        : `https://dummyimage.com/300.png/000/fff&text=${myProfile?.nickname[0]}`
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
            <div className="flex w-full flex-col">
                <div
                    className="flex w-full cursor-pointer flex-row items-center gap-[12px] p-[16px]"
                    onClick={() => navigate(-1)}
                >
                    <UrIcon name="prev_icon" size={24} />
                    <UrText
                        text="결제 내역"
                        variant="title-s"
                        className="text-ur-gray-scale-900"
                    />
                    <div className="w-[24px]" />
                    {/* Spacer */}
                </div>
                <div className="flex w-full flex-col">
                    <div className="overflow-x-auto">
                        <table className="divide-ur-gray-scale-200 min-w-full divide-y">
                            <thead className="bg-ur-gray-scale-100">
                                <tr>
                                    <th className="text-ur-gray-scale-500 px-6 py-3 text-left text-xs font-medium tracking-wider uppercase">
                                        결제 일시
                                    </th>
                                    <th className="text-ur-gray-scale-500 px-6 py-3 text-left text-xs font-medium tracking-wider uppercase">
                                        결제 강의
                                    </th>
                                    <th className="text-ur-gray-scale-500 px-6 py-3 text-left text-xs font-medium tracking-wider uppercase">
                                        결제 ID
                                    </th>
                                    <th className="text-ur-gray-scale-500 px-6 py-3 text-left text-xs font-medium tracking-wider uppercase">
                                        결제 금액
                                    </th>
                                    <th className="text-ur-gray-scale-500 px-6 py-3 text-left text-xs font-medium tracking-wider uppercase">
                                        환불 요청
                                    </th>
                                    <th className="text-ur-gray-scale-500 px-6 py-3 text-left text-xs font-medium tracking-wider uppercase">
                                        결제 상태
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-ur-gray-scale-200 divide-y bg-white">
                                {DUMMY_PAYMENT_HISTORY.map((item, index) => (
                                    <tr key={index}>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <UrText
                                                text={item.date}
                                                variant="body-m"
                                                className="text-ur-gray-scale-700"
                                            />
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <UrText
                                                text={item.courseName}
                                                variant="body-m"
                                                className="text-ur-gray-scale-700"
                                            />
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <UrText
                                                text={item.paymentId}
                                                variant="body-m"
                                                className="text-ur-gray-scale-700"
                                            />
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <UrText
                                                text={item.amount}
                                                variant="body-m"
                                                className="text-ur-gray-scale-700"
                                            />
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <UrText
                                                text={item.refundRequest}
                                                variant="body-m"
                                                className={
                                                    item.refundRequest ===
                                                    '환불 요청'
                                                        ? 'text-ur-primary cursor-pointer'
                                                        : 'text-ur-gray-scale-500'
                                                }
                                            />
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <UrText
                                                text={item.paymentStatus}
                                                variant="body-m"
                                                className={
                                                    item.paymentStatus ===
                                                    '환불 반려'
                                                        ? 'text-ur-error'
                                                        : 'text-ur-gray-scale-700'
                                                }
                                            />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {/* Pagination */}
                    <div className="flex items-center justify-center py-4">
                        <nav
                            className="relative z-0 inline-flex -space-x-px rounded-md shadow-sm"
                            aria-label="Pagination"
                        >
                            <button className="border-ur-gray-scale-300 text-ur-gray-scale-500 hover:bg-ur-gray-scale-50 relative inline-flex items-center rounded-l-md border bg-white px-2 py-2 text-sm font-medium">
                                <UrIcon name="prev_icon" size={16} />
                            </button>
                            {[1, 2, 3, 4, 5, 6].map((page) => (
                                <button
                                    key={page}
                                    aria-current="page"
                                    className={
                                        page === 1
                                            ? 'border-ur-primary bg-ur-primary relative z-10 inline-flex items-center border px-4 py-2 text-sm font-medium text-white'
                                            : 'border-ur-gray-scale-300 text-ur-gray-scale-700 hover:bg-ur-gray-scale-50 relative inline-flex items-center border bg-white px-4 py-2 text-sm font-medium'
                                    }
                                >
                                    {page}
                                </button>
                            ))}
                            <span className="border-ur-gray-scale-300 text-ur-gray-scale-700 relative inline-flex items-center border bg-white px-4 py-2 text-sm font-medium">
                                ...
                            </span>
                            <button className="border-ur-gray-scale-300 text-ur-gray-scale-700 hover:bg-ur-gray-scale-50 relative inline-flex items-center border bg-white px-4 py-2 text-sm font-medium">
                                78
                            </button>
                            <button className="border-ur-gray-scale-300 text-ur-gray-scale-500 hover:bg-ur-gray-scale-50 relative inline-flex items-center rounded-r-md border bg-white px-2 py-2 text-sm font-medium">
                                <UrIcon name="next_icon" size={16} />
                            </button>
                        </nav>
                    </div>
                </div>
            </div>
        </div>
    )
}
