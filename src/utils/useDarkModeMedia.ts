import { useState, useEffect } from 'react'

/**
 * 브라우저가 다크 모드인지 여부를 실시간으로 반환합니다.
 */
export function useDarkModeMedia(): boolean {
    const [isDark, setIsDark] = useState<boolean>(
        () => window.matchMedia('(prefers-color-scheme: dark)').matches
    )

    useEffect(() => {
        const mql = window.matchMedia('(prefers-color-scheme: dark)')
        const handler = (e: MediaQueryListEvent) => setIsDark(e.matches)
        mql.addEventListener('change', handler)
        return () => mql.removeEventListener('change', handler)
    }, [])

    return isDark
}
