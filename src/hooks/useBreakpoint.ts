// src/hooks/useBreakpoint.ts
import {
    MAIN_MOBILE_LAYOUT_BREAKPOINT,
    MAIN_TABLET_LAYOUT_BREAKPOINT
} from '@/modules/Main/config/main.config'
import { useEffect, useState } from 'react'

type Breakpoint = 'mobile' | 'tablet' | 'web'

export function useBreakpoint(): Breakpoint {
    const [breakpoint, setBreakpoint] = useState<Breakpoint>('web')

    useEffect(() => {
        function handleResize() {
            const width = window.innerWidth
            if (width < MAIN_MOBILE_LAYOUT_BREAKPOINT) setBreakpoint('mobile')
            else if (width < MAIN_TABLET_LAYOUT_BREAKPOINT)
                setBreakpoint('tablet')
            else setBreakpoint('web')
        }
        handleResize()
        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    return breakpoint
}
