import { twMerge } from 'tailwind-merge'
import { ReactNode } from 'react'
import { UrText } from '@/components/unretired/UrText.tsx'

type UrMessageBannerProps = {
    className?: string
    image?: ReactNode
    mainText: string
    subText: string
}

export const UrMessageBanner = ({
    className,
    image,
    mainText,
    subText
}: UrMessageBannerProps) => {
    return (
        <div
            className={twMerge(
                'bg-ur-gray-scale-200 flex flex-row items-center gap-[40px] rounded-[12px] px-[40px] py-[12px]',
                className
            )}
        >
            {image && image}
            <div className={`flex flex-col gap-[8px]`}>
                <UrText text={mainText} variant={'title-l'} />
                <UrText text={subText} variant={'body-l'} />
            </div>
        </div>
    )
}
