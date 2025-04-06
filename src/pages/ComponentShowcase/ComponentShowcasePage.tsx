import { UrText } from '@/components/unretired/UrText.tsx'
import { twMerge } from 'tailwind-merge'
import { ReactNode, useState } from 'react'
import { UrButton } from '@/components/unretired/UrButton.tsx'
import {
    MdBrush,
    MdCameraswitch,
    MdClose,
    MdPlayCircle,
    MdSportsCricket
} from 'react-icons/md'
import { UrChip } from '@/components/unretired/UrChip.tsx'
import { UrCheckbox } from '@/components/unretired/UrCheckbox.tsx'

export const ComponentShowcasePage = () => {
    const [isChipSelected, setIsChipSelected] = useState(false)
    const [isChecked, setIsChecked] = useState(false)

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
            <UrSection
                className={'rounded-sm bg-gray-200 p-4'}
                title={'UrChip'}
            >
                <div className={`flex flex-col gap-8`}>
                    <div className={`flex flex-row gap-16`}>
                        <div className={`flex flex-col justify-center`}>
                            <UrText
                                className={'text-ur-primary-1'}
                                variant={'title-s'}
                                text={'Solid Primary'}
                            />
                            <div className={`flex flex-row items-center gap-4`}>
                                <UrChip
                                    variant={'solid-primary'}
                                    size={'sm'}
                                    text={'Small'}
                                />
                                <UrChip
                                    variant={'solid-primary'}
                                    size={'md'}
                                    text={'Medium'}
                                />
                                <UrChip
                                    variant={'solid-primary'}
                                    size={'lg'}
                                    text={'Large'}
                                />
                                <UrChip
                                    variant={'solid-primary'}
                                    size={'md'}
                                    text={'With Trailing'}
                                    trailing={<MdClose />}
                                />
                                <UrChip
                                    variant={'solid-primary'}
                                    disabled={true}
                                    size={'md'}
                                    text={'Disabled'}
                                    trailing={<MdClose />}
                                />
                                <UrChip
                                    variant={'solid-primary'}
                                    selected={isChipSelected}
                                    size={'md'}
                                    text={'Selectable'}
                                    onClick={() => {
                                        setIsChipSelected((prev) => !prev)
                                    }}
                                />
                            </div>
                        </div>

                        <div className={`flex flex-col justify-center`}>
                            <UrText
                                className={'text-ur-primary-1'}
                                variant={'title-s'}
                                text={'Outline Primary'}
                            />
                            <div className={`flex flex-row items-center gap-4`}>
                                <UrChip
                                    variant={'outline-primary'}
                                    size={'sm'}
                                    text={'Small'}
                                />
                                <UrChip
                                    variant={'outline-primary'}
                                    size={'md'}
                                    text={'Medium'}
                                />
                                <UrChip
                                    variant={'outline-primary'}
                                    size={'lg'}
                                    text={'Large'}
                                />
                                <UrChip
                                    variant={'outline-primary'}
                                    size={'md'}
                                    text={'With Trailing'}
                                    trailing={<MdClose />}
                                />
                                <UrChip
                                    variant={'outline-primary'}
                                    disabled={true}
                                    size={'md'}
                                    text={'Disabled'}
                                    trailing={<MdClose />}
                                />
                                <UrChip
                                    variant={'outline-primary'}
                                    selected={isChipSelected}
                                    size={'md'}
                                    text={'Selectable'}
                                    onClick={() => {
                                        setIsChipSelected((prev) => !prev)
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                    <div className={`flex flex-row gap-16`}>
                        <div className={`flex flex-col justify-center`}>
                            <UrText
                                className={'text-ur-secondary-1'}
                                variant={'title-s'}
                                text={'Solid Secondary'}
                            />
                            <div className={`flex flex-row items-center gap-4`}>
                                <UrChip
                                    variant={'solid-secondary'}
                                    size={'sm'}
                                    text={'Small'}
                                />
                                <UrChip
                                    variant={'solid-secondary'}
                                    size={'md'}
                                    text={'Medium'}
                                />
                                <UrChip
                                    variant={'solid-secondary'}
                                    size={'lg'}
                                    text={'Large'}
                                />
                                <UrChip
                                    variant={'solid-secondary'}
                                    size={'md'}
                                    text={'With Trailing'}
                                    trailing={<MdClose />}
                                />
                                <UrChip
                                    variant={'solid-secondary'}
                                    disabled={true}
                                    size={'md'}
                                    text={'Disabled'}
                                    trailing={<MdClose />}
                                />
                                <UrChip
                                    variant={'solid-secondary'}
                                    selected={isChipSelected}
                                    size={'md'}
                                    text={'Selectable'}
                                    onClick={() => {
                                        setIsChipSelected((prev) => !prev)
                                    }}
                                />
                            </div>
                        </div>

                        <div className={`flex flex-col justify-center`}>
                            <UrText
                                className={'text-ur-secondary-1'}
                                variant={'title-s'}
                                text={'Outline Secondary'}
                            />
                            <div className={`flex flex-row items-center gap-4`}>
                                <UrChip
                                    variant={'outline-secondary'}
                                    size={'sm'}
                                    text={'Small'}
                                />
                                <UrChip
                                    variant={'outline-secondary'}
                                    size={'md'}
                                    text={'Medium'}
                                />
                                <UrChip
                                    variant={'outline-secondary'}
                                    size={'lg'}
                                    text={'Large'}
                                />
                                <UrChip
                                    variant={'outline-secondary'}
                                    size={'md'}
                                    text={'With Trailing'}
                                    trailing={<MdClose />}
                                />
                                <UrChip
                                    variant={'outline-secondary'}
                                    disabled={true}
                                    size={'md'}
                                    text={'Disabled'}
                                    trailing={<MdClose />}
                                />
                                <UrChip
                                    variant={'outline-secondary'}
                                    selected={isChipSelected}
                                    size={'md'}
                                    text={'Selectable'}
                                    onClick={() => {
                                        setIsChipSelected((prev) => !prev)
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                    <div className={`flex flex-row gap-16`}>
                        <div className={`flex flex-col justify-center`}>
                            <UrText
                                className={'text-ur-neutral-1'}
                                variant={'title-s'}
                                text={'Solid Neutral'}
                            />
                            <div className={`flex flex-row items-center gap-4`}>
                                <UrChip
                                    variant={'solid-neutral'}
                                    size={'sm'}
                                    text={'Small'}
                                />
                                <UrChip
                                    variant={'solid-neutral'}
                                    size={'md'}
                                    text={'Medium'}
                                />
                                <UrChip
                                    variant={'solid-neutral'}
                                    size={'lg'}
                                    text={'Large'}
                                />
                                <UrChip
                                    variant={'solid-neutral'}
                                    size={'md'}
                                    text={'With Trailing'}
                                    trailing={<MdClose />}
                                />
                                <UrChip
                                    variant={'solid-neutral'}
                                    disabled={true}
                                    size={'md'}
                                    text={'Disabled'}
                                    trailing={<MdClose />}
                                />
                                <UrChip
                                    variant={'solid-neutral'}
                                    selected={isChipSelected}
                                    size={'md'}
                                    text={'Selectable'}
                                    onClick={() => {
                                        setIsChipSelected((prev) => !prev)
                                    }}
                                />
                            </div>
                        </div>

                        <div className={`flex flex-col justify-center`}>
                            <UrText
                                className={'text-ur-neutral-1'}
                                variant={'title-s'}
                                text={'Outline Neutral'}
                            />
                            <div className={`flex flex-row items-center gap-4`}>
                                <UrChip
                                    variant={'outline-neutral'}
                                    size={'sm'}
                                    text={'Small'}
                                />
                                <UrChip
                                    variant={'outline-neutral'}
                                    size={'md'}
                                    text={'Medium'}
                                />
                                <UrChip
                                    variant={'outline-neutral'}
                                    size={'lg'}
                                    text={'Large'}
                                />
                                <UrChip
                                    variant={'outline-neutral'}
                                    size={'md'}
                                    text={'With Trailing'}
                                    trailing={<MdClose />}
                                />
                                <UrChip
                                    variant={'outline-neutral'}
                                    disabled={true}
                                    size={'md'}
                                    text={'Disabled'}
                                    trailing={<MdClose />}
                                />
                                <UrChip
                                    variant={'outline-neutral'}
                                    selected={isChipSelected}
                                    size={'md'}
                                    text={'Selectable'}
                                    onClick={() => {
                                        setIsChipSelected((prev) => !prev)
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </UrSection>
            <UrSection
                className={'text-ur-white rounded-sm bg-black p-4'}
                dividerStyle={'bg-ur-white my-4'}
                title={'UrCheckbox'}
            >
                <div className={`flex flex-row gap-8`}>
                    <UrCheckbox
                        label={'Disabled'}
                        disabled={true}
                        checked={isChecked}
                        onCheckedChange={(checked) => setIsChecked(checked)}
                    />
                    <UrCheckbox
                        label={'Primary'}
                        variant={'primary'}
                        checked={isChecked}
                        onCheckedChange={(checked) => setIsChecked(checked)}
                    />
                    <UrCheckbox
                        label={'Secondary'}
                        variant={'secondary'}
                        checked={isChecked}
                        onCheckedChange={(checked) => setIsChecked(checked)}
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
