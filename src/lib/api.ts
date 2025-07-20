// src/lib/api.ts
import axios, {
    AxiosError,
    AxiosInstance,
    AxiosRequestConfig,
    AxiosResponse
} from 'axios'
import { refreshToken } from '@/services/authService'
import { useAuthStore } from '@/store/authStore'

// “_retry” 플래그를 허용하도록 RequestConfig 확장
interface CustomRequestConfig extends AxiosRequestConfig {
    _retry?: boolean
}

// 인터셉터용 대기 큐 타입
interface FailedRequest {
    resolve: (token: string) => void
    reject: (reason?: unknown) => void
}

let isRefreshing = false
let failedQueue: FailedRequest[] = []

const processQueue = (error: unknown, token: string | null = null) => {
    failedQueue.forEach(({ resolve, reject }) => {
        if (error) reject(error)
        else resolve(token!)
    })
    failedQueue = []
}

export const api: AxiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL
})

// 1) 요청 인터셉터: accessToken 자동 붙이기
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('accessToken')
    if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

// 2) 응답 인터셉터: 401 → refresh → 재시도
api.interceptors.response.use(
    (response: AxiosResponse) => response,
    async (err: unknown) => {
        // err를 AxiosError로 좁히기
        const error = err as AxiosError
        const originalRequest = error.config as CustomRequestConfig

        if (error.response?.status === 401 && !originalRequest._retry) {
            // 이미 재발급 중이면 큐에 쌓기
            if (isRefreshing) {
                return new Promise<string>((resolve, reject) => {
                    failedQueue.push({ resolve, reject })
                }).then((token) => {
                    originalRequest.headers = {
                        ...originalRequest.headers,
                        Authorization: `Bearer ${token}`
                    }
                    return api(originalRequest)
                })
            }

            originalRequest._retry = true
            isRefreshing = true

            try {
                const { accessToken } = await refreshToken()
                processQueue(null, accessToken)

                // 원래 요청 다시 보내기
                originalRequest.headers = {
                    ...originalRequest.headers,
                    Authorization: `Bearer ${accessToken}`
                }
                return api(originalRequest)
            } catch (refreshError: unknown) {
                processQueue(refreshError, null)
                // 필요 시 로그아웃 처리
                return Promise.reject(refreshError)
            } finally {
                isRefreshing = false
            }
        }

        const logoutCodes = [10001, 10002, 10003, 10004, 10005, 10006]

        // TODO: 만료 토큰 임시 로그아웃 수정 필요..
        const responseData = error.response?.data as { code?: number }
        if (
            error.response?.status === 400 &&
            responseData?.code &&
            logoutCodes.includes(responseData.code)
        ) {
            useAuthStore.getState().logout()
        }
        // 401이 아니거나 이미 재시도 했으면 그냥 에러 넘김
        return Promise.reject(error)
    }
)

export default api
