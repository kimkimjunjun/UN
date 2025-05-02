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
                <Dialog.Overlay className="bg-opacity-50 bg-ur-black-40 fixed inset-0" />

                <Dialog.Content className="fixed top-1/2 left-1/2 max-h-[90vh] w-full max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white p-6 shadow-lg focus:outline-none dark:bg-gray-800">
                    <div className="mb-4 flex items-center justify-between">
                        {title && (
                            <Dialog.Title className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                                {title}
                            </Dialog.Title>
                        )}
                        <Dialog.Close asChild>
                            <button className="rounded-full p-1 hover:bg-gray-200 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-none dark:hover:bg-gray-700">
                                <X className="h-5 w-5 text-gray-700 dark:text-gray-200" />
                            </button>
                        </Dialog.Close>
                    </div>

                    {description && (
                        <Dialog.Description className="mb-4 text-sm text-gray-500 dark:text-gray-400">
                            {description}
                        </Dialog.Description>
                    )}

                    <div className="mb-4 overflow-auto">{children}</div>

                    {footer && (
                        <div className="mt-6 flex justify-end space-x-2">
                            {footer}
                        </div>
                    )}
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    )
}

export default UrModal
