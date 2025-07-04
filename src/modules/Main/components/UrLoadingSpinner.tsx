import { twMerge } from 'tailwind-merge'
import { UrText } from '@/components/unretired/UrText.tsx'

type UrLoadingSpinnerProps = {
    className?: string
}

export const UrLoadingSpinner = ({ className }: UrLoadingSpinnerProps) => {
    // TODO: Replace with actual spinner
    return (
        <div
            className={twMerge(
                'flex h-[200px] items-center justify-center',
                className
            )}
        >
            <UrText
                text={'로딩...'}
                variant={'title-m'}
                className={
                    'text-ur-gray-scale-400 animate-bounce animate-pulse'
                }
            />
        </div>
    )
}
