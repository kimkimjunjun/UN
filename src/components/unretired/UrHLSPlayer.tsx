import React, { useEffect, useRef } from 'react'
import Hls from 'hls.js'

interface UrHLSPlayerProps {
    src: string
    autoPlay?: boolean
    controls?: boolean
}

const UrHLSPlayer: React.FC<UrHLSPlayerProps> = ({
    src,
    autoPlay = true,
    controls = true
}) => {
    const videoRef = useRef<HTMLVideoElement | null>(null)

    useEffect(() => {
        const video = videoRef.current
        if (!video) return

        if (Hls.isSupported()) {
            const hls = new Hls()
            hls.loadSource(src)
            hls.attachMedia(video)

            return () => {
                hls.destroy()
            }
        } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
            // Safari 지원 (기본 지원됨)
            video.src = src
        }
    }, [src])

    return (
        <video
            ref={videoRef}
            autoPlay={autoPlay}
            controls={controls}
            style={{ width: '100%' }}
        />
    )
}

export default UrHLSPlayer
