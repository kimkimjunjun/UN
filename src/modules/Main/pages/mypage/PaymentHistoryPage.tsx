import { twMerge } from 'tailwind-merge'
import { UrText } from '@/components/unretired/UrText'
import UrIcon from '@/components/unretired/UrIcon'
import { useNavigate } from 'react-router-dom'
import { UrButton } from '@/components/unretired/UrButton'
import { UrTooltip } from '@/components/unretired/UrTooltip'
import { useMypagePage } from './hooks/useMypagePage'
import IntroLearnerEmoji from '@/assets/images/main/level-emojis/intro_learner_emoji.svg'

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
                        <div className="relative flex w-full flex-row items-center">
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
                                                className={
                                                    'text-ur-gray-scale-500'
                                                }
                                            />
                                        </div>
                                        {idx < levels.length - 1 && (
                                            <div className="bg-ur-gray-scale-400 h-[1.5px] w-[62px]" />
                                        )}
                                    </div>
                                ))
                            })()}
                            <div className="absolute -inset-4 z-1 rounded-[16px] bg-black opacity-30"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <UrText
                                    variant={'title-xxs'}
                                    text={
                                        '더 나은 학습 경험을 위해 레벨업 시스템을 준비중이에요!'
                                    }
                                    className="text-ur-gray-scale-100 z-20"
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
                    <div className="w-[24px]" /> {/* Spacer */}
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
