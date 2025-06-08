import { getTossPaymentsInstance } from '@/utils/tossPayments'
import { ANONYMOUS, TossPaymentsSDK } from '@tosspayments/tosspayments-sdk'
import { useEffect, useRef, useState } from 'react'

export function LecturePaymentBillingPage() {
    const [tossPayments, setTossPayments] = useState<TossPaymentsSDK | null>(
        null
    )
    const paymentRequestButtonRef = useRef<HTMLButtonElement>(null)

    const amount = {
        currency: 'KRW',
        value: 1_500
    }

    const generateRandomString = () =>
        window.btoa(String(Math.random())).slice(0, 20)

    useEffect(() => {
        const initializeTossPayments = async () => {
            const loadedTossPayments = await getTossPaymentsInstance()
            setTossPayments(loadedTossPayments)
        }

        initializeTossPayments()
    }, [])

    useEffect(() => {
        if (tossPayments && paymentRequestButtonRef.current) {
            const payment = tossPayments.payment({
                customerKey: ANONYMOUS
            })
            const button = paymentRequestButtonRef.current
            const handlePaymentRequest = async () => {
                try {
                    console.log('dfsdfsdf')
                    await payment.requestPayment({
                        method: 'CARD', // 카드 결제
                        amount: {
                            currency: 'KRW',
                            value: 5000
                        },
                        orderId: '9sANH-EwBXgpAtOnbVGHe', // 고유 주문번호
                        orderName: '토스 티셔츠 외 2건',
                        successUrl:
                            window.location.origin +
                            '/main/lecture/payment/success', // 결제 요청이 성공하면 리다이렉트되는 URL
                        failUrl:
                            window.location.origin +
                            '/main/lecture/payment/fail', // 결제 요청이 실패하면 리다이렉트되는 URL
                        customerEmail: 'customer123@gmail.com',
                        customerName: '김토스',
                        customerMobilePhone: '01012341234',
                        // 카드 결제에 필요한 정보
                        card: {
                            useEscrow: false,
                            flowMode: 'DEFAULT', // 통합결제창 여는 옵션
                            useCardPoint: false,
                            useAppCardOnly: false
                        }
                    })
                } catch (err) {
                    console.error('결제 요청 실패:', err)
                    alert(
                        '결제 요청 중 오류가 발생했습니다. 다시 시도해주세요.'
                    )
                }
            }
            button.addEventListener('click', handlePaymentRequest)

            return () => {
                button.removeEventListener('click', handlePaymentRequest)
            }
        }
    }, [widgets, generateRandomString])

    useEffect(() => {
        return () => {
            // tossPayments.cleanup()
        }
    }, [])

    return (
        <div className="flex w-full flex-col items-center overflow-auto p-[24px]">
            <div className="w-full max-w-[540px]">
                <div id="payment-method" className="w-full"></div>
                <div id="agreement" className="w-full"></div>
                <div className="w-full px-[24px] py-[0px]">
                    <button
                        id="payment-request-button"
                        ref={paymentRequestButtonRef}
                        className="w-full rounded-[10px] bg-[#3282f6] py-[12px] text-[#f9fcff]"
                    >
                        결제하기
                    </button>
                </div>
            </div>
        </div>
    )
}
