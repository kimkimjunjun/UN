import dayjs from 'dayjs'
import duration from 'dayjs/plugin/duration'
import utc from 'dayjs/plugin/utc'
import timezone from 'dayjs/plugin/timezone'

dayjs.extend(duration)
dayjs.extend(utc)
dayjs.extend(timezone)

type SupportedLang = 'ko' | 'en' // 필요시 'ja' | 'zh' 등 추가 가능

export const formatSecondsToHourMinute = (
    seconds: number,
    lang: SupportedLang = 'ko'
) => {
    const dur = dayjs.duration(seconds, 'seconds')
    const hours = String(dur.hours())
    const minutes = String(dur.minutes())

    if (lang === 'ko') {
        return `${hours}시간 ${minutes}분`
    } else if (lang === 'en') {
        return `${hours}h ${minutes}m`
    } else {
        // 기본값: 영어
        return `${hours}h ${minutes}m`
    }
}

export const secondsToTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const remainingSeconds = seconds % 60

    if (hours === 0) {
        return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`
    }

    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`
}

export const utcToKstDate = (utcDate: Date) => {
    return dayjs.utc(utcDate).tz('Asia/Seoul')
}
