import UrIcon from '@/components/unretired/UrIcon'
import { UrText } from '@/components/unretired/UrText'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useLecturePage } from '../lecture/hooks/useLecturePage'
import UrHlsPlayer from '@/components/unretired/UrHlsPlayer.tsx'
import { useEffect, useMemo, useRef, useState } from 'react'
import { CourseUnitVideoData, UrCourseDetail } from '../../services/mainService'
import { EpisodeList } from './EpisodeList'
import { twMerge } from 'tailwind-merge'
import { useBreakpoint } from '@/hooks/useBreakpoint.ts'

export const LectureVideoPage = () => {
    const navigate = useNavigate()
    const breakpoint = useBreakpoint()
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

    const handleBackClick = () => {
        navigate(-1)
    }

    const handlePrevVideoClick = () => {
        const prevIdIdx = unitIdList.findIndex((id) => id === currentUnitId) - 1
        if (prevIdIdx >= 0) {
            const prevId = unitIdList[prevIdIdx]
            handleUnitClick(prevId)
        }
    }

    const handleNextVideoClick = () => {
        const nextIdIdx = unitIdList.findIndex((id) => id === currentUnitId) + 1

        if (nextIdIdx < unitIdList.length) {
            const nextId = unitIdList[nextIdIdx]
            handleUnitClick(nextId)
        }
    }

    const handleUnitClick = async (unitId: number) => {
        const data = await fetchUnitVideo(unitId)
        setVideoData(data)
        setCurrentUnitId(unitId)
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

            // console.log(currentUnitId)
        }

        load()
    }, [currentUnitId, fetchUnitVideo])

    if (!courseDetail) {
        return <div>로딩 중...</div>
    }

    return (
        <>
            {breakpoint === 'web' ? (
                <LectureVideoPageWeb
                    courseDetail={courseDetail}
                    videoData={videoData}
                    currentUnitId={currentUnitId}
                    onBackClick={handleBackClick}
                    onWatchProgress={handleWatchProgress}
                    onWatchComplete={handleWatchComplete}
                    hasNextVideo={enableNext}
                    hasPrevVideo={enablePrev}
                    onPrevVideoClick={handlePrevVideoClick}
                    onNextVideoClick={handleNextVideoClick}
                    onUnitClick={handleUnitClick}
                />
            ) : (
                <LectureVideoPageMobileTablet
                    courseDetail={courseDetail}
                    videoData={videoData}
                    currentUnitId={currentUnitId}
                    onBackClick={handleBackClick}
                    onWatchProgress={handleWatchProgress}
                    onWatchComplete={handleWatchComplete}
                    hasNextVideo={enableNext}
                    hasPrevVideo={enablePrev}
                    onPrevVideoClick={handlePrevVideoClick}
                    onNextVideoClick={handleNextVideoClick}
                    onUnitClick={handleUnitClick}
                />
            )}
        </>
        // <div className={twMerge('flex h-full w-full flex-row')}>
        //     {/* left side */}
        //     <div className="bg-ur-gray-scale-150 flex w-full flex-[3] flex-col bg-green-200 px-[16px]">
        //         {/* header */}
        //         <div
        //             className="flex w-fit cursor-pointer flex-row items-center gap-[8px] px-[9px] py-[28px]"
        //             onClick={() => navigate(-1)}
        //         >
        //             <UrIcon name="prev_icon" size={24} />
        //             <UrText text={courseDetail.mainTitle} variant="body-l" />
        //         </div>
        //         {/* video */}
        //         <div className="flex flex-col content-end items-center justify-center gap-2.5 bg-red-200">
        //             <UrHlsPlayer
        //                 src={videoData?.data?.vodUrl || ''}
        //                 cloudFrontCookies={videoData?.cloudFrontCookies}
        //                 onTimeUpdate={handleWatchProgress}
        //                 onEnded={handleWatchComplete}
        //             />
        //         </div>
        //         {/* sub_control */}
        //         <div className="flex h-[68px] w-full items-start justify-evenly">
        //             <div
        //                 className={twMerge(
        //                     'flex w-fit flex-row content-center items-center justify-center gap-2.5 p-4',
        //                     enablePrev
        //                         ? 'cursor-pointer'
        //                         : 'cursor-default opacity-50'
        //                 )}
        //                 onClick={onPrevClick}
        //             >
        //                 <UrIcon name="video_prev_icon" size={36} />
        //                 <UrText
        //                     text="이전 강의"
        //                     className="text-ur-gray-scale-600"
        //                     variant="title-xs"
        //                 />
        //             </div>
        //             <div
        //                 className={twMerge(
        //                     'flex w-fit flex-row content-center items-center justify-center gap-2.5 p-4',
        //                     enableNext
        //                         ? 'cursor-pointer'
        //                         : 'cursor-default opacity-50'
        //                 )}
        //                 onClick={onNextClick}
        //             >
        //                 <UrText
        //                     text="다음 강의"
        //                     className="text-ur-gray-scale-600"
        //                     variant="title-xs"
        //                 />
        //                 <UrIcon name="video_next_icon" size={36} />
        //             </div>
        //         </div>
        //     </div>
        //     {/* right side */}
        //     <div className="flex h-full w-full max-w-[640px] flex-[2] flex-col items-start">
        //         {/* tab */}
        //         <div className="border-b-ur-gray-scale-200 flex h-[80px] w-full items-center justify-center border-b">
        //             <UrText
        //                 text="회차정보"
        //                 variant="title-xs"
        //                 className="text-ur-gray-scale-900"
        //             />
        //         </div>
        //         {/* episode */}
        //         <EpisodeList
        //             courseDetail={courseDetail}
        //             onUnitClick={handleUnitClick}
        //             currentUnitId={currentUnitId}
        //         />
        //     </div>
        // </div>
    )
}

