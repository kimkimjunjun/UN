import { useCallback, useState } from 'react'
import { twMerge } from 'tailwind-merge'
import { Eye, EyeOff } from 'lucide-react'
import { UrText, UrTextVariant } from '@/components/unretired/UrText'

type UrTextFieldProps = {
    className?: string
    label?: string
    labelVariant?: UrTextVariant
    labelStyle?: string
    value: string
    onChange: (val: string) => void
    placeholder?: string
    placeholderStyle?: string
    error?: string
    maxLength?: number
    showMaxLength?: boolean
    disabled?: boolean
    type?:
        | 'text'
        | 'password'
        | 'email'
        | 'number'
        | 'date'
        | 'tel'
        | 'textarea'
    leading?: React.ReactNode
    trailing?: React.ReactNode
    size?: UrTextFieldSize
    radius?: UrTextFieldRadius
    onFocus?: () => void
    onBlur?: () => void
    onKeyDown?: React.KeyboardEventHandler<HTMLInputElement>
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

export const UrTextField = ({
    className,
    label,
    labelVariant = 'body-l',
    labelStyle,
    value,
    onChange,
    placeholder,
    placeholderStyle,
    error,
    maxLength,
    showMaxLength = false,
    disabled = false,
    type = 'text',
    leading,
    trailing,
    size = 'md',
    radius = 'md',
    onFocus,
    onBlur,
    onKeyDown
}: UrTextFieldProps) => {
    const [showPassword, setShowPassword] = useState(false)

    const handleTogglePassword = useCallback(() => {
        setShowPassword((prev) => !prev)
    }, [])

    const handleChange = useCallback(
        // (e: React.ChangeEvent<HTMLInputElement>) => {
        //     if (maxLength && e.target.value.length > maxLength) return
        //     onChange(e.target.value)
        // },
        (e: React.ChangeEvent<HTMLInputElement>) => {
            onChange(e.target.value) // 서버에서 닉네임이 12자 이상으로 옴
        },
        [onChange]
    )

    const isPassword = type === 'password'
    const inputType = isPassword ? (!showPassword ? 'password' : 'text') : type

    return (
        <div className={twMerge('flex w-full flex-col', className)}>
            {label && (
                <UrText
                    text={label}
                    variant={labelVariant}
                    className={twMerge(
                        'text-ur-gray-scale-900 mb-[8px]',
                        labelStyle
                    )}
                />
            )}
            <div
                className={twMerge(
                    'bg-ur-gray-scale-100 flex items-center border transition-colors',
                    sizeStyles[size],
                    radiusStyles[radius],
                    disabled
                        ? 'bg-ur-grey-1 text-ur-grey-3 cursor-not-allowed'
                        : error
                          ? 'border-ur-error text-ur-grey-4'
                          : 'border-ur-gray-scale-400 focus-within:border-ur-primary-1',
                    className
                )}
            >
                {leading && <div className="mr-[8px]">{leading}</div>}
                <input
                    type={inputType}
                    value={value}
                    onChange={handleChange}
                    disabled={disabled}
                    placeholder={placeholder}
                    className={twMerge(
                        'placeholder:text-ur-gray-scale-500 placeholder:text-body-l flex-1 bg-transparent outline-none',
                        placeholderStyle
                            ? placeholderStyle
                                  .split(' ')
                                  .map((clsName) => `placeholder:${clsName}`)
                            : ''
                    )}
                    onFocus={onFocus}
                    onBlur={onBlur}
                    maxLength={maxLength}
                    onKeyDown={onKeyDown}
                />
                {isPassword ? (
                    <button
                        type="button"
                        onClick={handleTogglePassword}
                        className="ml-[8px] focus:outline-none"
                        disabled={disabled}
                    >
                        {showPassword ? (
                            <Eye size={18} />
                        ) : (
                            <EyeOff size={18} />
                        )}
                    </button>
                ) : (
                    trailing && <div className="ml-[8px]">{trailing}</div>
                )}
            </div>
            <div className="mt-[4px] flex justify-between">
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
