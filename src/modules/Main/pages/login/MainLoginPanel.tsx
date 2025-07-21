import Logo from '@/assets/images/main/logo_ver2.svg'
import { UrText } from '@/components/unretired/UrText.tsx'
import { twMerge } from 'tailwind-merge'
import { UrButton } from '@/components/unretired/UrButton.tsx'
import UrIcon from '@/components/unretired/UrIcon'
import { useBreakpoint } from '@/hooks/useBreakpoint'

type MainLoginPanelProps = {
    className?: string
    onKakaoClick?: () => void
    onGoogleClick?: () => void
    onAppleClick?: () => void
    onRegisterClick?: () => void
    onEmailClick: () => void
}

export const MainLoginPanel = ({
    className,
    onKakaoClick,
    onGoogleClick,
    onAppleClick,
    onRegisterClick,
    onEmailClick
}: MainLoginPanelProps) => {
    const breakpoint = useBreakpoint()
    return (
        <div
            className={twMerge(
                `bg-ur-gray-scale-150 mx-[16px] my-[36px] flex h-fit w-full max-w-[460px] flex-col items-center gap-[24px] rounded-[12px] px-[32px] py-[66px]`,
                className
            )}
        >
            <div className="flex flex-col gap-[32px]">
                <img src={Logo} alt={'Logo'} className="mx-auto h-[80px]" />
                <div className={`flex flex-col items-center gap-[4px]`}>
                    <UrText
                        text={'세상의 모든 노하우가 모이는 곳!'}
                        variant={
                            breakpoint === 'mobile' ? 'title-s' : 'title-m'
                        }
                        className={`text-ur-gray-scale-900 flex h-[36px] w-full max-w-[396px] items-center justify-center`}
                    />
                    <UrText
                        text={'지금 가입하고 새로운 배움을 시작하세요.'}
                        variant={breakpoint === 'mobile' ? 'body-l' : 'body-xl'}
                        className={`text-ur-gray-scale-900 flex h-[30px] w-full max-w-[396px] items-center justify-center`}
                    />
                </div>
            </div>
            <div className="bg-ur-gray-scale-300 h-[1.5px] w-[396px]" />
            <UrText
                text={'SNS로 간편하게 로그인하기'}
                variant={'title-xs'}
                className={`text-ur-gray-scale-900 flex h-[24px] w-[396px] items-center justify-center`}
            />

            {/*Bottom Section*/}
            <div className={`flex w-full flex-col items-center gap-[24px]`}>
                <div className={`flex w-full flex-col items-center gap-[16px]`}>
                    <div
                        className={twMerge(
                            `bg-ur-primary-1 text-ur-gray-scale-100 flex h-[45px] w-fit items-center justify-center px-[24px]`,
                            `rounded-tl-full rounded-tr-full rounded-bl-full`
                        )}
                    >
                        <UrText
                            text={'10초만에 간편하게 로그인하기'}
                            variant={'body-m'}
                        />
                    </div>
                    {/*Login Buttons*/}
                    <div className={`flex w-full flex-col gap-[12px]`}>
                        <UrButton
                            className={`text-ur-black-85 relative h-[55px] bg-[#FEE500] active:opacity-60`}
                            variant={'solid-ghost'}
                            text={'카카오 로그인'}
                            textVariant="title-xs"
                            leading={
                                <UrIcon
                                    name="kakao_icon"
                                    size={20}
                                    className="absolute left-[36px]"
                                />
                            }
                            onClick={onKakaoClick}
                        />
                        <UrButton
                            className={`text-ur-gray-scale-900 active:bg-ur-gray-scale-300 relative h-[55px] bg-white`}
                            variant={'solid-ghost'}
                            text={'구글 로그인'}
                            textVariant="title-xs"
                            leading={
                                <UrIcon
                                    name="google_icon"
                                    size={20}
                                    className="absolute left-[36px]"
                                />
                            }
                            onClick={onGoogleClick}
                        />
                        <UrButton
                            className={`text-ur-gray-scale-900 active:bg-ur-gray-scale-300 relative h-[55px] bg-white`}
                            variant={'solid-ghost'}
                            text={'애플 로그인'}
                            textVariant="title-xs"
                            leading={
                                <UrIcon
                                    name="apple_icon"
                                    size={20}
                                    className="absolute left-[36px]"
                                />
                            }
                            onClick={onAppleClick}
                        />
                        {/* 토스 심사 */}
                        {/* <UrButton
                            className={`text-ur-gray-scale-900 active:bg-ur-gray-scale-300 bg-ur-gray-scale-400 relative h-[55px]`}
                            variant={'solid-neutral'}
                            text={'이메일로 로그인'}
                            textVariant="title-xs"
                            onClick={onEmailClick}
                        /> */}
                    </div>
                </div>
            </div>
            {/* 토스 심사 */}
            {/* <div className={`flex flex-col items-center gap-[8px]`}>
                <UrText
                    text={'아직 Un:Retired의 회원이 아니라면?'}
                    variant={'body-l'}
                    className="text-ur-gray-scale-900"
                />
                <div onClick={onRegisterClick}>
                    <UrText
                        text={'이메일로 회원가입하기'}
                        variant={'body-l'}
                        className={`text-ur-gray-scale-900 cursor-pointer underline`}
                    />
                </div>
            </div> */}
        </div>
    )
}