type LectureVideoPageProps = {
    courseDetail: UrCourseDetail
    videoData?: CourseUnitVideoData
    currentUnitId?: number
    onBackClick?: () => void
    onWatchProgress?: (time: number) => void
    onWatchComplete?: () => void
    hasNextVideo?: boolean
    hasPrevVideo?: boolean
    onPrevVideoClick?: () => void
    onNextVideoClick?: () => void
    onUnitClick?: (unitId: number) => void
}

const LectureVideoPageWeb = ({
    onBackClick,
    courseDetail,
    videoData,
    onWatchProgress,
    onWatchComplete,
    hasPrevVideo,
    onPrevVideoClick,
    hasNextVideo,
    onNextVideoClick,
    onUnitClick,
    currentUnitId
}: LectureVideoPageProps) => {
    return (
        <div className={twMerge('flex h-full w-full flex-row')}>
            {/* left side */}
            <div className="bg-ur-gray-scale-150 flex w-full flex-[2] flex-col px-[16px]">
                {/* header */}
                <div
                    className="flex w-fit cursor-pointer flex-row items-center gap-[8px] px-[9px] py-[28px]"
                    onClick={onBackClick}
                >
                    <UrIcon name="prev_icon" size={24} />
                    <UrText text={courseDetail.mainTitle} variant="body-l" />
                </div>
                {/* video */}
                <div className="flex flex-col content-end items-center justify-center gap-2.5 bg-red-200">
                    <UrHlsPlayer
                        src={videoData?.data?.vodUrl || ''}
                        cloudFrontCookies={videoData?.cloudFrontCookies}
                        onTimeUpdate={onWatchProgress}
                        onEnded={onWatchComplete}
                    />
                </div>
                {/* sub_control */}
                <div className="flex w-full">
                    <div className={`flex flex-1 flex-row justify-center`}>
                        <div
                            className={twMerge(
                                'flex w-fit flex-row items-center justify-center gap-[10px] p-[16px]',
                                hasPrevVideo
                                    ? 'cursor-pointer'
                                    : 'cursor-default opacity-50'
                            )}
                            onClick={onPrevVideoClick}
                        >
                            <UrIcon name="video_prev_icon" size={36} />
                            <UrText
                                text="이전 강의"
                                className="text-ur-gray-scale-600"
                                variant="title-xs"
                            />
                        </div>
                    </div>
                    <div className={`flex flex-1 flex-row justify-center`}>
                        <div
                            className={twMerge(
                                'flex w-fit flex-row items-center justify-center gap-[10px] p-[16px]',
                                hasNextVideo
                                    ? 'cursor-pointer'
                                    : 'cursor-default opacity-50'
                            )}
                            onClick={onNextVideoClick}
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
            </div>
            {/* right side */}
            <div className="flex h-full w-full max-w-[640px] min-w-[360px] flex-[1] flex-col items-start">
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
                    onUnitClick={onUnitClick}
                    currentUnitId={currentUnitId}
                />
            </div>
        </div>
    )
}

const LectureVideoPageMobileTablet = ({
    onBackClick,
    courseDetail,
    videoData,
    onWatchProgress,
    onWatchComplete,
    hasPrevVideo,
    onPrevVideoClick,
    hasNextVideo,
    onNextVideoClick,
    onUnitClick,
    currentUnitId
}: LectureVideoPageProps) => {
    return (
        <div className={twMerge('flex w-full flex-col')}>
            <div className="bg-ur-gray-scale-150 flex w-full flex-col">
                {/* header */}
                <div
                    className="flex w-fit cursor-pointer flex-row items-center gap-[8px] px-[9px] py-[16px]"
                    onClick={onBackClick}
                >
                    <UrIcon name="prev_icon" size={24} />
                    <UrText text={courseDetail.mainTitle} variant="body-l" />
                </div>
                {/* video */}
                <div className="bg-ur-gray-scale-400 aspect-video w-full">
                    <UrHlsPlayer
                        src={videoData?.data?.vodUrl || ''}
                        cloudFrontCookies={videoData?.cloudFrontCookies}
                        onTimeUpdate={onWatchProgress}
                        onEnded={onWatchComplete}
                    />
                </div>
                {/* sub_control */}
                <div className="flex flex-row justify-between p-[16px]">
                    <div
                        className={twMerge(
                            'flex flex-row items-center gap-[10px]',
                            hasPrevVideo
                                ? 'cursor-pointer'
                                : 'cursor-default opacity-50'
                        )}
                        onClick={onPrevVideoClick}
                    >
                        <UrIcon name="video_prev_icon" size={24} />
                        <UrText
                            text="이전 강의"
                            className="text-ur-gray-scale-600"
                            variant="title-xxs"
                        />
                    </div>
                    <div
                        className={twMerge(
                            'flex flex-row items-center gap-[10px]',
                            hasNextVideo
                                ? 'cursor-pointer'
                                : 'cursor-default opacity-50'
                        )}
                        onClick={onNextVideoClick}
                    >
                        <UrText
                            text="다음 강의"
                            className="text-ur-gray-scale-600"
                            variant="title-xxs"
                        />
                        <UrIcon name="video_next_icon" size={24} />
                    </div>
                </div>
            </div>
            {/* playlist */}
            <div className="flex w-full flex-col">
                {/* tab */}
                <div className="border-b-ur-gray-scale-200 flex w-full items-center justify-center border-b py-[16px]">
                    <UrText
                        text="회차정보"
                        variant="title-xs"
                        className="text-ur-gray-scale-900"
                    />
                </div>
                {/* episode */}
                <EpisodeList
                    courseDetail={courseDetail}
                    onUnitClick={onUnitClick}
                    currentUnitId={currentUnitId}
                />
            </div>
        </div>
    )
}
