import { ReactNode } from 'react'
import { twMerge } from 'tailwind-merge'
import { UrText } from '@/components/unretired/UrText'

type UrCardProps = {
    className?: string
    title?: string
    subTitle?: string
    children: ReactNode
    actions?: ReactNode
    padding?: 'none' | 'sm' | 'md' | 'lg'
    rounded?: 'sm' | 'md' | 'lg'
    shadow?: boolean
}

export const UrCard = ({
    className,
    variant = 'elevated',
    title,
    subTitle,
    children,
    actions,
    padding = 'lg',
    rounded = 'md',
    shadow = true
}: UrCardProps) => {
    const paddingStyles: Record<typeof padding, string> = {
        none: 'p-[0px]',
        sm: 'p-[8px]',
        md: 'p-[16px]',
        lg: 'p-[24px]'
    }

    const roundedStyles: Record<typeof rounded, string> = {
        sm: 'rounded-[6px]',
        md: 'rounded-[10px]',
        lg: 'rounded-[14px]'
    }

    return (
        <div
            className={twMerge(
                'flex flex-col bg-[#333]',
                paddingStyles[padding],
                roundedStyles[rounded],
                shadow ? 'shadow-sm' : '',
                className
            )}
        >
            {(title || subTitle) && (
                <div className="mb-[16px]">
                    {title && (
                        <UrText
                            text={title}
                            variant="title-s"
                            className="text-ur-white mb-[4px]"
                        />
                    )}
                    {subTitle && (
                        <UrText
                            text={subTitle}
                            variant="body-m"
                            className="text-ur-grey-3"
                        />
                    )}
                </div>
            )}

            <div className="flex-1">{children}</div>

            {actions && <div className="mt-[16px]">{actions}</div>}
        </div>
    )
}
