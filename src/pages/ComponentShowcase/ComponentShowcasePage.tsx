import { UrText } from '@/components/unretired/UrText.tsx'
import { twMerge } from 'tailwind-merge'
import { ReactNode } from 'react'

export const ComponentShowcasePage = () => {
    return (
        <div className={'flex flex-col p-8'}>
            <UrSection
                className={'rounded-sm bg-gray-200 p-4'}
                title={'UrText'}
            >
                <UrText variant={'body-s'} text={'Body S'} />
                <UrText variant={'body-m'} text={'Body M'} />
                <UrText variant={'body-l'} text={'Body L'} />
                <UrText variant={'body-xl'} text={'Body XL'} />
                <UrText variant={'title-xs'} text={'Title XS'} />
                <UrText variant={'title-s'} text={'Title S'} />
                <UrText variant={'title-m'} text={'Title M'} />
                <UrText variant={'title-l'} text={'Title L'} />
                <UrText variant={'heading-s'} text={'Heading S'} />
                <UrText variant={'heading-m'} text={'Heading M'} />
                <UrText variant={'heading-l'} text={'Heading L'} />
            </UrSection>
        </div>
    )
}

type UrSectionProps = {
    className?: string
    title: string
    children: ReactNode
}

export const UrSection = ({ className, title, children }: UrSectionProps) => {
    return (
        <div className={twMerge('flex flex-col gap-2', className)}>
            <UrText variant={'heading-l'} text={title} />
            <Divider />
            {children}
        </div>
    )
}

type DividerProps = {
    className?: string
}

export const Divider = ({ className }: DividerProps) => {
    return <div className={twMerge('h-1 w-full bg-black', className)} />
}
