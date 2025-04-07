import { useCallback, useState } from 'react'
import { twMerge } from 'tailwind-merge'
import { Eye, EyeOff } from 'lucide-react'
import { UrText, UrTextVariant } from '@/components/unretired/UrText'

type UrTextFieldProps = {
    className?: string
    label?: string
    labelVariant?: UrTextVariant
    labelClassName?: string
    value: string
    onChange: (val: string) => void
    placeholder?: string
    placeholderClassName?: string
    error?: string
    maxLength?: number
    showMaxLength?: boolean
    disabled?: boolean
    type?: 'text' | 'password' | 'email' | 'number'
    leading?: React.ReactNode
    trailing?: React.ReactNode
    size?: UrTextFieldSize
    radius?: UrTextFieldRadius
}

type UrTextFieldSize = 'sm' | 'md' | 'lg'
type UrTextFieldRadius = 'sm' | 'md' | 'lg'

const sizeStyles: Record<UrTextFieldSize, string> = {
    sm: 'text-body-s px-3 py-2',
    md: 'text-body-m px-4 py-3',
    lg: 'text-body-l px-5 py-4'
}

const radiusStyles: Record<UrTextFieldRadius, string> = {
    sm: 'rounded-[6px]',
    md: 'rounded-[10px]',
    lg: 'rounded-[14px]'
}

export const UrTextField = ({
    className,
    label,
    labelVariant = 'body-m',
    labelClassName,
    value,
    onChange,
    placeholder,
    placeholderClassName,
    error,
    maxLength,
    showMaxLength = false,
    disabled = false,
    type = 'text',
    leading,
    trailing,
    size = 'md',
    radius = 'md'
}: UrTextFieldProps) => {
    const [showPassword, setShowPassword] = useState(false)

    const handleTogglePassword = useCallback(() => {
        setShowPassword((prev) => !prev)
    }, [])

    const handleChange = useCallback(
        (e: React.ChangeEvent<HTMLInputElement>) => {
            if (maxLength && e.target.value.length > maxLength) return
            onChange(e.target.value)
        },
        [onChange, maxLength]
    )

    const isPassword = type === 'password'
    const inputType = isPassword ? (!showPassword ? 'password' : 'text') : type

    return (
        <div className={twMerge('flex w-full flex-col gap-1')}>
            {label && (
                <UrText
                    text={label}
                    variant={labelVariant}
                    className={twMerge('text-ur-white mb-1', labelClassName)}
                />
            )}
            <div
                className={twMerge(
                    'bg-ur-grey-3 flex items-center border transition-colors',
                    sizeStyles[size],
                    radiusStyles[radius],
                    disabled
                        ? 'bg-ur-grey-1 text-ur-grey-3 cursor-not-allowed'
                        : error
                          ? 'border-ur-error text-ur-grey-4'
                          : 'border-ur-stroke-grey text-body-l text-ur-white focus-within:border-ur-primary-1',
                    className
                )}
            >
                {leading && <div className="mr-2">{leading}</div>}
                <input
                    type={inputType}
                    value={value}
                    onChange={handleChange}
                    disabled={disabled}
                    placeholder={placeholder}
                    className={twMerge(
                        'placeholder:text-ur-grey-1 placeholder:text-body-l flex-1 bg-transparent outline-none',
                        size === 'sm'
                            ? 'text-body-s'
                            : size === 'lg'
                              ? 'text-body-l'
                              : 'text-body-m',
                        placeholderClassName
                            ? placeholderClassName
                                  .split(' ')
                                  .map((clsName) => `placeholder:${clsName}`)
                            : ''
                    )}
                />
                {isPassword ? (
                    <button
                        type="button"
                        onClick={handleTogglePassword}
                        className="ml-2 focus:outline-none"
                        disabled={disabled}
                    >
                        {showPassword ? (
                            <Eye size={18} />
                        ) : (
                            <EyeOff size={18} />
                        )}
                    </button>
                ) : (
                    trailing && <div className="ml-2">{trailing}</div>
                )}
            </div>
            <div className="mt-1 flex justify-between">
                {error ? (
                    <UrText text={error} className="text-ur-error" />
                ) : (
                    <span />
                )}
                {maxLength && showMaxLength && (
                    <UrText
                        text={`${value.length}/${maxLength}`}
                        className="text-ur-grey-1"
                    />
                )}
            </div>
        </div>
    )
}
