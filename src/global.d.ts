interface PromptMomentNotification {
    isNotDisplayed(): boolean
    getNotDisplayedReason(): string
    isSkippedMoment(): boolean
    getSkippedReason(): string
    isDismissedMoment(): boolean
    getDismissedReason(): string
}

interface Window {
    Kakao: {
        isInitialized: () => boolean
        init: (key: string) => void
        Auth: {
            login: (options: {
                scope: string
                success: (authObj: { id_token: string }) => void
                fail: (err: unknown) => void
            }) => void
        }
        Link: {
            sendDefault: (options: {
                objectType: string
                content: {
                    title: string
                    description: string
                    imageUrl: string
                    link: { mobileWebUrl: string; webUrl: string }
                }
                buttons: {
                    title: string
                    link: { mobileWebUrl: string; webUrl: string }
                }[]
            }) => void
        }
    }
    google: {
        accounts: {
            id: {
                initialize: (options: {
                    client_id: string
                    callback: (response: { credential: string }) => void
                    ux_mode?: 'popup' | 'redirect'
                    use_fedcm_for_prompt?: boolean
                }) => void
                prompt: (
                    listener: (notification: PromptMomentNotification) => void
                ) => void
                renderButton?: (parent: HTMLElement, options: object) => void
                disableAutoSelect?: () => void
                cancel?: () => void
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
