import React, { useEffect, useRef } from 'react'
import Hls from 'hls.js'
import { HLSSignedCookies } from '@/modules/Main/services/mainService'

interface UrHLSPlayerProps {
    src: string
    autoPlay?: boolean
    controls?: boolean
    cloudFrontCookies?: HLSSignedCookies
}

const UrHLSPlayer: React.FC<UrHLSPlayerProps> = ({
    src,
    autoPlay = false,
    controls = true,
    cloudFrontCookies
}) => {
    const videoRef = useRef<HTMLVideoElement | null>(null)

    useEffect(() => {
        if (cloudFrontCookies) {
            const cookieOptions =
                'path=/; domain=.unretired.co.kr; Secure; SameSite=None'
            document.cookie = `CloudFront-Policy=${cloudFrontCookies['CloudFront-Policy']}; ${cookieOptions}`
            document.cookie = `CloudFront-Signature=${cloudFrontCookies['CloudFront-Signature']}; ${cookieOptions}`
            document.cookie = `CloudFront-Key-Pair-Id=${cloudFrontCookies['CloudFront-Key-Pair-Id']}; ${cookieOptions}`
        }
    }, [cloudFrontCookies])

    // HLS 연결
    useEffect(() => {
        const video = videoRef.current
        if (!video) return

        if (Hls.isSupported()) {
            const hls = new Hls({
                xhrSetup: function (xhr) {
                    xhr.withCredentials = true
                }
            })
            hls.loadSource(src)
            hls.attachMedia(video)

            return () => {
                hls.destroy()
            }
        } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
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
