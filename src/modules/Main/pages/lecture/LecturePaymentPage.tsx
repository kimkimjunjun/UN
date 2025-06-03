import { UrText } from '@/components/unretired/UrText'
import { useLecturePage } from './hooks/useLecturePage'
import { formatCurrency } from '@/utils/currencyUtils'
import { UrButton } from '@/components/unretired/UrButton'
import UrIcon from '@/components/unretired/UrIcon'
import { twMerge } from 'tailwind-merge'
import { useState } from 'react'
import { Coupon } from '../../types/coupon'
import KakaopayImg from '@/assets/images/kakaopay.png'
import TosspayImg from '@/assets/images/tosspay.png'

export const LecturePaymentPage = () => {
    const { courseDetail } = useLecturePage()
    const [selectedCoupon, setSelectedCoupon] = useState<Coupon | null>(null)
    const [selectedPayment, setSelectedPayment] = useState<
        null | 'kakaopay' | 'tosspay'
    >(null)

    const handlePurchageLecture = () => {}

    if (!courseDetail) {
        return <div>로딩 중...</div>
    }

    return (
        <div className="bg-ur-gray-scale-150 h-full w-full">
            <div className="mx-auto mt-[24px] flex max-w-[600px] flex-col gap-[24px] px-[16px]">
                <div className="bg-ur-gray-scale-100 flex w-full flex-col gap-[16px] rounded-[12px] p-[16px]">
                    <UrText
                        text="결제 콘텐츠"
                        variant="title-xs"
                        className="text-ur-gray-scale-900"
                    />
                    <div className="flex flex-row gap-[12px]">
                        <img
                            src={courseDetail?.courseImageUrl}
                            alt="강좌 대표 이미지"
                            className="h-[100px] w-[160px] rounded-[8px] object-cover"
                        />
                        <div className="flex flex-col justify-start gap-[4px]">
                            <UrText
                                text={courseDetail?.mainTitle}
                                variant="body-l"
                                className="text-ur-gray-scale-900"
                            />
                            <UrText
                                text={`에피소드 ${courseDetail?.totalEpisodeCount}개, 강의 ${courseDetail?.episodes.reduce(
                                    (total, episode) => {
                                        return total + episode.units.length
                                    },
                                    0
                                )}개`}
                                variant="body-m"
                                className="text-ur-gray-scale-600"
                            />
                        </div>
                    </div>
                    <div className="flex flex-row justify-between">
                        <UrText
                            text="상품 금액"
                            variant="body-l"
                            className="text-ur-gray-scale-900"
                        />
                        <UrText
                            text={`${formatCurrency(courseDetail?.price)} 원`}
                            variant="body-l"
                            className="text-ur-gray-scale-900"
                        />
                    </div>
                </div>
                <div className="bg-ur-gray-scale-100 flex w-full flex-col gap-[40px] rounded-[12px] p-[16px]">
                    <div className="flex flex-col gap-[16px]">
                        <UrText
                            text="쿠폰"
                            variant="title-xs"
                            className="text-ur-gray-scale-900"
                        />
                        <UrButton
                            text={
                                selectedCoupon
                                    ? selectedCoupon.title
                                    : `쿠폰 선택하기`
                            }
                            trailing={<UrIcon name="next_icon" />}
                            textVariant="body-l"
                            className={twMerge(
                                'bg-ur-gray-scale-100 border-ur-gray-scale-200 w-full justify-between rounded-[10px] border-[2px] p-[16px]',
                                selectedCoupon
                                    ? 'text-ur-gray-scale-900'
                                    : 'text-ur-gray-scale-550'
                            )}
                        />
                    </div>
                    <div className="flex flex-col gap-[16px]">
                        <UrText
                            text="결제 금액"
                            variant="title-xs"
                            className="text-ur-gray-scale-900"
                        />
                        <div className="flex flex-col gap-[20px]">
                            <div className="flex w-full flex-row justify-between">
                                <UrText
                                    text="상품 금액"
                                    variant="body-l"
                                    className="text-ur-gray-scale-900"
                                />
                                <UrText
                                    text={`${courseDetail?.price} 원`}
                                    variant="body-l"
                                    className="text-ur-gray-scale-900"
                                />
                            </div>
                            <div className="flex w-full flex-row justify-between">
                                <UrText
                                    text="할인 금액"
                                    variant="body-l"
                                    className="text-ur-gray-scale-900"
                                />
                                <UrText
                                    text={`- ${0} 원`}
                                    variant="body-l"
                                    className="text-ur-gray-scale-900"
                                />
                            </div>
                            <div className="bg-ur-gray-scale-300 h-[1.5px] w-full"></div>
                            <div className="flex w-full flex-row justify-between">
                                <UrText
                                    text="최종 결제 금액"
                                    variant="title-xs"
                                    className="text-ur-gray-scale-900"
                                />
                                <UrText
                                    text={`${formatCurrency(32000)} 원`}
                                    variant="title-xs"
                                    className="text-ur-red-scale-300"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col gap-[16px]">
                        <UrText
                            text="결제 수단"
                            variant="title-xs"
                            className="text-ur-gray-scale-900"
                        />
                        <div className="flex flex-row gap-[12px]">
                            <div
                                className={twMerge(
                                    'h-[64px] flex-1 rounded-[8px] border-[1.5px]',
                                    selectedPayment === 'kakaopay'
                                        ? 'border-ur-primary'
                                        : 'border-ur-gray-scale-200'
                                )}
                                onClick={() => setSelectedPayment('kakaopay')}
                            >
                                <img
                                    src={KakaopayImg}
                                    alt="카카오페이 이미지"
                                    className="h-full w-full px-[50px] py-[0px]"
                                />
                            </div>
                            <div
                                className={twMerge(
                                    'h-[64px] flex-1 rounded-[8px] border-[1.5px]',
                                    selectedPayment === 'tosspay'
                                        ? 'border-ur-primary'
                                        : 'border-ur-gray-scale-200'
                                )}
                                onClick={() => setSelectedPayment('tosspay')}
                            >
                                <img
                                    src={TosspayImg}
                                    alt="토스페이 이미지"
                                    className="h-full w-full px-[50px] py-[0px]"
                                />
                            </div>
                        </div>
                    </div>
                    <UrButton
                        text="결제하기"
                        textVariant="title-xs"
                        className="bg-ur-primary h-[50px] w-full px-[32px] py-[12px]"
                        onClick={handlePurchageLecture}
                    />
                </div>
            </div>
        </div>
    )
}
