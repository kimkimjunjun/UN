import Logo from '@/assets/images/main/main_logo_with_text_horiz.png'
import { UrText } from '@/components/unretired/UrText.tsx'
import { MdAccountCircle, MdNotifications } from 'react-icons/md'
import { twMerge } from 'tailwind-merge'

type UrMainHeaderProps = {
    className?: string
    onAlarmClick?: () => void
    onProfileClick?: () => void
}

export const UrMainHeader = ({
    className,
    onAlarmClick,
    onProfileClick
}: UrMainHeaderProps) => {
    return (
        <div className={twMerge(`w-full px-[10px] py-[25px]`, className)}>
            <div
                className={`m-auto flex max-w-[1920px] flex-row justify-between`}
            >
                <div className={`flex flex-row items-center gap-[20px]`}>
                    <img src={Logo} alt={'logo'} className={`h-[24px]`} />
                    <UrText text={'보관함'} variant={'title-s'} />
                    <UrText text={'캘린더'} variant={'title-s'} />
                    <UrText text={'커뮤니티'} variant={'title-s'} />
                    <UrText text={'카테고리'} variant={'title-s'} />
                </div>
                <div className={`flex flex-row items-center gap-[18px]`}>
                    <MdNotifications
                        className={'text-ur-gray-scale-600 size-[24px]'}
                        onClick={onAlarmClick}
                    />
                    <MdAccountCircle
                        className={'text-ur-gray-scale-600 size-[24px]'}
                        onClick={onProfileClick}
                    />
                </div>
            </div>
        </div>
    )
}
