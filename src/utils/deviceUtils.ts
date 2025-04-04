// 외부 API를 통해 클라이언트의 공인 IP 주소 가져오기
export const getPublicIpAddress = async (): Promise<string> => {
    try {
        const response = await fetch('https://api64.ipify.org?format=json')
        const data = await response.json()
        return data.ip || 'unknown_public_ip'
    } catch (error) {
        console.error('Error fetching public IP address:', error)
        return 'unknown_public_ip'
    }
}

// SHA-256 해시 생성
export const hashString = async (input: string): Promise<string> => {
    const encoder = new TextEncoder()
    const data = encoder.encode(input)
    const hashBuffer = await crypto.subtle.digest('SHA-256', data)
    return Array.from(new Uint8Array(hashBuffer))
        .map((byte) => byte.toString(16).padStart(2, '0'))
        .join('')
}

// 공인 IP + 로컬 IP 기반 deviceId 생성
export const getDeviceIdFromIP = async (): Promise<string> => {
    const publicIp = await getPublicIpAddress()
    const fingerprint = [
        publicIp,
        // navigator.userAgent, // 브라우저 정보d
        navigator.language, // 언어 설정
        // screen.width.toString(), // 해상도
        // screen.height.toString(),
        new Date().getTimezoneOffset().toString(), // 타임존
        navigator.hardwareConcurrency.toString(), // CPU 코어 수
        navigator.platform // OS 정보
    ].join('|')

    return hashString(fingerprint)
}
