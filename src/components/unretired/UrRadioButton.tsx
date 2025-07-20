import { twMerge } from 'tailwind-merge'
import { UrText } from '@/components/unretired/UrText.tsx'

type UrRadioButtonProps = {
    className?: string
    isSelected?: boolean
    text: string
    onClick?: () => void
}

export const UrRadioButton = ({
    className,
    isSelected,
    text,
    onClick
}: UrRadioButtonProps) => {
    return (
        <div
            className={twMerge(
                'flex cursor-pointer flex-row gap-[8px]',
                className
            )}
            onClick={onClick}
        >
            <div className={`flex flex-col items-center justify-center`}>
                <div
                    className={twMerge(
                        `h-[20px] w-[20px] rounded-full border-[2px] p-[2px]`,
                        isSelected
                            ? 'border-ur-primary'
                            : 'border-ur-gray-scale-900'
                    )}
                >
                    {isSelected && (
                        <div
                            className={`bg-ur-primary h-full w-full rounded-full`}
                        />
                    )}
                </div>
            </div>
            <UrText text={text} variant={'body-l'} />
        </div>
    )
}
