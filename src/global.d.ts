interface Window {
    Kakao: {
        isInitialized: () => boolean
        init: (key: string) => void
        Auth: {
            login: (options: {
                scope: string
                success: (authObj: { access_token: string }) => void
                fail: (err: any) => void
            }) => void
        }
    }
    gapi: {
        load: (api: string, callback: () => void) => void
        auth2: {
            init: (params: { client_id: string }) => void
            getAuthInstance: () => {
                signIn: () => Promise<{
                    getAuthResponse: () => { id_token: string }
                }>
            }
        }
    }
    AppleID: {
        auth: {
            init: (params: {
                clientId: string
                scope: string
                redirectURI: string
                usePopup: boolean
            }) => void
            signIn: () => Promise<{
                authorization: {
                    id_token: string
                }
            }>
        }
    }
}
