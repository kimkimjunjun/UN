import { useEffect } from 'react'
import LogoCenterBlack from '@/assets/images/logo_center_black.svg'
import LogoCenterWhite from '@/assets/images/logo_center_white.svg'
import { UrButton } from '@/components/unretired/UrButton'
import UrIcon from '@/components/unretired/UrIcon'
import { UrText } from '@/components/unretired/UrText'
import { useAuth } from '@/hooks/useAuth'
import { useDeviceId } from '@/hooks/useDeviceId'
import {
    appleLogin,
    googleLogin,
    initializeAuth,
    kakaoLogin
} from '@/services/socialAuth'
import { useDarkModeMedia } from '@/utils/useDarkModeMedia'
import { Link } from 'react-router-dom'

const LecturerCenterLoginPage = () => {
    const { handleLogin } = useAuth()
    const isDark = useDarkModeMedia()
    const deviceId = useDeviceId()
    console.log('deviceId :', deviceId)

    useEffect(() => {
        initializeAuth()
    }, [])

    return (
        <div className={`flex h-full w-full flex-col gap-[40px]`}>
            <div
                className={`flex flex-col items-center justify-center gap-[30px]`}
            >
                <img
                    src={isDark ? LogoCenterWhite : LogoCenterBlack}
                    alt="logo"
                    className={`h-[111px] w-[200px]`}
                />
                <div className={`flex flex-col items-center justify-center`}>
                    <UrText
                        variant="heading-s"
                        text="강사센터에 오신 것을 환영합니다."
                    />
                    <UrText
                        variant="heading-s"
                        text="로그인 후 이용해주세요."
                    />
                </div>
            </div>
            <div
                className={`flex flex-col items-center justify-center gap-[16px]`}
            >
                <UrText variant="title-s" text="SNS로 간편하게 로그인하기" />
                <div
                    className={`bg-ur-blue-1 dark:bg-ur-grey-3 dark:text-ur-white flex flex-col gap-[16px] rounded-[100px] rounded-br-[0px] px-[16px] py-[12px] text-white`}
                >
                    <UrText
                        variant="body-m"
                        text="10초만에 간편하게 로그인하기"
                    />
                </div>
                <div className={`flex w-[388px] flex-col gap-[12px]`}>
                    <UrButton
                        variant="solid-primary"
                        text="네이버 로그인"
                        leading={
                            <UrIcon
                                name="naver_icon"
                                size={16}
                                className={`absolute left-[36px] my-auto`}
                            />
                        }
                        className={`relative h-[55px] rounded-[10px] bg-[#03C75A] text-white hover:bg-[#03C75A]/90`}
                        onClick={() => {}}
                    />
                    <UrButton
                        variant="solid-primary"
                        text="카카오 로그인"
                        leading={
                            <UrIcon
                                name="kakao_icon"
                                size={16}
                                className={`absolute left-[36px] my-auto`}
                            />
                        }
                        className={`text-ur-black-85 relative h-[55px] rounded-[10px] bg-[#FEE500] hover:bg-[#FEE500]/90`}
                        onClick={async () => {
                            await kakaoLogin().then((idToken) => {
                                if (idToken && deviceId) {
                                    handleLogin('KAKAO', idToken, deviceId)
                                }
                            })
                        }}
                    />
                    <UrButton
                        variant="solid-primary"
                        text="구글 로그인"
                        leading={
                            <UrIcon
                                name="google_icon"
                                size={16}
                                className={`absolute left-[36px] my-auto`}
                            />
                        }
                        className={`text-ur-black-85 border-ur-stroke-grey relative h-[55px] rounded-[10px] border bg-[#FFFFFF] hover:bg-[#FFFFFF]/90`}
                        onClick={async () => {
                            // await googleLogin().then((idToken) => {
                            //     if (idToken && deviceId) {
                            //         handleLogin('GOOGLE', idToken, deviceId)
                            //     }
                            // })
                        }}
                    />
                    <UrButton
                        variant="solid-primary"
                        text="애플 로그인"
                        leading={
                            <UrIcon
                                name="apple_icon"
                                size={16}
                                className={`absolute left-[36px] my-auto`}
                            />
                        }
                        className={`text-ur-black-85 border-ur-stroke-grey relative h-[55px] rounded-[10px] border bg-[#FFFFFF] hover:bg-[#FFFFFF]/90`}
                        onClick={async () => {
                            await appleLogin().then((idToken) => {
                                if (idToken && deviceId) {
                                    handleLogin('APPLE', idToken, deviceId)
                                }
                            })
                        }}
                    />
                </div>
                <div
                    className={`flex flex-col items-center justify-center gap-[8px]`}
                >
                    <UrText
                        variant="body-l"
                        text="아직 Un:Retired의 회원이 아니라면?"
                    />
                    <Link to={`/lecturer-center/signup`}>
                        <UrText
                            variant="body-l"
                            text="이메일로 회원가입하기"
                            className={`underline`}
                        />
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default LecturerCenterLoginPage
