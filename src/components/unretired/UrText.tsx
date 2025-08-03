import React from 'react'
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
    const safeText = text || ''; // 이 부분이 핵심입니다!

    const processedText = safeText.split('\n').map((line, index, array) => (
        <React.Fragment key={index}>
            {line}
            {index < array.length - 1 && <br />}
        </React.Fragment>
    ));
    if (variant === 'heading-l')
        return <h1 className={twMerge(styleClass, className)}>{processedText}</h1>

    if (variant === 'heading-m')
        return <h2 className={twMerge(styleClass, className)}>{processedText}</h2>

    if (variant === 'heading-s')
        return <h3 className={twMerge(styleClass, className)}>{processedText}</h3>

    return <span className={twMerge(styleClass, className)}>{processedText}</span>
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
