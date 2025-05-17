import { twMerge } from 'tailwind-merge'
import { UrText } from '@/components/unretired/UrText.tsx'
import LogoWhite from '@assets/images/logo_side_white.svg'
import LogoBlack from '@assets/images/logo_side_black.svg'
import { useDarkModeMedia } from '@/utils/useDarkModeMedia.ts'

type UrMainFooterProps = {
    className?: string
}

export const UrMainFooter = ({ className }: UrMainFooterProps) => {
    const isDark = useDarkModeMedia()
    return (
        <div
            className={twMerge(
                'bg-ur-white dark:bg-ur-grey-3 text-ur-grey-2 flex min-h-[260px] flex-col justify-center px-[24px]',
                className
            )}
        >
            <div
                className={`flex h-[64px] w-full flex-row items-center justify-between`}
            >
                <img
                    className={`h-[23px] w-[146px]`}
                    src={isDark ? LogoWhite : LogoBlack}
                    alt={'logo'}
                />
                <div className={`text-ur-grey-2 flex flex-row gap-[24px]`}>
                    <UrText variant={'title-xs'} text={'이용 약관'} />
                    <UrText variant={'title-xs'} text={'제휴 및 대외 협력'} />
                </div>
            </div>
            <div className={`text-ur-grey-1 flex flex-col gap-[8px]`}>
                <div className={`flex flex-row gap-[24px]`}>
                    <UrText variant={'body-s'} text={`주식회사: 00000000`} />
                    <UrText variant={'body-s'} text={`대표: ABCD`} />
                    <UrText variant={'body-s'} text={`주소`} />
                </div>
                <div className={`flex flex-row gap-[24px]`}>
                    <UrText variant={'body-s'} text={`대표전화: 00000000`} />
                    <UrText variant={'body-s'} text={`이메일: ABCD`} />
                </div>
                <div className={`flex flex-row gap-[24px]`}>
                    <UrText
                        variant={'body-s'}
                        text={`사업자등록번호: 00000000`}
                    />
                    <UrText variant={'body-s'} text={`통신판매업신고: ABCD`} />
                </div>
                <div className={`flex flex-row gap-[24px]`}>
                    <UrText
                        variant={'body-s'}
                        text={`©Un:Retired All rights reserved.`}
                    />
                </div>
            </div>
        </div>
    )
}
