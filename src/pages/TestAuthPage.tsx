import { useCallback, useState } from 'react'
import { appleLogin, googleLogin, kakaoLogin } from '@/services/socialAuth.ts'
import { UrButton } from '@/components/unretired/UrButton'
import KakaoIcon from '@/assets/icons/kakao_icon.svg'
import GoogleIcon from '@/assets/icons/google_icon.svg'
import AppleIcon from '@/assets/icons/apple_icon.svg'

export const TestAuthPage = () => {
    const [idToken, setIdToken] = useState<string | undefined>(undefined)

    const handleKakaoClick = useCallback(async () => {
        const kakaoIdToken = await kakaoLogin()
        if (!kakaoIdToken) return
        setIdToken(kakaoIdToken)
    }, [])

    const handleGoogleClick = useCallback(async () => {
        const googleIdToken = await googleLogin()
        if (!googleIdToken) return
        setIdToken(googleIdToken)
    }, [])

    const handleAppleClick = useCallback(async () => {
        const appleIdToken = await appleLogin()
        if (!appleIdToken) return
        setIdToken(appleIdToken)
    }, [])

    return (
        <div
            className={`flex flex-1 flex-col items-center justify-center p-[16px]`}
        >
            <div>
                <UrButton
                    className={`text-ur-gray-scale-900 bg-[#FEE500] active:opacity-60`}
                    variant={'solid-ghost'}
                    text={'카카오 로그인'}
                    leading={<img src={KakaoIcon} alt={'kakao icon'} />}
                    onClick={handleKakaoClick}
                />
                <UrButton
                    className={`text-ur-gray-scale-900 active:bg-ur-gray-scale-300 bg-white`}
                    variant={'solid-ghost'}
                    text={'구글 로그인'}
                    leading={<img src={GoogleIcon} alt={'google icon'} />}
                    onClick={handleGoogleClick}
                />
                <UrButton
                    className={`text-ur-gray-scale-900 active:bg-ur-gray-scale-300 bg-white`}
                    variant={'solid-ghost'}
                    text={'애플 로그인'}
                    leading={<img src={AppleIcon} alt={'apple icon'} />}
                    onClick={handleAppleClick}
                />
            </div>
            <div
                className={`mt-[16px] max-w-[400px] rounded-[16px] border-1 p-[16px] break-all`}
            >
                {idToken}
            </div>
        </div>
    )
}
