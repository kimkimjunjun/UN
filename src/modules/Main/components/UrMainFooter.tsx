import { twMerge } from 'tailwind-merge'
import { UrText } from '@/components/unretired/UrText.tsx'
import Logo from '@/assets/images/main/logo_ver2.png'
import { UrButton } from '@/components/unretired/UrButton'

type UrMainFooterProps = {
    className?: string
    isFooterFixed: boolean
}

export const UrMainFooter = ({
    className,
    isFooterFixed
}: UrMainFooterProps) => {
    return (
        <div
            className={twMerge(
                'text-ur-gray-scale-600 border-ur-gray-scale-300 flex h-[260px] w-full flex-col items-center border-t-[2px] bg-white pt-[40px]',
                isFooterFixed ? 'fixed bottom-0' : '',
                className
            )}
        >
            <div
                className={`flex h-[64px] w-full max-w-[1440px] flex-row px-[16px]`}
            >
                <div
                    className={`flex w-full flex-row items-center justify-between py-[24px]`}
                >
                    <img
                        className={`h-[24px] w-[144.25px]`}
                        src={Logo}
                        alt={'logo'}
                    />
                    <div
                        className={`text-ur-gray-scale-600 flex flex-row items-center gap-[24px]`}
                    >
                        <UrText variant={'title-xs'} text={'이용 약관'} />
                        <UrText
                            variant={'title-xs'}
                            text={'제휴 및 대외 협력'}
                        />
                    </div>
                </div>
            </div>
            <div
                className={`text-ur-gray-scale-600 flex w-full max-w-[1440px] flex-col gap-[8px] px-[16px] py-[12px]`}
            >
                <div className={`flex flex-col gap-[8px]`}>
                    <div className={`flex flex-row gap-[16px]`}>
                        <UrText variant={'body-m'} text={`주식회사 000000`} />
                        <UrText variant={'body-m'} text={`대표 000`} />
                        <UrText
                            variant={'body-m'}
                            text={`주소가 들어갑니다 주소를 넣어주세요.`}
                        />
                    </div>
                    <div className={`flex flex-row gap-[16px]`}>
                        <UrText
                            variant={'body-m'}
                            text={`대표전화 : 대표전화번호가 들어갑니다`}
                        />
                        <UrText
                            variant={'body-m'}
                            text={`이메일 : 이메일 주소가 들어갑니다`}
                        />
                    </div>
                    <div className={`flex flex-row gap-[16px]`}>
                        <UrText
                            variant={'body-m'}
                            text={`사업자등록번호 : 사업자 등록번호가들어갑니다 `}
                        />
                        <UrText
                            variant={'body-m'}
                            text={`통신판매업신고 : 통신판매업신고번호가 들어갑니다`}
                        />
                    </div>
                    <div className={`flex flex-row gap-[16px]`}>
                        <UrText
                            variant={'body-m'}
                            text={`©Un:Retired All rights reserved.`}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}
