import React, { ReactNode } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { X } from 'lucide-react'

export interface UrModalProps {
    /** Whether the modal is open */
    open: boolean
    /** Handler when open state changes */
    onOpenChange: (open: boolean) => void
    /** Modal title */
    title?: string
    /** Modal description (optional) */
    description?: string
    /** Content of the modal */
    children: ReactNode
    /** Optional footer (e.g., action buttons) */
    footer?: ReactNode
}

const UrModal: React.FC<UrModalProps> = ({
    open,
    onOpenChange,
    title,
    description,
    children,
    footer
}) => {
    return (
        <Dialog.Root open={open} onOpenChange={onOpenChange}>
            <Dialog.Portal>
                <Dialog.Overlay className="bg-ur-black-40 fixed inset-0" />

                <Dialog.Content className="bg-ur-gray-scale-100 dark:bg-ur-gray-scale-850 fixed top-1/2 left-1/2 flex max-h-[960px] w-[790px] -translate-x-1/2 -translate-y-1/2 flex-col rounded-[10px] px-[40px] py-[32px] focus:outline-none">
                    <div className="mb-[24px] flex items-center justify-end">
                        <Dialog.Close asChild>
                            <button className="rounded-[24px] hover:bg-gray-100 focus:outline-none dark:hover:bg-gray-700">
                                <X className="h-[24px] w-[24px] text-black dark:text-white" />
                            </button>
                        </Dialog.Close>
                    </div>

                    <div className="mb-[40px] overflow-auto">
                        {title && (
                            <Dialog.Title className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                                {title}
                            </Dialog.Title>
                        )}
                        {description && (
                            <Dialog.Description className="mb-4 text-sm text-gray-500 dark:text-gray-400">
                                {description}
                            </Dialog.Description>
                        )}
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
