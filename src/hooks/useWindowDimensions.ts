import { useEffect, useState } from 'react'

export type WindowDimensions = {
    width: number
    height: number
}

export function useWindowDimensions() {
    const [dimensions, setDimensions] = useState<WindowDimensions>({
        width: window.innerWidth,
        height: window.innerHeight
    })

    useEffect(() => {
        const handleResize = () => {
            setDimensions({
                width: window.innerWidth,
                height: window.innerHeight
            })
        }

        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    return dimensions
}
