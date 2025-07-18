import { twMerge } from 'tailwind-merge'
import { ReactNode } from 'react'
import { UrText } from '@/components/unretired/UrText.tsx'
import { useWindowDimensions } from '@/hooks/useWindowDimensions.ts'
import {
    MAIN_MIN_SCREEN_WIDTH,
    MAIN_MOBILE_LAYOUT_BREAKPOINT,
    MAIN_TABLET_LAYOUT_BREAKPOINT
} from '@/modules/Main/config/main.config.ts'

type UrMessageBannerProps = {
    className?: string
    image?: ReactNode
    mainText: string
    subText: string
    formLink: string
}

export const UrMessageBanner = ({
    className,
    image,
    mainText,
    subText,
    formLink
}: UrMessageBannerProps) => {
    const windowDimensions = useWindowDimensions()
    const mainTextVariant =
        windowDimensions.width <= MAIN_MIN_SCREEN_WIDTH
            ? 'title-xxs'
            : windowDimensions.width < MAIN_MOBILE_LAYOUT_BREAKPOINT
              ? 'title-xs'
              : windowDimensions.width < MAIN_TABLET_LAYOUT_BREAKPOINT
                ? 'title-s'
                : 'title-m'

    const subTextVariant =
        windowDimensions.width < MAIN_MOBILE_LAYOUT_BREAKPOINT
            ? 'body-s'
            : windowDimensions.width < MAIN_TABLET_LAYOUT_BREAKPOINT
              ? 'body-m'
              : 'body-l'
    const cardStyle =
        windowDimensions.width <= MAIN_MOBILE_LAYOUT_BREAKPOINT
            ? `min-w-[328px] h-[120px]`
            : windowDimensions.width < MAIN_TABLET_LAYOUT_BREAKPOINT
              ? `min-w-[394px] h-[120px]`
              : `min-w-[394px] h-[160px]`
    return (
        <div
            className={twMerge(
                `bg-ur-gray-scale-200 flex cursor-pointer flex-row items-center gap-[16px] rounded-[12px] px-[16px] py-[12px]`,
                cardStyle,
                className
            )}
            onClick={() => window.open(formLink, '_blank')}
        >
            {image && image}
            <div className={`flex flex-col gap-[8px]`}>
                <UrText text={mainText} variant={mainTextVariant} />
                <UrText
                    text={subText}
                    variant={subTextVariant}
                    className={'text-ur-gray-scale-600'}
                />
            </div>
        </div>
    )
}
