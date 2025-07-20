import * as Dialog from '@radix-ui/react-dialog'
import { twMerge } from 'tailwind-merge'
import { useRefundAvailable } from '@/modules/Main/pages/mypage/refund/hooks/useRefundAvailable.ts'
import {
    ModalState,
    RefundAvailableModalState
} from '@/modules/Main/pages/mypage/PaymentHistoryPage.tsx'
import UrIcon from '@/components/unretired/UrIcon.tsx'
import { UrText } from '@/components/unretired/UrText.tsx'
import { Divider } from '@/pages/ComponentShowcase/ComponentShowcasePage.tsx'
import { UrButton } from '@/components/unretired/UrButton.tsx'
import { useCallback } from 'react'

type RefundAvailableModalProps = {
    modalState: ModalState
    onOpenChange: (isOpen: boolean) => void
    onRefundRequest: (itemId: number) => void
}

export const RefundAvailableModal = ({
    modalState,
    onOpenChange,
    onRefundRequest
}: RefundAvailableModalProps) => {
    modalState = modalState as RefundAvailableModalState
    const { refundAvailableStatus } = useRefundAvailable(modalState.paymentId)
    const isOpen = modalState.type === 'refundAvailable'
    const titleText = refundAvailableStatus?.isRefundable
        ? '환불 요청'
        : '환불 요청 불가'
    const detailText = refundAvailableStatus?.isRefundable
        ? '해당 콘텐츠는 취소가능합니다.\n환불 정책을 확인해 주세요.'
        : '해당 콘텐츠는 환불할 수 없습니다.\n환불 정책을 확인해 주세요.'
    const buttonText = refundAvailableStatus?.isRefundable
        ? '환불 요청'
        : '확인'

    const handleButtonClick = useCallback(() => {
        if (
            refundAvailableStatus?.isRefundable &&
            modalState.paymentId !== undefined
        ) {
            onRefundRequest(modalState.paymentId)
            return
        }
        onOpenChange(false)
    }, [onOpenChange, onRefundRequest, refundAvailableStatus?.isRefundable])

    return (
        <Dialog.Root open={isOpen} onOpenChange={onOpenChange}>
            <Dialog.Portal>
                <Dialog.Overlay className="bg-ur-black-40 fixed inset-0 z-[9998]" />
                {!refundAvailableStatus ? (
                    <></>
                ) : (
                    <Dialog.Content
                        className={twMerge(
                            'bg-ur-gray-scale-100 fixed top-1/2 left-1/2 z-[9999] flex max-h-[90vh] w-full max-w-[640px] -translate-x-1/2 -translate-y-1/2 flex-col overflow-auto rounded-[10px] focus:outline-none'
                        )}
                    >
                        <div
                            className={
                                'flex h-full w-full flex-col gap-[24px] p-[24px]'
                            }
                        >
                            <div
                                className={`flex flex-row justify-between gap-[16px]`}
                            >
                                <Dialog.Title>
                                    <UrText
                                        text={titleText}
                                        variant={'title-s'}
                                    />
                                </Dialog.Title>
                                <Dialog.Close asChild>
                                    <button className="cursor-pointer rounded-[24px] hover:bg-gray-100 focus:outline-none">
                                        <UrIcon name={'MdClose'} />
                                    </button>
                                </Dialog.Close>
                            </div>
                            <UrText
                                text={detailText}
                                variant={'body-l'}
                                className={`text-ur-gray-scale-550 whitespace-pre-wrap`}
                            />
                            <Divider
                                className={`bg-ur-gray-scale-300 h-[1.5px]`}
                            />
                            <div className={`flex flex-col gap-[8px]`}>
                                <UrText
                                    text={'환불 정책'}
                                    variant={'title-s'}
                                />
                                <div
                                    className={twMerge(
                                        `flex flex-row items-center gap-[8px]`,
                                        refundAvailableStatus.isWithinRefundPeriod
                                            ? 'text-green-600'
                                            : 'text-ur-error'
                                    )}
                                >
                                    <UrIcon
                                        name={
                                            refundAvailableStatus.isWithinRefundPeriod
                                                ? 'MdCheck'
                                                : 'MdBlock'
                                        }
                                        size={20}
                                    />
                                    <UrText
                                        text={`콘첸츠 구매일 7일 ${refundAvailableStatus.isWithinRefundPeriod ? '미만' : '초과'}`}
                                        variant={'body-l'}
                                    />
                                </div>
                                <div
                                    className={twMerge(
                                        `flex flex-row items-center gap-[8px]`,
                                        refundAvailableStatus.isProgressRateUnderRefundLimit
                                            ? 'text-green-600'
                                            : 'text-ur-error'
                                    )}
                                >
                                    <UrIcon
                                        name={
                                            refundAvailableStatus.isProgressRateUnderRefundLimit
                                                ? 'MdCheck'
                                                : 'MdBlock'
                                        }
                                        size={20}
                                    />
                                    <UrText
                                        text={`콘텐츠 진도율 7% ${refundAvailableStatus.isProgressRateUnderRefundLimit ? '미만' : '초과'}`}
                                        variant={'body-l'}
                                    />
                                </div>
                            </div>
                            <UrButton
                                text={buttonText}
                                onClick={handleButtonClick}
                            />
                        </div>
                    </Dialog.Content>
                )}
            </Dialog.Portal>
        </Dialog.Root>
    )
}
