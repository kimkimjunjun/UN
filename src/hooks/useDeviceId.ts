import { useEffect, useState } from 'react'
import { getDeviceIdFromIP } from '../utils/deviceUtils'

// 쿠키에서 `deviceId` 가져오기
const getDeviceIdFromCookie = (): string | null => {
    const cookies = document.cookie.split('; ')
    const deviceCookie = cookies.find((row) => row.startsWith('device_id='))
    return deviceCookie ? deviceCookie.split('=')[1] : null
}

// 쿠키에 `deviceId` 저장
const saveDeviceIdToCookie = (deviceId: string) => {
    document.cookie = `device_id=${deviceId}; path=/; max-age=31536000` // 1년 유지
}

// React Custom Hook
export const useDeviceId = () => {
    const [deviceId, setDeviceId] = useState<string | null>(null)

    useEffect(() => {
        const fetchDeviceId = async () => {
            let storedId = getDeviceIdFromCookie()

            // if (!storedId) {
            storedId = await getDeviceIdFromIP() // 공인 IP + 로컬 IP 기반 deviceId 생성
            saveDeviceIdToCookie(storedId) // 쿠키에 저장
            // }

            setDeviceId(storedId)
        }

        fetchDeviceId()
    }, [])

    return deviceId
}
