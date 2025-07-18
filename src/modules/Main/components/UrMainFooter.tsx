import { twMerge } from 'tailwind-merge'
import { UrText } from '@/components/unretired/UrText.tsx'
import Logo from '@/assets/images/main/logo_ver2.png'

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
                'text-ur-gray-scale-600 border-ur-gray-scale-300 flex w-full flex-col items-center border-t-[2px] bg-white py-[40px]',
                isFooterFixed ? 'fixed bottom-0' : '',
                className
            )}
        >
            <div className={`flex w-full max-w-[1440px] flex-row px-[16px]`}>
                <div
                    className={`flex w-full flex-row flex-wrap items-center justify-between gap-y-[24px] py-[24px]`}
                >
                    <img
                        className={`h-[24px] w-[144.25px]`}
                        src={Logo}
                        alt={'logo'}
                    />
                    <div
                        className={`text-ur-gray-scale-600 flex flex-row items-center gap-[24px]`}
                    >
                        <div
                            className="cursor-pointer"
                            onClick={() =>
                                window.open(
                                    'https://amused-cell-b5b.notion.site/1a3c2c93536980b7818cfcddb0b27570?source=copy_link',
                                    '_blank'
                                )
                            }
                        >
                            <UrText variant={'title-xs'} text={'이용 약관'} />
                        </div>
                        <UrText
                            variant={'title-xs'}
                            text={'제휴 및 대외 협력'}
                        />
                    </div>
                </div>
            </div>
            <div
                className={`text-ur-gray-scale-600 flex w-full max-w-[1440px] flex-col px-[16px] py-[12px]`}
            >
                <div className={`flex flex-col gap-[8px]`}>
                    <div
                        className={`flex flex-row flex-wrap gap-x-[16px] gap-y-[8px]`}
                    >
                        <UrText variant={'body-m'} text={`Un:Retired`} />
                        <UrText variant={'body-m'} text={`대표 정인후`} />
                        <UrText
                            variant={'body-m'}
                            text={`서울특별시 광진구 능동로 39길 32`}
                        />
                    </div>
                    <div
                        className={`flex flex-row flex-wrap gap-x-[16px] gap-y-[8px]`}
                    >
                        <UrText
                            variant={'body-m'}
                            text={`대표전화 : 0507-0252-3349`}
                        />
                        <UrText
                            variant={'body-m'}
                            text={`이메일 : support@unretired.co.kr`}
                        />
                    </div>
                    <div
                        className={`flex flex-row flex-wrap gap-x-[16px] gap-y-[8px]`}
                    >
                        <UrText
                            variant={'body-m'}
                            text={`사업자등록번호 : 614-21-62514`}
                        />
                        <UrText
                            variant={'body-m'}
                            text={`통신판매업신고 : 2025-서울광진-0979`}
                        />
                    </div>
                    <div
                        className={`flex flex-row flex-wrap gap-x-[16px] gap-y-[8px]`}
                    >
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
