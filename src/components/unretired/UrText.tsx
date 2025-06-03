import { twMerge } from 'tailwind-merge'

type UrTextProps = {
    className?: string
    text: string
    variant?: UrTextVariant
}

export const UrText = ({
    className,
    text,
    variant = 'body-m'
}: UrTextProps) => {
    const styleClass = `ur-text-${variant}`
    if (variant === 'heading-l')
        return <h1 className={twMerge(styleClass, className)}>{text}</h1>

    if (variant === 'heading-m')
        return <h2 className={twMerge(styleClass, className)}>{text}</h2>

    if (variant === 'heading-s')
        return <h3 className={twMerge(styleClass, className)}>{text}</h3>

    return <span className={twMerge(styleClass, className)}>{text}</span>
}

export type UrTextVariant =
    | 'body-s'
    | 'body-m'
    | 'body-l'
    | 'body-xl'
    | 'title-xxxs'
    | 'title-xxs'
    | 'title-xs'
    | 'title-s'
    | 'title-m'
    | 'title-l'
    | 'heading-s'
    | 'heading-m'
    | 'heading-l'
