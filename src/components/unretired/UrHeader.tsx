import Logo from '/public/imgs/logo/logo_symbol3.png'
import { UrText } from '@/components/unretired/UrText.tsx'
import UrIcon from '@/components/unretired/UrIcon.tsx'
// import { useDarkModeMedia } from '@/utils/useDarkModeMedia'

type UrHeaderProps = {
    onClickAlarm: () => void
    onClickProfile?: () => void
    title?: string
}

export const UrHeader = ({
    onClickAlarm,
    onClickProfile,
    title = '강사센터'
}: UrHeaderProps) => {
    // const isDark = useDarkModeMedia()
    const isDark = false
    return (
        <div
            className={`bg-ur-white text-ur-black dark:text-ur-white sticky top-0 flex w-full flex-row justify-between p-[24px]`}
        >
            <div className={`flex flex-row gap-[12px]`}>
                <img className={'h-[30px] w-[60px]'} src={Logo} alt={'logo'} />
                <UrText
                    className="text-ur-black"
                    variant={'title-s'}
                    text={title}
                />
            </div>
            <div className={`flex flex-row gap-[16px]`}>
                <UrIcon
                    name={`alarm${isDark ? '' : '_grey-2'}_icon`}
                    onClick={onClickAlarm}
                />
                {onClickProfile && (
                    <UrIcon
                        name={`person${isDark ? '' : '_grey-2'}_icon`}
                        onClick={onClickProfile}
                    />
                )}
            </div>
        </div>
    )
}
