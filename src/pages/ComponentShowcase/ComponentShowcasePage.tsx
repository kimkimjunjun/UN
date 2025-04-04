import { UrText } from '@/components/unretired/UrText.tsx'
import { twMerge } from 'tailwind-merge'
import { ReactNode } from 'react'
import { UrButton } from '@/components/unretired/UrButton.tsx'
import {
    MdBrush,
    MdCameraswitch,
    MdPlayCircle,
    MdSportsCricket
} from 'react-icons/md'

export const ComponentShowcasePage = () => {
    return (
        <div className={'flex flex-col gap-4 p-8'}>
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
            <UrSection
                className={'text-ur-white rounded-sm bg-black p-4'}
                dividerStyle={'bg-ur-white my-4'}
                title={'UrButton'}
            >
                <div className={'grid w-full grid-cols-4 gap-2'}>
                    <UrButton text={'Disabled'} disabled={true} />
                    <UrButton
                        variant={'solid-primary'}
                        text={'Solid Primary'}
                    />
                    <UrButton
                        variant={'solid-secondary'}
                        text={'Solid Secondary'}
                    />
                    <UrButton
                        variant={'solid-neutral'}
                        text={'Solid Neutral'}
                    />

                    <UrButton
                        variant={'outline-primary'}
                        text={'Outline Primary'}
                    />
                    <UrButton
                        variant={'outline-secondary'}
                        text={'Outline Secondary'}
                    />
                    <UrButton
                        variant={'outline-neutral'}
                        text={'Outline Neutral'}
                    />

                    <UrButton
                        variant={'solid-outline-primary'}
                        text={'Solid Outline Primary'}
                    />
                    <UrButton
                        variant={'solid-outline-secondary'}
                        text={'Solid Outline Secondary'}
                    />
                    <UrButton
                        variant={'solid-outline-neutral'}
                        text={'Solid Outline Neutral'}
                    />
                </div>
                <Divider className={'bg-ur-white my-4'} />
                <div className={'flex flex-row gap-8'}>
                    <UrButton
                        className={'w-fit'}
                        variant={'solid-primary'}
                        text={'Leading Icon'}
                        leading={<MdPlayCircle />}
                    />
                    <UrButton
                        className={'w-fit'}
                        variant={'solid-secondary'}
                        text={'Trailing Icon'}
                        trailing={<MdSportsCricket />}
                    />
                    <UrButton
                        className={'w-fit'}
                        variant={'solid-neutral'}
                        text={'Both'}
                        leading={<MdCameraswitch />}
                        trailing={<MdBrush />}
                    />
                </div>
            </UrSection>
        </div>
    )
}

type UrSectionProps = {
    className?: string
    dividerStyle?: string
    title: string
    children: ReactNode
}

export const UrSection = ({
    className,
    dividerStyle,
    title,
    children
}: UrSectionProps) => {
    return (
        <div className={twMerge('flex flex-col gap-2', className)}>
            <UrText variant={'heading-l'} text={title} />
            <Divider className={dividerStyle} />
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
