import { twMerge } from 'tailwind-merge'
import { ReactNode, useCallback } from 'react'
import { UrText, UrTextVariant } from '@/components/unretired/UrText.tsx'

type UrButtonProps = {
    className?: string
    text: string
    textVariant?: UrTextVariant
    variant?: UrButtonVariant
    disabled?: boolean
    leading?: ReactNode
    trailing?: ReactNode
    onClick?: () => void
}

export const UrButton = ({
    className,
    text,
    textVariant = 'title-xs',
    variant = 'solid-primary',
    disabled,
    leading,
    trailing,
    onClick
}: UrButtonProps) => {
    const variantStyle = disabled
        ? variantStyles['disabled']
        : variantStyles[variant]

    const handleClick = useCallback(() => {
        if (disabled) return
        onClick?.()
    }, [disabled, onClick])

    return (
        <button
            className={twMerge(
                variantStyle,
                'flex flex-row items-center justify-center gap-[16px] rounded-[10px] px-[32px] py-[12px]',
                'transition-colors duration-150 ease-in-out',
                !disabled && 'cursor-pointer hover:opacity-90',
                className
            )}
            disabled={disabled}
            onClick={handleClick}
        >
            {leading && leading}
            <UrText variant={textVariant} text={text} />
            {trailing && trailing}
        </button>
    )
}

type UrButtonVariant =
    | 'solid-primary'
    | 'solid-secondary'
    | 'solid-neutral'
    | 'solid-ghost'
    | 'outline-primary'
    | 'outline-secondary'
    | 'outline-neutral'
    | 'solid-outline-primary'
    | 'solid-outline-secondary'
    | 'solid-outline-neutral'

const variantStyles: Record<UrButtonVariant | 'disabled', string> = {
    disabled: 'bg-ur-grey-1 text-ur-grey-2 opacity-60',

    'solid-primary': 'bg-ur-primary-1 active:bg-ur-primary-2 text-ur-white',
    'solid-secondary':
        'bg-ur-secondary-1 active:bg-ur-secondary-2 text-ur-white',
    'solid-neutral': 'bg-ur-grey-2 active:bg-ur-grey-3 text-ur-white',
    'solid-ghost': '',

    'outline-primary':
        'border-[2px] border-ur-primary-1 active:border-ur-primary-2 text-ur-primary-1',
    'outline-secondary':
        'border-[2px] border-ur-secondary-1 active:border-ur-secondary-2 text-ur-secondary-1',
    'outline-neutral':
        'border-[2px] border-ur-grey-2 active:border-ur-grey-3 text-ur-grey-2',

    'solid-outline-primary':
        'bg-ur-primary-2 border-ur-primary-1 border-[2px] text-ur-white active:opacity-90',
    'solid-outline-secondary':
        'bg-ur-secondary-2 border-ur-secondary-1 border-[2px] text-ur-white active:opacity-90',
    'solid-outline-neutral':
        'bg-ur-grey-2 border-ur-white active:bg-ur-grey-3 text-ur-white active:border-ur-stroke-grey border-[2px]'
}
