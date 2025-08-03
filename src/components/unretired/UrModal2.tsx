import React, { ReactNode } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import { UrText } from './UrText'
import { twMerge } from 'tailwind-merge'

export interface UrModalProps {
    /** Whether the modal is open */
    open: boolean
    /** Handler when open state changes */
    onOpenChange: (open: boolean) => void
    /** Modal title */
    title?: string
    /** Modal description (optional) */
    description?: ReactNode
    /** Content of the modal */
    children: ReactNode
    /** Optional footer (e.g., action buttons) */
    footer?: ReactNode
    headerSpacing?: string
    contentClassName?: string
}

const UrModal2: React.FC<UrModalProps> = ({
    open,
    onOpenChange,
    title,
    description,
    children,
    footer,
    headerSpacing,
    contentClassName
}) => {
    return (
        <Dialog.Root open={open} onOpenChange={onOpenChange}>
            <Dialog.Portal>
                <Dialog.Overlay className="bg-ur-black-40 fixed inset-0 z-[9998]" />

                <Dialog.Content
                    className={twMerge(
                        'bg-ur-gray-scale-100 dark:bg-ur-gray-scale-850 fixed top-1/2 left-1/2 z-[9999] flex max-h-[90vh] w-full max-w-[790px] -translate-x-1/2 -translate-y-1/2 flex-col rounded-[10px] focus:outline-none',
                        contentClassName
                    )}
                >
                    {/* 닫기 버튼 */}
                    <div
                        className={twMerge(
                            headerSpacing ?? 'mb-[24px]',
                            'flex items-center justify-end px-[40px] pt-[22px]'
                        )}
                    >
                        <Dialog.Close asChild>
                            <button className="rounded-[24px] hover:bg-gray-100 focus:outline-none dark:hover:bg-gray-700">
                                <X className="h-[24px] w-[24px] text-black dark:text-white" />
                            </button>
                        </Dialog.Close>
                    </div>

                    {/* 제목 / 설명 */}
                    {(title || description) && (
                        <div className="px-[40px]">
                            {title && (
                                <Dialog.Title>
                                    <UrText text={title} variant="title-s" />
                                </Dialog.Title>
                            )}
                            {description && (
                                <Dialog.Description className="text-ur-gray-scale-900 dark:text-ur-gray-scale-100">
                                    {description}
                                </Dialog.Description>
                            )}
                        </div>
                    )}

                    {/* 콘텐츠 */}
                    <div className="flex-1 overflow-auto px-[40px] py-[14px]">
                        {children}
                    </div>

                    {/* 하단 버튼 */}
                    {footer && (
                        <div className="px-[40px] pb-[22px]">{footer}</div>
                    )}
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    )
}

export default UrModal2
