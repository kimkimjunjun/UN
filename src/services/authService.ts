// src/services/authService.ts

export const loginRequest = async (
    loginType: string,
    idToken: string,
    deviceId: string
) => {
    try {
        const res = await fetch('/api/auth/signin/open-id', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                loginType,
                idToken,
                device: { deviceId: deviceId, os: 'ANDROID', type: 'PC' }
            })
        })

        if (!res.ok) throw new Error(`Login failed: ${res.statusText}`)

        const data = await res.json()
        return data // accessToken, refreshToken 반환
    } catch (error) {
        console.error('Login API error:', error)
        return null
    }
}

export const signupRequest = async (
    loginType: string,
    idToken: string,
    deviceId: string
) => {
    try {
        const res = await fetch('/api/auth/signup/open-id', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                loginType,
                idToken,
                device: { deviceId: deviceId, os: 'ANDROID', type: 'PC' },
                termInfo: {
                    serviceConsent: true,
                    privatePolicyConsent: true,
                    ageOver14: true,
                    serviceNotification: true
                }
            })
        })

        if (!res.ok) throw new Error(`Login failed: ${res.statusText}`)

        const data = await res.json()
        return data // accessToken, refreshToken 반환
    } catch (error) {
        console.error('Login API error:', error)
        return null
    }
}
