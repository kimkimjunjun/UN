import { twMerge } from 'tailwind-merge'
import { ReactNode, useCallback } from 'react'
import { UrText } from '@/components/unretired/UrText.tsx'

type UrChipProps = {
    className?: string
    text: string
    variant?: UrChipVariant
    size?: UrChipSize
    disabled?: boolean
    selected?: boolean
    leading?: ReactNode
    trailing?: ReactNode
    onClick?: () => void
    backgroundColor?: string
}

export const UrChip = ({
    className,
    text,
    variant = 'solid-primary',
    size = 'md',
    disabled = false,
    selected = true,
    leading,
    trailing,
    onClick,
    backgroundColor
}: UrChipProps) => {
    const solidOrOutline = variant?.split('-')[0] as 'solid' | 'outline'
    const variantStyle = disabled
        ? variantStyles['disabled']
        : selected
          ? variantStyles[variant]
          : variantStyles[`${solidOrOutline}-unselected`]

    const sizeStyle = sizeStyles[size]
    const textStyle = textStyles[size]

    const handleClick = useCallback(() => {
        if (disabled) return
        onClick?.()
    }, [disabled, onClick])

    return (
        <button
            className={twMerge(
                variantStyle,
                sizeStyle,
                'flex h-fit w-fit flex-row items-center justify-center gap-[4px]',
                'transition-[colors, opacity] duration-150 ease-in-out',
                !disabled && 'cursor-pointer hover:opacity-90',
                className
            )}
            style={{ backgroundColor: backgroundColor }}
            disabled={disabled}
            onClick={handleClick}
        >
            {leading && leading}
            <UrText className={textStyle} text={text} />
            {trailing && trailing}
        </button>
    )
}

type UrChipVariant =
    | 'solid-primary'
    | 'solid-secondary'
    | 'solid-neutral'
    | 'outline-primary'
    | 'outline-secondary'
    | 'outline-neutral'

type UrChipSize = 'sm' | 'md' | 'lg'

const variantStyles: Record<
    UrChipVariant | 'disabled' | 'solid-unselected' | 'outline-unselected',
    string
> = {
    disabled: 'bg-ur-grey-1 text-ur-grey-2 opacity-60',
    'solid-unselected': 'bg-ur-grey-3 text-ur-grey-1',
    'outline-unselected':
        'border-[2px] border-ur-grey-2 active:opacity-80 text-ur-grey-2',

    'solid-primary': 'bg-ur-primary-2 active:opacity-80 text-ur-white',
    'solid-secondary': 'bg-ur-secondary-2 active:opacity-80 text-ur-white',
    'solid-neutral': 'bg-ur-grey-2 active:opacity-80 text-black',

    'outline-primary':
        'border-[2px] border-ur-primary-2 active:opacity-80 text-ur-primary-2',
    'outline-secondary':
        'border-[2px] border-ur-secondary-2 active:opacity-80 text-ur-secondary-2',
    'outline-neutral':
        'border-[2px] border-ur-grey-2 active:opacity-80 text-ur-grey-2'
}

const sizeStyles: Record<UrChipSize, string> = {
    sm: 'px-[8px] py-[4px] rounded-[4px]',
    md: 'px-[12px] py-[8px] rounded-[4px]',
    lg: 'px-[24px] py-[14px] rounded-[4px]'
}

const textStyles: Record<UrChipSize, string> = {
    sm: 'ur-text-body-s',
    md: 'ur-text-body-m',
    lg: 'ur-text-title-xs'
}
