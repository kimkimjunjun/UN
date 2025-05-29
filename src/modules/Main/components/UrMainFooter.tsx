import { twMerge } from 'tailwind-merge'
import { UrText } from '@/components/unretired/UrText.tsx'
import Logo from '@/assets/images/main/logo_ver2.png'

type UrMainFooterProps = {
    className?: string
}

export const UrMainFooter = ({ className }: UrMainFooterProps) => {
    return (
        <div
            className={twMerge(
                'text-ur-gray-scale-600 border-ur-gray-scale-300 m-auto flex min-h-[260px] w-full max-w-[1920px] flex-col justify-center border-t-[2px] bg-white px-[24px]',
                className
            )}
        >
            <div
                className={`flex h-[64px] w-full flex-row items-center justify-between`}
            >
                <img className={`h-[23px] w-[146px]`} src={Logo} alt={'logo'} />
                <div
                    className={`text-ur-gray-scale-600 flex flex-row gap-[24px]`}
                >
                    <UrText variant={'title-xs'} text={'이용 약관'} />
                    <UrText variant={'title-xs'} text={'제휴 및 대외 협력'} />
                </div>
            </div>
            <div className={`text-ur-gray-scale-600 flex flex-col gap-[8px]`}>
                <div className={`flex flex-row gap-[24px]`}>
                    <UrText variant={'body-m'} text={`주식회사: 00000000`} />
                    <UrText variant={'body-m'} text={`대표: ABCD`} />
                    <UrText variant={'body-m'} text={`주소`} />
                </div>
                <div className={`flex flex-row gap-[24px]`}>
                    <UrText variant={'body-m'} text={`대표전화: 00000000`} />
                    <UrText variant={'body-m'} text={`이메일: ABCD`} />
                </div>
                <div className={`flex flex-row gap-[24px]`}>
                    <UrText
                        variant={'body-m'}
                        text={`사업자등록번호: 00000000`}
                    />
                    <UrText variant={'body-m'} text={`통신판매업신고: ABCD`} />
                </div>
                <div className={`flex flex-row gap-[24px]`}>
                    <UrText
                        variant={'body-m'}
                        text={`©Un:Retired All rights reserved.`}
                    />
                </div>
            </div>
        </div>
    )
}
