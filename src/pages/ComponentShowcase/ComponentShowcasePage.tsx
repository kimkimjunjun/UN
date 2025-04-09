import { useState } from 'react'
import { twMerge } from 'tailwind-merge'
import { ReactNode } from 'react'
import { UrText } from '@/components/unretired/UrText.tsx'
import { UrButton } from '@/components/unretired/UrButton.tsx'
import { UrTextField } from '@/components/unretired/UrTextField'
import { UrTextArea } from '@/components/unretired/UrTextArea.tsx'
import { UrCard } from '@/components/unretired/UrCard.tsx'
import {
    MdBrush,
    MdCameraswitch,
    MdPlayCircle,
    MdSportsCricket
} from 'react-icons/md'
import UrIcon from '@/components/unretired/UrIcon'

export const ComponentShowcasePage = () => {
    const [text, setText] = useState('')
    const [nickname, setNickname] = useState('')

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
                className={'text-ur-white rounded-sm bg-black p-4'}
                dividerStyle={'bg-ur-white my-4'}
                title={'UrTextField'}
            >
                <UrTextField
                    placeholder={
                        '공지 제목을 작성해 주세요. 최대 100자 까지 작성 가능합니다.'
                    }
                    value={text}
                    type="text"
                    onChange={(value) => setText(value)}
                    maxLength={100}
                />
                <UrTextField
                    placeholder={'강연 제목을 입력해 주세요. (최대 50자)'}
                    value={text}
                    type="text"
                    onChange={(value) => setText(value)}
                    maxLength={50}
                />
                <UrTextField
                    placeholder={'검색어를 입력해주세요.'}
                    placeholderStyle="text-ur-grey-2"
                    value={text}
                    type="text"
                    onChange={(value) => setText(value)}
                    trailing={<UrIcon name={'search_icon'} />}
                    className="bg-ur-grey-3"
                />
                {/* 프로필 설정 */}
                <div className="flex flex-col">
                    <UrTextField
                        label={'이름'}
                        placeholder={'이름을 입력해주세요.'}
                        value={text}
                        type="text"
                        onChange={(value) => setText(value)}
                        className="mb-10 w-[343px]"
                    />
                    <UrTextField
                        label={'이메일'}
                        placeholder={'이메일을 입력해주세요.'}
                        value={text}
                        type="email"
                        onChange={(value) => setText(value)}
                        className="w-[343px]"
                    />
                </div>
                <div className="flex flex-col">
                    <UrText
                        text={'강사 닉네임'}
                        variant={'title-m'}
                        className={'text-ur-white mb-1'}
                    />
                    <UrText
                        text={'ex. 홍길동님'}
                        variant={'body-l'}
                        className={'text-ur-grey-1 mb-8'}
                    />
                    <UrTextField
                        placeholder={'닉네임을 입력해주세요.'}
                        value={nickname}
                        type="text"
                        onChange={(value) => setNickname(value)}
                        className="w-[343px]"
                    />
                </div>
            </UrSection>
            <UrSection
                className={'text-ur-white rounded-sm bg-black p-4'}
                dividerStyle={'bg-ur-white my-4'}
                title={'UrTextArea'}
            >
                <UrTextArea
                    placeholder={'한 줄 메모를 입력해주세요'}
                    value={text}
                    onChange={setText}
                    autoGrow
                    rows={2}
                    maxRows={5}
                    maxLength={100}
                />
                <UrTextArea
                    label={'자기소개'}
                    placeholder={'자기소개를 입력해주세요.'}
                    value={text}
                    onChange={setText}
                    error={text.length < 10 ? '10자 이상 입력해주세요.' : ''}
                    autoGrow
                    rows={4}
                    maxRows={8}
                    maxLength={300}
                    className="mt-6"
                />
                <UrTextArea
                    placeholder={'코멘트를 입력해주세요.'}
                    value={text}
                    onChange={setText}
                    leading={<MdBrush />}
                    trailing={<MdCameraswitch />}
                    autoGrow
                    rows={3}
                    maxRows={6}
                    lineHeight={28}
                    className="bg-ur-grey-3 mt-6"
                />
            </UrSection>
            <UrSection
                className={'text-ur-white rounded-sm bg-black p-4'}
                dividerStyle={'bg-ur-white my-4'}
                title={'UrCard'}
            >
                <UrCard title="공지사항" className="w-[368px]">
                    <UrTextArea
                        placeholder={'공지사항 내용을 입력해주세요.'}
                        value={text}
                        onChange={setText}
                        autoGrow
                        rows={2}
                        maxRows={5}
                    />
                </UrCard>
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
