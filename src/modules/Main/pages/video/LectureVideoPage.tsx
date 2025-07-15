import UrIcon from '@/components/unretired/UrIcon'
import { UrText } from '@/components/unretired/UrText'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useLecturePage } from '../lecture/hooks/useLecturePage'
import UrHLSPlayer from '@/components/unretired/UrHLSPlayer'
import { useEffect, useMemo, useRef, useState } from 'react'
import { CourseUnitVideoData } from '../../services/mainService'
import { EpisodeList } from './EpisodeList'
import { twMerge } from 'tailwind-merge'

export const LectureVideoPage = () => {
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()
    const unitIdFromQuery = searchParams.get('unitId')
    const unitIdNumber = unitIdFromQuery ? Number(unitIdFromQuery) : null
    const { courseDetail, fetchUnitVideo, postWatch, postWatchComplete } =
        useLecturePage()
    const [currentUnitId, setCurrentUnitId] = useState<number>()
    const [videoData, setVideoData] = useState<CourseUnitVideoData>()
    const prevRequestTimeRef = useRef<number | null>(null)

    const unitIdList: number[] = useMemo(() => {
        return courseDetail
            ? courseDetail.episodes.flatMap((episode) =>
                  episode.units.map((unit) => unit.unitId)
              )
            : []
    }, [courseDetail])
    const currentIndex = unitIdList.findIndex((id) => id === currentUnitId)
    const enablePrev = currentIndex > 0
    const enableNext = currentIndex < unitIdList.length - 1

    const handleUnitClick = async (unitId: number) => {
        const data = await fetchUnitVideo(unitId)
        setVideoData(data)

        setCurrentUnitId(unitId)
    }

    const onPrevClick = () => {
        const prevIdIdx = unitIdList.findIndex((id) => id === currentUnitId) - 1
        if (prevIdIdx >= 0) {
            const prevId = unitIdList[prevIdIdx]
            handleUnitClick(prevId)
        }
    }

    const onNextClick = () => {
        const nextIdIdx = unitIdList.findIndex((id) => id === currentUnitId) + 1

        if (nextIdIdx < unitIdList.length) {
            const nextId = unitIdList[nextIdIdx]
            handleUnitClick(nextId)
        }
    }

    const handleWatchProgress = (currentTime: number) => {
        if (!currentUnitId) return
        postWatch({
            unitId: currentUnitId,
            currentTime,
            prevRequestTime: prevRequestTimeRef.current
        })
    }

    const handleWatchComplete = () => {
        if (!currentUnitId) return
        postWatchComplete({
            unitId: currentUnitId
        })
    }

    useEffect(() => {
        if (!courseDetail) return

        if (unitIdList.length > 0) {
            setCurrentUnitId(unitIdNumber || unitIdList[0])
        }
    }, [unitIdList, courseDetail, unitIdNumber])

    useEffect(() => {
        if (!currentUnitId) return
        const load = async () => {
            if (!currentUnitId) return

            const data = await fetchUnitVideo(currentUnitId)
            setVideoData(data)

            // TODO: 프롤로그가 정책이 다름(무료) 프롤로그인 경우 로직 다시 구현현
            // if (currentUnitId === unitIdList[0]) {
            //     const data = await fetchUnitVideo(currentUnitId)
            //     setVideoData(data)
            // }

            console.log(currentUnitId)
        }

        load()
    }, [currentUnitId, fetchUnitVideo])

    if (!courseDetail) {
        return <div>로딩 중...</div>
    }

    return (
        <div className="flex h-full w-full">
            {/* left side */}
            <div className="bg-ur-gray-scale-150 flex h-full w-full flex-col px-4">
                {/* header */}
                <div className="flex h-[80px] flex-row items-start justify-start gap-2 px-[9px] py-3">
                    <div
                        className="flex w-full cursor-pointer flex-row items-center gap-[12px] p-[16px]"
                        onClick={() => navigate(-1)}
                    >
                        <UrIcon name="prev_icon" size={24} />
                        <UrText
                            text={courseDetail.mainTitle}
                            variant="body-l"
                        />
                    </div>
                </div>
                {/* video */}
                <div className="flex min-h-[480px] flex-1 flex-col content-end items-center justify-center gap-2.5">
                    <UrHLSPlayer
                        src={videoData?.data?.vodUrl || ''}
                        cloudFrontCookies={videoData?.cloudFrontCookies}
                        onTimeUpdate={handleWatchProgress}
                        onEnded={handleWatchComplete}
                    />
                </div>
                {/* sub_control */}
                <div className="flex h-[68px] w-full items-start justify-evenly">
                    <div
                        className={twMerge(
                            'flex w-fit flex-row content-center items-center justify-center gap-2.5 p-4',
                            enablePrev
                                ? 'cursor-pointer'
                                : 'cursor-default opacity-50'
                        )}
                        onClick={onPrevClick}
                    >
                        <UrIcon name="video_prev_icon" size={36} />
                        <UrText
                            text="이전 강의"
                            className="text-ur-gray-scale-600"
                            variant="title-xs"
                        />
                    </div>
                    <div
                        className={twMerge(
                            'flex w-fit flex-row content-center items-center justify-center gap-2.5 p-4',
                            enableNext
                                ? 'cursor-pointer'
                                : 'cursor-default opacity-50'
                        )}
                        onClick={onNextClick}
                    >
                        <UrText
                            text="다음 강의"
                            className="text-ur-gray-scale-600"
                            variant="title-xs"
                        />
                        <UrIcon name="video_next_icon" size={36} />
                    </div>
                </div>
            </div>
            {/* right side */}
            <div className="flex h-full w-full max-w-[640px] flex-col items-start">
                {/* tab */}
                <div className="border-b-ur-gray-scale-200 flex h-[80px] w-full items-center justify-center border-b">
                    <UrText
                        text="회차정보"
                        variant="title-xs"
                        className="text-ur-gray-scale-900"
                    />
                </div>
                {/* episode */}
                <EpisodeList
                    courseDetail={courseDetail}
                    onUnitClick={handleUnitClick}
                    currentUnitId={currentUnitId}
                />
            </div>
        </div>
    )
}
