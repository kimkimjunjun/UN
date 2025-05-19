import { ReactNode } from 'react'
import { twMerge } from 'tailwind-merge'
import { UrChip } from '@/components/unretired/UrChip.tsx'

interface UrLecturerCenterCardProps {
    className?: string
    variant?: UrLecturerCenterCardVariant
    tagText?: string
    children: ReactNode
    action?: ReactNode
    footer?: ReactNode
}

export const UrLecturerCenterCard = ({
    className,
    variant = 'neutral',
    tagText,
    children,
    action,
    footer
}: UrLecturerCenterCardProps) => {
    const style = variantStyles[variant]
    return (
        <div
            className={twMerge(
                `flex h-[320px] w-[320px] flex-col items-center justify-center gap-[24px] rounded-[10px] border-[2px] p-[40px]`,
                style,
                className
            )}
        >
            {tagText && (
                <UrChip
                    className={'rounded-[9999px]'}
                    text={tagText}
                    variant={'outline-neutral'}
                />
            )}
            {children}
            {action && action}
            {footer && footer}
        </div>
    )
}

type UrLecturerCenterCardVariant = 'primary' | 'secondary' | 'neutral'

const variantStyles: Record<UrLecturerCenterCardVariant, string> = {
    primary: 'border-ur-primary-1',
    secondary: 'border-ur-secondary-1',
    neutral: 'bg-ur-gray-scale-200 border-ur-gray-scale-500'
}
