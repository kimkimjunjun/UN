import React, { ReactNode } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import { UrText } from './UrText'
import { twMerge } from 'tailwind-merge'
import { useBreakpoint } from '@/hooks/useBreakpoint'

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

const UrModal: React.FC<UrModalProps> = ({
    open,
    onOpenChange,
    title,
    description,
    children,
    footer,
    headerSpacing,
    contentClassName
}) => {
    const breakpoint = useBreakpoint()
    return (
        <Dialog.Root open={open} onOpenChange={onOpenChange}>
            <Dialog.Portal>
                <Dialog.Overlay className="bg-ur-black-40 fixed inset-0 z-[9998]" />

                <Dialog.Content
                    className={twMerge(
                        'bg-ur-gray-scale-100  fixed top-1/2 left-1/2 z-[9999] flex max-h-[90vh] w-full max-w-[790px] -translate-x-1/2 -translate-y-1/2 flex-col rounded-[10px] focus:outline-none',
                        contentClassName
                    )}
                >
                    {/* 닫기 버튼 */}
                    <div
                        className={twMerge(
                            headerSpacing ?? 'mb-[24px]',
                            'flex items-center justify-end px-[40px] pt-[32px]'
                        )}
                    >
                        <Dialog.Close asChild>
                            <button className="rounded-[24px] hover:bg-gray-100 focus:outline-none ">
                                <X className="h-[24px] w-[24px] text-black " />
                            </button>
                        </Dialog.Close>
                    </div>

                    {/* 제목 / 설명 */}
                    {(title || description) && (
                        <div className="px-[40px]">
                            {title && (
                                <Dialog.Title>
                                    <UrText text={title} variant={
                                        breakpoint === 'mobile'
                                            ? 'title-s' : breakpoint === 'tablet' ? "title-s"
                                                : 'title-l'
                                    } />
                                </Dialog.Title>
                            )}
                            {description && (
                                <Dialog.Description className="text-ur-gray-scale-900">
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
                        <div className="px-[40px] pb-[32px]">{footer}</div>
                    )}
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    )
}

export default UrModal
