import { useEffect, useState } from 'react'

export const useScrollBottom = (offset = 0) => {
    const [gapFromBottom, setGapFromBottom] = useState(0)
    const [isBottom, setIsBottom] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY
            const windowHeight = window.innerHeight
            const scrollHeight = document.documentElement.scrollHeight

            const gap = scrollHeight - (scrollY + windowHeight) // 화면 하단 ~ 문서 하단까지 남은 거리
            setGapFromBottom(gap)
            setIsBottom(gap <= offset)
        }

        window.addEventListener('scroll', handleScroll)
        handleScroll() // 초기 상태 계산

        return () => window.removeEventListener('scroll', handleScroll)
    }, [offset])

    return { isBottom, gapFromBottom }
}
