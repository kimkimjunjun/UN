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
}

const UrModal: React.FC<UrModalProps> = ({
    open,
    onOpenChange,
    title,
    description,
    children,
    footer,
    headerSpacing
}) => {
    return (
        <Dialog.Root open={open} onOpenChange={onOpenChange}>
            <Dialog.Portal>
                <Dialog.Overlay className="bg-ur-black-40 fixed inset-0 z-[9998]" />

                <Dialog.Content className="bg-ur-gray-scale-100 dark:bg-ur-gray-scale-850 fixed top-1/2 left-1/2 z-[9999] flex max-h-[90vh] w-full max-w-[790px] -translate-x-1/2 -translate-y-1/2 flex-col rounded-[10px] px-[40px] py-[32px] focus:outline-none">
                    <div
                        className={twMerge(
                            headerSpacing ?? 'mb-[24px]',
                            'flex items-center justify-end'
                        )}
                    >
                        <Dialog.Close asChild>
                            <button className="rounded-[24px] hover:bg-gray-100 focus:outline-none dark:hover:bg-gray-700">
                                <X className="h-[24px] w-[24px] text-black dark:text-white" />
                            </button>
                        </Dialog.Close>
                    </div>

                    <div className="mb-[40px] overflow-auto">
                        <div className="mb-[40px] flex flex-col gap-[4px]">
                            {title && (
                                <Dialog.Title className="text-ur-grey-3 dark:text-ur-gray-scale-100">
                                    <UrText text={title} variant="title-l" />
                                </Dialog.Title>
                            )}
                            {description && (
                                <Dialog.Description className="text-ur-gray-scale-900 dark:text-ur-gray-scale-100">
                                    {description}
                                </Dialog.Description>
                            )}
                        </div>

                        {children}
                    </div>

                    {footer && (
                        <div className="flex justify-end space-x-2">
                            {footer}
                        </div>
                    )}
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    )
}

export default UrModal
