import { CONFIG } from './config'

let googleLoginCallback: ((idToken: string) => void) | null = null

export const initializeAuth = () => {
    if (!window.Kakao.isInitialized()) {
        window.Kakao.init(CONFIG.KAKAO_JS_KEY)
    }

    if (window.google?.accounts?.id) {
        window.google.accounts.id.initialize({
            client_id: CONFIG.GOOGLE_CLIENT_ID,
            ux_mode: 'popup', // ← FedCM 대신 popup 방식
            use_fedcm_for_prompt: false,
            callback: (response: { credential: string }) => {
                if (googleLoginCallback) {
                    googleLoginCallback(response.credential)
                    googleLoginCallback = null
                }
            }
        })
    }
    if (window.AppleID) {
        window.AppleID.auth.init({
            clientId: CONFIG.APPLE_CLIENT_ID,
            scope: 'name email',
            redirectURI: CONFIG.APPLE_REDIRECT_URI,
            usePopup: true
        })
    }
}

// ✅ 카카오 로그인 로직
export const kakaoLogin = async (): Promise<string | null> => {
    return new Promise((resolve, reject) => {
        window.Kakao.Auth.login({
            scope: 'openid,account_email',
            success: (authObj) => resolve(authObj.id_token),
            fail: (err) => reject(err)
        })
    })
}

// ✅ 구글 로그인 로직 (Google Identity Services)
export const googleLogin = async (): Promise<string | null> => {
    // 1) SDK 로딩 확인
    if (!window.google?.accounts?.id) {
        console.error(
            'Google Identity Services SDK가 아직 로드되지 않았습니다.'
        )
        return null
    }

    return new Promise<string | null>((resolve, reject) => {
        // 2) credential 콜백 준비
        googleLoginCallback = (idToken: string) => {
            console.log('idToken :', idToken)
            googleLoginCallback = null // 한 번만 사용
            resolve(idToken)
        }

        // 3) auto-select 끄고 (선택사항)
        window.google.accounts.id.disableAutoSelect?.()

        // 4) prompt 호출, 동시에 notification 콜백으로 실패/취소 처리
        window.google.accounts.id.prompt(
            (notification?: PromptMomentNotification) => {
                if (!notification) {
                    // 간혹 notification 없이 바로 팝업이 뜨기도 합니다.
                    return
                }

                if (notification.isNotDisplayed()) {
                    return reject(
                        new Error(
                            `Prompt 미표시: ${notification.getNotDisplayedReason()}`
                        )
                    )
                }

                if (notification.isSkippedMoment()) {
                    return reject(
                        new Error(
                            `Prompt 스킵: ${notification.getSkippedReason()}`
                        )
                    )
                }

                if (notification.isDismissedMoment()) {
                    return reject(
                        new Error(
                            `Prompt 닫힘: ${notification.getDismissedReason()}`
                        )
                    )
                }
            }
        )
    })
}

// ✅ 애플 로그인 로직
export const appleLogin = async (): Promise<string | null> => {
    try {
        const response = await window.AppleID.auth.signIn()
        return response.authorization.id_token
    } catch (error) {
        console.error('Apple login failed:', error)
        return null
    }
}
