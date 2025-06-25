import { UrText } from '@/components/unretired/UrText'
import PaySuccessImg from '@assets/images/paysuccess.svg'
import { useSearchParams } from 'react-router-dom'
import { useLecturePage } from './hooks/useLecturePage'
import { formatCurrency } from '@/utils/currencyUtils'
import { UrButton } from '@/components/unretired/UrButton'
import { useEffect, useState } from 'react'
import { getOrderDetail } from '../../services/mainService'

export const LecturePaymentSuccessPage = () => {
    const { courseDetail, successPayment } = useLecturePage()
    const [searchParams] = useSearchParams()
    const [isConfirmed, setIsConfirmed] = useState(true)

    const paymentKey = searchParams.get('paymentKey')
    const orderId = searchParams.get('orderId')
    const amount = Number(searchParams.get('amount'))

    useEffect(() => {
        if (!paymentKey || !orderId || !amount) return
        const confirm = async () => {
            try {
                await successPayment({
                    orderId,
                    paymentKey,
                    amount
                })
            } catch (error) {
                console.error('결제 승인 실패: ', error)
            }
        }
        confirm()
        // 결제 완전 구현 전 결제 완료 확인인 디버깅용, 구현 완료 시 삭제
        // const fetchOrderDetail = async () => {
        //     if (!orderId) return

        //     try {
        //         const orderDetail = await getOrderDetail(orderId)
        //         console.log('주문 상세:', orderDetail)
        //         setIsConfirmed(true)
        //     } catch (error) {
        //         console.error('주문 상세 조회 실패:', error)
        //     }
        // }

        // fetchOrderDetail()
    }, [searchParams])

    return (
        <div className="bg-ur-gray-scale-150 h-full w-full py-[24px]">
            <div className="mx-auto flex h-full w-fit flex-col gap-[24px] px-[16px]">
                <div className="bg-ur-gray-scale-100 flex w-full max-w-[680px] flex-1 flex-col items-center justify-center rounded-[12px] p-[16px]">
                    <img
                        src={PaySuccessImg}
                        alt="결제 완료 이미지"
                        className="h-[100px] w-[100px]"
                    />
                    {isConfirmed ? (
                        <UrText
                            text="결제가 완료 되었습니다."
                            className="h-[30px] w-[536px] justify-center text-center"
                            variant="title-s"
                        />
                    ) : (
                        <UrText
                            text="결제 상태를 확인 중입니다."
                            className="h-[30px] w-[536px] justify-center text-center"
                            variant="title-s"
                        />
                    )}
                </div>
                {isConfirmed && (
                    <>
                        <div className="bg-ur-gray-scale-100 flex h-fit w-full max-w-[680px] rounded-[12px] p-[16px]">
                            <div className="flex flex-col gap-[16px]">
                                <UrText
                                    text="결제 콘텐츠"
                                    className="text-ur-gray-scale-900 h-[24px] w-[536px]"
                                    variant="title-xs"
                                />
                                <div className="flex h-fit w-full flex-row gap-[12px]">
                                    <img
                                        src={courseDetail?.courseImageUrl}
                                        alt="강좌 대표 이미지"
                                        className="h-[100px] w-[160px] rounded-[8px] object-cover"
                                    />
                                    <div className="flex flex-col justify-start gap-[4px]">
                                        <UrText
                                            text={
                                                courseDetail?.mainTitle ||
                                                '없음'
                                            }
                                            variant="body-l"
                                            className="text-ur-gray-scale-900"
                                        />
                                        <UrText
                                            text={`에피소드 ${courseDetail?.totalEpisodeCount}개, 강의 ${courseDetail?.episodes.reduce(
                                                (total, episode) => {
                                                    return (
                                                        total +
                                                        episode.units.length
                                                    )
                                                },
                                                0
                                            )}개`}
                                            variant="body-m"
                                            className="text-ur-gray-scale-600"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="bg-ur-gray-scale-100 flex h-fit w-full max-w-[680px] rounded-[12px] p-[16px]">
                            <div className="flex w-full flex-col gap-[16px]">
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
                                            text={`${formatCurrency(amount)} 원`}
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
                                            text={`${formatCurrency(amount)} 원`}
                                            variant="title-xs"
                                            className="text-ur-red-scale-300"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <UrButton
                            text="내 보관함으로 이동"
                            textVariant="title-xs"
                            className="text-ur-gray-scale-100"
                        />
                    </>
                )}
            </div>
        </div>
    )
}
