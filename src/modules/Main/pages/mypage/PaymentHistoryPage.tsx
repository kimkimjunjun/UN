import { twMerge } from 'tailwind-merge'
import { UrText } from '@/components/unretired/UrText'
import UrIcon from '@/components/unretired/UrIcon'
import { useNavigate } from 'react-router-dom'
import IntroLearnerEmoji from '@/assets/images/main/level-emojis/intro_learner_emoji.svg'
import { useBreakpoint } from '@/hooks/useBreakpoint.ts'
import { usePaymentHistoryPage } from '@/modules/Main/pages/mypage/hooks/usePaymentHistoryPage.ts'
import { PaymentHistoryEntity } from '@/modules/Main/services/mainService.ts'
import { UrLessonProgressSection } from '@/modules/Main/components/UrLessonProgressSection.tsx'
import {
    isoDateTimeToDisplayString,
    PaymentStatusDisplayNameMap,
    RefundStatusDisplayNameMap
} from '@/modules/Main/utils/strings.util.ts'
import { UrLoadingSpinner } from '@/modules/Main/components/UrLoadingSpinner.tsx'
import { useCallback, useState } from 'react'
import { UrUserProfileSection } from '@/modules/Main/components/UrUserProfileSection.tsx'
import { RefundAvailableModal } from '@/modules/Main/pages/mypage/refund/RefundAvailableModal.tsx'
import { RefundRequestModal } from '@/modules/Main/pages/mypage/refund/RefundRequestModal.tsx'
import { useRequestRefund } from '@/modules/Main/pages/mypage/refund/hooks/useRequestRefund.ts'

export type RefundAvailableModalState = {
    type: 'refundAvailable'
    isOpen: boolean
    paymentId?: number
}

export type RefundRequestModalState = {
    type: 'refundRequest'
    isOpen: boolean
    paymentEntity: PaymentHistoryEntity
}

export type NoActiveModalState = {
    type: 'none'
}
export type ModalState =
    | RefundAvailableModalState
    | RefundRequestModalState
    | NoActiveModalState

export const PaymentHistoryPage = () => {
    const breakpoint = useBreakpoint()
    const navigate = useNavigate()
    const { paymentHistoryItems, isLoading, error } = usePaymentHistoryPage()

    const [modalState, setModalState] = useState<ModalState>({ type: 'none' })

    const { requestRefund } = useRequestRefund()

    const handleRefundAvailableClick = useCallback(
        (item: PaymentHistoryEntity) => {
            setModalState({
                type: 'refundAvailable',
                isOpen: true,
                paymentId: item.paymentId
            })
        },
        []
    )

    const handleRefundRequestClick = useCallback(
        (itemId: number) => {
            const item = paymentHistoryItems?.find(
                (p) => p.paymentId === itemId
            )
            if (!item) return
            setModalState({
                type: 'refundRequest',
                isOpen: true,
                paymentEntity: item
            })
        },
        [paymentHistoryItems]
    )

    const handleRefundSubmit = useCallback(
        async (paymentId: number, reason: string) => {
            await requestRefund(paymentId, reason)
            setModalState({ type: 'none' })
        },
        [requestRefund]
    )

    const handleModalChange = useCallback((isOpen: boolean) => {
        if (!isOpen) setModalState({ type: 'none' })
    }, [])

    const renderTableRows = useCallback(() => {
        if (isLoading) {
            return (
                <tr>
                    <td colSpan={6} className={'py-8 text-center'}>
                        <UrLoadingSpinner className={'h-fit'} />
                    </td>
                </tr>
            )
        }
        if (error) {
            return (
                <tr>
                    <td colSpan={6} className={'py-8 text-center'}>
                        <UrText text={'오류가 발생 했습니다'} />
                    </td>
                </tr>
            )
        }
        if (!paymentHistoryItems) {
            return <></>
        }
        if (paymentHistoryItems.length <= 0)
            return (
                <tr>
                    <td colSpan={6} className={'py-8 text-center'}>
                        <UrText text={'결제 내역이 없습니다'} />
                    </td>
                </tr>
            )

        return (
            <>
                {paymentHistoryItems.map((item) => (
                    <PaymentHistoryRowItem
                        key={item.paymentId}
                        item={item}
                        onRefundClick={handleRefundAvailableClick}
                    />
                ))}
            </>
        )
    }, [error, handleRefundAvailableClick, isLoading, paymentHistoryItems])

    return (
        <>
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
                    <UrUserProfileSection />
                    <UrLessonProgressSection
                        levelEmojiImageSrc={IntroLearnerEmoji}
                        emojiLabelText={'입문자'}
                        emojiLabelColor={'bg-ur-primary'}
                        emojiBackgroundColor={'bg-ur-primary/40'}
                    />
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
                                    <tr className={'text-nowrap'}>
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
                                <tbody className="divide-ur-gray-scale-200 w-full divide-y">
                                    {renderTableRows()}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
            <RefundAvailableModal
                modalState={modalState}
                onOpenChange={handleModalChange}
                onRefundRequest={handleRefundRequestClick}
            />
            <RefundRequestModal
                modalState={modalState}
                onOpenChange={handleModalChange}
                onRefundSubmit={handleRefundSubmit}
            />
        </>
    )
}

type PaymentHistoryRowItemProps = {
    className?: string
    item: PaymentHistoryEntity
    onRefundClick?: (item: PaymentHistoryEntity) => void
}

export const PaymentHistoryRowItem = ({
    className,
    item,
    onRefundClick
}: PaymentHistoryRowItemProps) => {
    const canSeeRefund = ['NOT_REFUNDABLE', 'REFUNDABLE'].includes(
        item.refundStatus
    )
    return (
        <tr key={item.paymentId} className={twMerge('', className)}>
            <td className="px-6 py-4 whitespace-nowrap">
                <UrText
                    text={isoDateTimeToDisplayString(item.approvedAt)}
                    variant="body-m"
                    className="text-ur-gray-scale-700"
                />
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
                <UrText
                    text={item.orderName}
                    variant="body-m"
                    className="text-ur-gray-scale-700"
                />
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
                <UrText
                    text={`${item.paymentId}`}
                    variant="body-m"
                    className="text-ur-gray-scale-700"
                />
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
                <UrText
                    text={`${item.amount.toLocaleString()}`}
                    variant="body-m"
                    className="text-ur-gray-scale-700"
                />
            </td>
            <td
                className={twMerge(
                    'px-6 py-4 whitespace-nowrap',
                    canSeeRefund ? 'cursor-pointer' : 'cursor-default'
                )}
                onClick={() => {
                    if (!canSeeRefund) return
                    onRefundClick?.(item)
                }}
            >
                <UrText
                    text={RefundStatusDisplayNameMap[item.refundStatus] || '-'}
                    variant="body-m"
                    className={
                        canSeeRefund
                            ? 'text-ur-primary underline'
                            : 'text-ur-gray-scale-500'
                    }
                />
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
                <UrText
                    text={
                        PaymentStatusDisplayNameMap[item.paymentStatus] || '-'
                    }
                    variant="body-m"
                    className={'text-ur-gray-scale-700'}
                />
            </td>
        </tr>
    )
}
