import { twMerge } from 'tailwind-merge'
import { UrText, UrTextVariant } from '@/components/unretired/UrText.tsx'
import { useCallback } from 'react'
import UrIcon from './UrIcon'

type UrCheckboxProps = {
    className?: string
    indicatorStyle?: string
    textVariant?: UrTextVariant
    textStyle?: string
    label: string
    checked: boolean
    onCheckedChange: (checked: boolean) => void
    variant?: UrCheckboxVariant
    disabled?: boolean
}

export const UrCheckbox = ({
    className,
    indicatorStyle,
    textVariant = 'title-xs',
    textStyle,
    label,
    checked,
    onCheckedChange,
    variant = 'primary',
    disabled = false
}: UrCheckboxProps) => {
    const indicatorColorStyle = disabled
        ? indicatorColorStyles['disabled']
        : checked
          ? indicatorColorStyles[variant]
          : indicatorColorStyles['unchecked']
    const textColorStyle = disabled
        ? textColorStyles['disabled']
        : checked
          ? textColorStyles['checked']
          : textColorStyles['unchecked']

    const handleCheckedChange = useCallback(() => {
        if (disabled) return
        onCheckedChange(!checked)
    }, [checked, disabled, onCheckedChange])

    return (
        <div
            className={twMerge(
                'flex w-fit flex-row items-baseline gap-2',
                className
            )}
        >
            <div
                className={twMerge(
                    `flex h-[24px] w-[24px] flex-row items-center justify-center rounded-[4px] p-[2px] text-black`,
                    'transition-[colors, opacity] duration-200 ease-in-out',
                    !disabled && 'cursor-pointer hover:opacity-90'
                    // indicatorColorStyle,
                    // indicatorStyle
                )}
                onClick={handleCheckedChange}
            >
                {checked && !disabled && (
                    <UrIcon name="checkbox_enabled_icon" />
                )}
                {!checked && !disabled && (
                    <UrIcon
                        name={
                            variant === 'secondary'
                                ? 'agreement_checkbox_empty_icon'
                                : 'checkbox_empty_icon'
                        }
                    />
                )}
                {disabled && (
                    <UrIcon
                        name={
                            variant === 'secondary'
                                ? 'agreement_checkbox_empty_icon'
                                : 'checkbox_empty_icon'
                        }
                        className="opacity-40"
                    />
                )}
            </div>
            <label>
                <UrText
                    className={twMerge(
                        'transition-[colors, opacity] duration-400 ease-in-out',
                        textColorStyle,
                        textStyle
                    )}
                    variant={textVariant}
                    text={label}
                />
            </label>
        </div>
    )
}

type UrCheckboxVariant = 'primary' | 'secondary'

const indicatorColorStyles: Record<
    UrCheckboxVariant | 'unchecked' | 'disabled',
    string
> = {
    primary: 'bg-ur-primary-1',
    secondary: 'bg-ur-secondary-1',
    unchecked: 'bg-ur-grey-1',
    disabled: 'bg-ur-grey-1 opacity-40'
}
const textColorStyles: Record<'checked' | 'unchecked' | 'disabled', string> = {
    checked: 'text-ur-white',
    unchecked: 'text-ur-grey-1',
    disabled: 'text-ur-grey-1 opacity-40'
}
