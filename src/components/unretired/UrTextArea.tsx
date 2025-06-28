import { useCallback, useRef } from 'react'
import { twMerge } from 'tailwind-merge'
import { UrText } from '@/components/unretired/UrText'

type UrTextAreaProps = {
    className?: string
    label?: string
    value: string
    onChange: (val: string) => void
    placeholder?: string
    error?: string
    maxLength?: number
    disabled?: boolean
    leading?: React.ReactNode
    trailing?: React.ReactNode
    size?: UrTextFieldSize
    radius?: UrTextFieldRadius
    autoGrow?: boolean
    rows?: number
    maxRows?: number
    lineHeight?: number // px 단위 줄 높이
    onFocus?: () => void
}

type UrTextFieldSize = 'sm' | 'md' | 'lg'
type UrTextFieldRadius = 'sm' | 'md' | 'lg'

const sizeStyles: Record<UrTextFieldSize, string> = {
    sm: 'text-body-s px-[12px] py-[8px]',
    md: 'text-body-m px-[16px] py-[12px]',
    lg: 'text-body-l px-[20px] py-[16px]'
}

const radiusStyles: Record<UrTextFieldRadius, string> = {
    sm: 'rounded-[6px]',
    md: 'rounded-[10px]',
    lg: 'rounded-[14px]'
}

export const UrTextArea = ({
    className,
    label,
    value,
    onChange,
    placeholder,
    error,
    maxLength,
    disabled = false,
    leading,
    trailing,
    size = 'md',
    radius = 'md',
    autoGrow = true,
    rows = 3,
    maxRows = 10,
    lineHeight = 24, // 기본 줄 높이 (px)
    onFocus
}: UrTextAreaProps) => {
    const textareaRef = useRef<HTMLTextAreaElement>(null)

    const handleChange = useCallback(
        (e: React.ChangeEvent<HTMLTextAreaElement>) => {
            if (maxLength && e.target.value.length > maxLength) return
            onChange(e.target.value)
        },
        [onChange, maxLength]
    )

    const handleInput = useCallback(
        (e: React.FormEvent<HTMLTextAreaElement>) => {
            const textarea = e.currentTarget
            textarea.style.height = 'auto' // reset height
            textarea.style.height = `${textarea.scrollHeight}px`
        },
        []
    )

    return (
        <div className={twMerge('flex w-full flex-col gap-[4px]', className)}>
            {label && (
                <UrText
                    text={label}
                    variant="body-m"
                    className="text-ur-grey-4 mb-[4px]"
                />
            )}
            <div
                className={twMerge(
                    'bg-ur-gray-scale-100 dark:bg-ur-grey-3 flex w-full items-start border transition-colors',
                    sizeStyles[size],
                    radiusStyles[radius],
                    disabled
                        ? 'bg-ur-grey-1 text-ur-grey-3 cursor-not-allowed'
                        : error
                          ? 'border-ur-error text-ur-grey-4'
                          : 'border-ur-grey-1 text-ur-black dark:text-ur-white focus-within:border-ur-primary-1'
                )}
            >
                {leading && <div className="mr-[8px] pt-[6px]">{leading}</div>}
                <textarea
                    ref={textareaRef}
                    value={value}
                    onChange={handleChange}
                    onInput={autoGrow ? handleInput : undefined}
                    disabled={disabled}
                    placeholder={placeholder}
                    rows={rows}
                    onFocus={onFocus}
                    style={{ lineHeight: `${lineHeight}px` }}
                    className={twMerge(
                        'placeholder:text-ur-grey-1 w-full flex-1 resize-none bg-transparent outline-none',
                        size === 'sm'
                            ? 'text-body-s'
                            : size === 'lg'
                              ? 'text-body-l'
                              : 'text-body-m'
                    )}
                />
                {trailing && (
                    <div className="ml-[8px] pt-[6px]">{trailing}</div>
                )}
            </div>
            <div className="mt-[4px] flex justify-between">
                {error ? (
                    <UrText text={error} className="text-ur-error" />
                ) : (
                    <span />
                )}
                {maxLength && (
                    <div className="text-ur-grey-1 flex items-center gap-[4px]">
                        <UrText
                            text={`${value.length}`}
                            className="text-ur-gray-scale-900 dark:text-ur-white"
                        />
                        /
                        <UrText
                            text={`${maxLength}`}
                            className="text-ur-grey-1"
                        />
                    </div>
                )}
            </div>
        </div>
    )
}
