import { UrText } from '@/components/unretired/UrText'
import { useLecturePage } from './hooks/useLecturePage'
import { formatCurrency } from '@/utils/currencyUtils'
import { UrButton } from '@/components/unretired/UrButton'
import UrIcon from '@/components/unretired/UrIcon'
import { twMerge } from 'tailwind-merge'
import { useEffect, useRef, useState } from 'react'
import { Coupon } from '../../types/coupon'
import { useParams } from 'react-router-dom'
import { TossPaymentsSDK } from '@tosspayments/tosspayments-sdk'
import { getTossPaymentsInstance } from '@/utils/tossPayments'
import { generateUUID } from '@/utils/uuidUtils'

export const LecturePaymentPage = () => {
    const { courseId } = useParams()
    const {
        courseDetail,
        orderCourse,
        cancelOrder,
        preparePayment,
        verifyPayment
    } = useLecturePage()
    const [selectedCoupon, setSelectedCoupon] = useState<Coupon | null>(null)
    const paymentRequestButtonRef = useRef<HTMLButtonElement>(null)
    const [tossPayments, setTossPayments] = useState<TossPaymentsSDK | null>(
        null
    )

    /* 1. 구매하기 버튼 핸들러 ---------------------- */
    /* TODO ------------------------------------
        1. 결제창 호출 [클라->토스]
        2. 결제창 띄우기
        3. 결제 수단 인증
        4. SuccessURL 이동 [토스->클라]
        5. 승인 API 요청 [서버->토스]
        6. 승인 결과 응답 [토스->서버]
        7. 결제 결과 응답 [클라->사용자]        */
    const handlePurchageLecture = async (
        amount: number,
        contentsName: string
    ) => {
        let orderId = ''
        if (!courseDetail) {
            return
        }

        if (tossPayments) {
            try {
                const result = await orderCourse([
                    { courseId: courseDetail.courseId, couponCode: null }
                ])
                orderId = result.orderId

                await preparePayment(orderId)

                await verifyPayment({ orderId, amount })

                const customerKey = generateUUID()
                const payment = tossPayments.payment({ customerKey })

                await payment.requestPayment({
                    method: 'CARD',
                    amount: {
                        currency: 'KRW',
                        value: amount
                    },
                    orderId: `${orderId}`,
                    orderName: contentsName,
                    successUrl:
                        window.location.origin +
                        `/main/lecture/${courseId}/payment/success`,

                    failUrl:
                        window.location.origin +
                        `/main/lecture/${courseId}/payment/fail`,

                    card: {
                        useEscrow: true,
                        flowMode: 'DEFAULT',
                        useCardPoint: false,
                        useAppCardOnly: true
                    }
                })
            } catch (error) {
                console.error('결제 요청 실패:', error)
                await cancelOrder({ paymentProvider: 'TOSSPAYMENTS', orderId })
            }
        }
    }

    useEffect(() => {
        const initializeTossPayments = async () => {
            const loadedTossPayments = await getTossPaymentsInstance()
            setTossPayments(loadedTossPayments)
        }

        initializeTossPayments()
    }, [])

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
                            <UrText
                                text={`* 해당 콘텐츠는 결제일로부터 3개월 간 수강 가능합니다.`}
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
                                    text={`${formatCurrency(courseDetail?.price)} 원`}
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
                                    text={`- ${formatCurrency(courseDetail?.price - courseDetail?.finalPrice)} 원`}
                                    variant="body-l"
                                    className="text-ur-red-scale-300"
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
                                    text={`${formatCurrency(courseDetail?.finalPrice)} 원`}
                                    variant="title-xs"
                                    className="text-ur-red-scale-300"
                                />
                            </div>
                            <div
                                className="cursor-pointer"
                                onClick={() =>
                                    window.open(
                                        'https://www.notion.so/1a3c2c93536980b7818cfcddb0b27570?pvs=4',
                                        '_blank'
                                    )
                                }
                            >
                                <UrText
                                    text={'환불정책 바로가기'}
                                    variant="body-m"
                                    className="text-ur-gray-scale-550 underline underline-offset-2"
                                />
                            </div>
                        </div>
                    </div>
                    {/* <div className="flex flex-col gap-[16px]">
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
                                    className="h-full w-full"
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
                                    className="h-full w-full"
                                />
                            </div>
                        </div>
                    </div> */}
                    <button
                        id="payment-request-button"
                        ref={paymentRequestButtonRef}
                        onClick={() =>
                            handlePurchageLecture(
                                courseDetail?.finalPrice,
                                courseDetail?.mainTitle
                            )
                        }
                        className="active:bg-ur-primary-2 text-ur-white bg-ur-primary ur-text-title-xs h-[50px] w-full cursor-pointer rounded-[10px] px-[32px] py-[12px]"
                    >
                        결제하기
                    </button>
                </div>
            </div>
        </div>
    )
}
