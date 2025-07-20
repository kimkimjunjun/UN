import * as Dialog from '@radix-ui/react-dialog'
import { twMerge } from 'tailwind-merge'
import {
    ModalState,
    RefundRequestModalState
} from '@/modules/Main/pages/mypage/PaymentHistoryPage.tsx'
import UrIcon from '@/components/unretired/UrIcon.tsx'
import { UrText } from '@/components/unretired/UrText.tsx'
import { UrButton } from '@/components/unretired/UrButton.tsx'
import { useCallback, useState } from 'react'
import { UrRadioButton } from '@/components/unretired/UrRadioButton.tsx'
import { UrTextField } from '@/components/unretired/UrTextField.tsx'

type RefundRequestModalProps = {
    modalState: ModalState
    onOpenChange: (isOpen: boolean) => void
    onRefundSubmit: (paymentId: number, reason: string) => void
}

export const RefundRequestModal = ({
    modalState,
    onOpenChange,
    onRefundSubmit
}: RefundRequestModalProps) => {
    modalState = modalState as RefundRequestModalState
    const isOpen = modalState.type === 'refundRequest'
    const [selectedRefundReason, setSelectedRefundReason] = useState<
        string | undefined
    >(undefined)

    const [customReasonText, setCustomReasonText] = useState('')

    const handleReasonSelected = useCallback((reasonKey: string) => {
        setSelectedRefundReason(reasonKey)
    }, [])

    const handleSubmit = useCallback(() => {
        if (!modalState.paymentEntity.paymentId || !selectedRefundReason) return
        const reasonText =
            selectedRefundReason === 'custom'
                ? customReasonText
                : refundReasons[selectedRefundReason]
        onRefundSubmit(modalState.paymentEntity.paymentId, reasonText)
    }, [customReasonText, modalState, onRefundSubmit, selectedRefundReason])

    const handleOpenChange = useCallback(
        (isOpen: boolean) => {
            if (isOpen) return
            setSelectedRefundReason(undefined)
            setCustomReasonText('')
            onOpenChange(isOpen)
        },
        [onOpenChange]
    )

    const isSubmitEnabled =
        (selectedRefundReason !== undefined &&
            Object.keys(refundReasons).includes(selectedRefundReason)) ||
        (selectedRefundReason === 'custom' &&
            customReasonText.trim().length >= 1)

    return (
        <Dialog.Root open={isOpen} onOpenChange={handleOpenChange}>
            <Dialog.Portal>
                <Dialog.Overlay className="bg-ur-black-40 fixed inset-0 z-[9998]" />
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
                                    text={'환불요청서'}
                                    variant={'title-s'}
                                />
                            </Dialog.Title>
                            <Dialog.Close asChild>
                                <button className="cursor-pointer rounded-[24px] hover:bg-gray-100 focus:outline-none">
                                    <UrIcon name={'MdClose'} />
                                </button>
                            </Dialog.Close>
                        </div>
                        <div className={`flex flex-col gap-[8px]`}>
                            <UrText text={'환불 상품'} variant={'title-xxs'} />
                            <UrText
                                text={modalState.paymentEntity?.orderName}
                                variant={'body-l'}
                            />
                        </div>
                        <div className={`flex flex-row justify-between`}>
                            <UrText text={'상품 금액'} variant={'body-l'} />
                            <UrText
                                text={`${modalState.paymentEntity?.amount.toLocaleString()} 원`}
                                variant={'body-l'}
                            />
                        </div>
                        <div className={`flex flex-col`}>
                            <UrText
                                text={'환불 사유를 선택해 주세요'}
                                variant={'title-s'}
                            />
                        </div>
                        <div className={`flex flex-col gap-[12px]`}>
                            {Object.entries(refundReasons).map(
                                ([key, value]) => {
                                    return (
                                        <UrRadioButton
                                            key={key}
                                            text={value}
                                            isSelected={
                                                selectedRefundReason === key
                                            }
                                            onClick={() =>
                                                handleReasonSelected(key)
                                            }
                                        />
                                    )
                                }
                            )}
                            <UrRadioButton
                                text={'직접 입력'}
                                isSelected={selectedRefundReason === 'custom'}
                                onClick={() => handleReasonSelected('custom')}
                            />
                            <UrTextField
                                value={customReasonText}
                                placeholder={'직접 입력'}
                                onChange={setCustomReasonText}
                                onFocus={() => handleReasonSelected('custom')}
                            />
                        </div>
                        <UrButton
                            text={'환불 요청'}
                            onClick={handleSubmit}
                            disabled={!isSubmitEnabled}
                        />
                    </div>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    )
}

const refundReasons: Record<string, string> = {
    technicalIssues: '심각한 기술적 문제 발생',
    accidentalPurchase: '중복 도는 실수 결제',
    justBecause: '단순 변심'
}
