import Logo from '@/assets/images/main/main_logo_with_text.png'
import KakaoIcon from '@/assets/icons/kakao_icon.svg'
import GoogleIcon from '@/assets/icons/google_icon.svg'
import AppleIcon from '@/assets/icons/apple_icon.svg'
import { UrText } from '@/components/unretired/UrText.tsx'
import { twMerge } from 'tailwind-merge'
import { UrButton } from '@/components/unretired/UrButton.tsx'

type MainLoginPanelProps = {
    className?: string
    onKakaoClick?: () => void
    onGoogleClick?: () => void
    onAppleClick?: () => void
    onRegisterClick?: () => void
}

export const MainLoginPanel = ({
    className,
    onKakaoClick,
    onGoogleClick,
    onAppleClick,
    onRegisterClick
}: MainLoginPanelProps) => {
    return (
        <div
            className={twMerge(
                `bg-ur-gray-scale-150 flex flex-col items-center gap-[32px] rounded-[12px] px-[32px] py-[66px]`,
                className
            )}
        >
            <img src={Logo} alt={'Logo'} />
            <div
                className={`border-b-ur-gray-scale-300 flex flex-col items-center border-b-[2px]`}
            >
                <UrText
                    text={'숙련자의 노하우, 지금 당신의 것으로!'}
                    variant={'title-m'}
                />
                <UrText
                    className={`mb-[24px]`}
                    text={'지금 가입하고 새로운 배움을 시작하세요.'}
                    variant={'body-xl'}
                />
            </div>
            {/*Bottom Section*/}
            <div className={`flex w-full flex-col items-center gap-[24px]`}>
                <UrText
                    text={'SNS로 간편하게 로그인하기'}
                    variant={'title-xs'}
                    className={`text-ur-gray-scale-900`}
                />
                <div className={`flex w-full flex-col items-center gap-[16px]`}>
                    <div
                        className={twMerge(
                            `bg-ur-primary-1 text-ur-gray-scale-100 w-fit px-[24px] py-[12px]`,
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
                            className={`text-ur-gray-scale-900 bg-[#FEE500] active:opacity-60`}
                            variant={'solid-ghost'}
                            text={'카카오 로그인'}
                            leading={<img src={KakaoIcon} alt={'kakao icon'} />}
                            onClick={onKakaoClick}
                        />
                        <UrButton
                            className={`text-ur-gray-scale-900 active:bg-ur-gray-scale-300 bg-white`}
                            variant={'solid-ghost'}
                            text={'구글 로그인'}
                            leading={
                                <img src={GoogleIcon} alt={'google icon'} />
                            }
                            onClick={onGoogleClick}
                        />
                        <UrButton
                            className={`text-ur-gray-scale-900 active:bg-ur-gray-scale-300 bg-white`}
                            variant={'solid-ghost'}
                            text={'애플 로그인'}
                            leading={<img src={AppleIcon} alt={'apple icon'} />}
                            onClick={onAppleClick}
                        />
                    </div>
                </div>
            </div>
            <div className={`flex flex-col items-center gap-[8px]`}>
                <UrText
                    text={'아직 Un:Retired의 회원이 아니라면?'}
                    variant={'body-l'}
                />
                <div onClick={onRegisterClick}>
                    <UrText
                        text={'이메일로 회원가입하기'}
                        variant={'body-l'}
                        className={`underline`}
                    />
                </div>
            </div>
        </div>
    )
}
