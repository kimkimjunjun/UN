import React from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import { UrButton } from './UrButton'
import { UrText, UrTextVariant } from './UrText'
import { twMerge } from 'tailwind-merge'

export interface UrPopupModalProps {
    /** 모달 열림 상태 */
    open: boolean
    /** 모달 열림/닫힘 상태 변경 핸들러 */
    onOpenChange: (open: boolean) => void
    /** 상단 타이틀 텍스트 */
    title: string
    /** 본문 텍스트 또는 JSX */
    children: React.ReactNode
    /** 취소 버튼 텍스트 */
    cancelText?: string
    /** 확인 버튼 텍스트 */
    confirmText?: string
    /** 취소 클릭 핸들러 */
    onCancel?: () => void
    /** 확인 클릭 핸들러 */
    onConfirm: () => void
    widthSize?: string
    padding?: string
    cancelBtnClassName?: string
    confirmBtnClassName?: string
    /** x button 보이기 여부 */
    isHideXBtn?: boolean
    textSize?: UrTextVariant
}

const UrPopupModal: React.FC<UrPopupModalProps> = ({
    open,
    onOpenChange,
    title,
    children,
    cancelText = '취소',
    confirmText = '확인',
    onCancel,
    onConfirm,
    widthSize,
    padding,
    cancelBtnClassName,
    confirmBtnClassName,
    isHideXBtn,
    textSize = 'title-s'
}) => {
    return (
        <Dialog.Root open={open} onOpenChange={onOpenChange}>
            <Dialog.Portal>
                <Dialog.Overlay className="bg-ur-black-40 fixed inset-0" />
                <Dialog.Content
                    className={twMerge(
                        'bg-ur-gray-scale-100 fixed top-1/2 left-1/2 flex h-fit w-[420px] -translate-x-1/2 -translate-y-1/2 flex-col gap-[16px] rounded-[12px] focus:outline-none',
                        widthSize ?? 'w-[420px]',
                        padding ?? 'px-[40px] py-[35px]'
                    )}
                >
                    {/* Header */}
                    {onCancel && !isHideXBtn && (
                        <div className="flex items-center justify-end">
                            <Dialog.Close asChild>
                                <button
                                    className="rounded-[16px] hover:bg-gray-100 focus:outline-none"
                                    onClick={onCancel}
                                >
                                    <X className="h-[16px] w-[16px] text-black" />
                                </button>
                            </Dialog.Close>
                        </div>
                    )}

                    {/* Body */}
                    <div className="text-ur-gray-scale-900 flex flex-col items-center justify-center gap-[8px]">
                        <Dialog.Title className="flex items-center justify-center">
                            <UrText
                                text={title}
                                variant={textSize}
                                className="whitespace-pre-line"
                            />
                        </Dialog.Title>
                        <div>{children}</div>
                    </div>

                    {/* Footer */}
                    <div className="flex justify-center gap-[12px]">
                        {onCancel && cancelText && (
                            <UrButton
                                text={cancelText}
                                variant="solid-primary"
                                onClick={onCancel}
                                className={twMerge(
                                    `bg-ur-gray-scale-500 active:bg-ur-gray-scale-500/90 w-full px-[24px] py-[16px]`,
                                    cancelBtnClassName
                                )}
                            />
                        )}
                        {onConfirm && confirmText && (
                            <UrButton
                                text={confirmText}
                                variant="solid-primary"
                                onClick={onConfirm}
                                className={twMerge(
                                    `bg-ur-secondary active:bg-ur-secondary/90 w-full px-[24px] py-[16px]`,
                                    confirmBtnClassName
                                )}
                            />
                        )}
                    </div>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    )
}

export default UrPopupModal
