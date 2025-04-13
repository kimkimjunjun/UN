import Logo from '/public/imgs/logo/logo_symbol3.png'
import { UrText } from '@/components/unretired/UrText.tsx'
import UrIcon from '@/components/unretired/UrIcon.tsx'

export const UrHeader = () => {
    return (
        <div
            className={`flex w-full flex-row justify-between p-[24px] text-white`}
        >
            <div className={`flex flex-row gap-[12px]`}>
                <img className={'h-[30px]'} src={Logo} alt={'logo'} />
                <UrText variant={'title-s'} text={'강사센터'} />
            </div>
            <div className={`flex flex-row gap-[16px]`}>
                <UrIcon name={'MdMenu'} />
                <UrIcon name={'MdAccountBox'} />
            </div>
        </div>
    )
}
