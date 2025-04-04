import { CONFIG } from './config'

export const initializeAuth = () => {
    if (!window.Kakao.isInitialized()) {
        window.Kakao.init(CONFIG.KAKAO_JS_KEY)
    }

    if (window.gapi) {
        window.gapi.load('auth2', () => {
            window.gapi.auth2.init({
                client_id: CONFIG.GOOGLE_CLIENT_ID
            })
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

// ✅ 구글 로그인 로직
export const googleLogin = async (): Promise<string | null> => {
    const auth2 = window.gapi.auth2.getAuthInstance()
    console.log('auth2 :', auth2)
    try {
        const googleUser = await auth2.signIn()
        console.log('googleUser :', googleUser)
        return googleUser.getAuthResponse().id_token
    } catch (error) {
        console.error('Google login failed:', error)
        return null
    }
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
