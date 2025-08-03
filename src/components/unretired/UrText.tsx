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
    const processedText = text.split('\n').map((line, index, array) => (
        <React.Fragment key={index}>
            {line}
            {/* 마지막 줄이 아니면 <br /> 태그를 추가하여 줄 바꿈을 만듭니다. */}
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
