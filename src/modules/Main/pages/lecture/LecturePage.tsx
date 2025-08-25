import { useEffect, useMemo, useRef, useState } from 'react'
import { useLecturePage } from '@/modules/Main/pages/lecture/hooks/useLecturePage'
import { twMerge } from 'tailwind-merge'
import { IoPlayCircleOutline } from 'react-icons/io5'
import { GoHeart } from 'react-icons/go'
import { secondsToTime } from '@/utils/timeUtils'
import { formatCurrency } from '@/utils/currencyUtils'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { CourseUnitVideoData } from '../../services/mainService'
// 컴포넌트
import { UrImageCarousel } from '../../components/UrImageCarousel'
import { UrChip } from '@/components/unretired/UrChip'
import { UrText } from '@/components/unretired/UrText'
import { UrButton } from '@/components/unretired/UrButton'
import UrHlsPlayer from '@/components/unretired/UrHlsPlayer.tsx'
import UrPopupModal from '@/components/unretired/UrPopupModal'
import { useMainHomePage } from '../home/hooks/useMainHomePage'
import UrIcon from '@/components/unretired/UrIcon'
import { MdAdd } from 'react-icons/md'
import { useIsMobile } from '@/hooks/use-mobile'

// 구독버튼 관련
// import { MdAdd } from 'react-icons/md'
// import { UrCard } from '@/components/unretired/UrCard'
// import { UrTextArea } from '@/components/unretired/UrTextArea'
// import { FaCheck } from 'react-icons/fa6'

export const LecturePage = () => {
    const isMobile = useIsMobile()
    const {
        courseDetail,
        subscribeCreator,
        unsubscribeCreator,
        checkPreviewAvailable,
        postPreviewUse,
        likeCourse,
        unlikeCourse,
        fetchUnitVideo,
        isCourseError
    } = useLecturePage()
    console.log(courseDetail)
    const { previewUsage } = useMainHomePage()
    const { courseId } = useParams()
    const navigate = useNavigate()
    const [activeTab, setActiveTab] = useState('intro')
    const introRef = useRef(null)
    const curriculumRef = useRef(null)
    const instructorRef = useRef(null)
    const [selectedCard, setSelectedCard] = useState<string>('')
    const [prologueVideoData, setPrologueVideoData] =
        useState<CourseUnitVideoData>()
    // 이벤트쿠폰
    const [previewVideoData, setPreviewVideoData] =
        useState<CourseUnitVideoData>()
    const [isCouponModalOpen, setCouponModalOpen] = useState(false)
    const [pendingUnit, setPendingUnit] = useState<{
        episodeId: number
        unitId: number
    } | null>(null)

    const handleTabClick = (
        tabId: 'intro' | 'curriculum' | 'instructor',
        ref: React.RefObject<HTMLElement>
    ) => {
        setActiveTab(tabId)
        if (ref.current) {
            const yOffset = -60 // 상단 여백 조정
            const element = ref.current
            const y =
                element.getBoundingClientRect().top +
                window.pageYOffset +
                yOffset
            window.scrollTo({ top: y, behavior: 'smooth' })
        }
    }

    const handleUnitClick = async (episodeId: number, unitId: number) => {
        const isAvailable = await checkPreviewAvailable()
        if (!isAvailable) {
            if (previewUsage?.unitId === unitId) {
                const video = await fetchUnitVideo(unitId)
                setPreviewVideoData(video)
                setSelectedCard(`episode:${episodeId}/unit:${unitId}`)
                return
            } else return
        }

        setPendingUnit({ episodeId, unitId })
        setCouponModalOpen(true)
    }
    const handleConfirmUseCoupon = async () => {
        if (!pendingUnit) return
        const { episodeId, unitId } = pendingUnit

        try {
            await postPreviewUse(unitId)
            const video = await fetchUnitVideo(unitId)
            setPreviewVideoData(video)
            setSelectedCard(`episode:${episodeId}/unit:${unitId}`)
        } catch (e) {
            console.error(e)
        } finally {
            setCouponModalOpen(false)
            setPendingUnit(null)
        }
    }

    const handleCancelUseCoupon = () => {
        setCouponModalOpen(false)
        setPendingUnit(null)
    }

    const onClickLike = () => {
        if (courseDetail) {
            if (courseDetail.isLike) {
                unlikeCourse(courseDetail.courseId)
            } else {
                likeCourse(courseDetail.courseId)
            }
        }
    }

    const purchageCourse = () => {
        if (courseDetail) {
            navigate(`/main/lecture/${courseId}/payment`)
        }
    }

    const prologueUnitId = useMemo(() => {
        return courseDetail?.episodes?.find((e) => e.isPrologue)?.units?.[0]
            ?.unitId
    }, [courseDetail])

    const prevIdRef = useRef<number | null>(null)

    useEffect(() => {
        if (!prologueUnitId || prevIdRef.current === prologueUnitId) return
        prevIdRef.current = prologueUnitId

        const load = async () => {
            const data = await fetchUnitVideo(prologueUnitId)
            setPrologueVideoData(data)
        }

        load()
    }, [fetchUnitVideo, prologueUnitId])

    const [currentEpIndex, setCurrentEpIndex] = useState(0)

    if (isCourseError) return <Navigate to="/main/*" replace />
    if (!courseDetail) {
        return <div>로딩 중...</div>
    }

    const currentEpisode = courseDetail.episodes[currentEpIndex]

    const totalRunningTime = (seconds: number) => {
        const hours = Math.floor(seconds / 3600) // 시간
        const minutes = Math.floor((seconds % 3600) / 60) // 분
        const sec = seconds % 60 // 초

        if (hours > 0) {
            return `${hours}시간 ${minutes}분 ${sec}초`
        }
        return `${minutes}분 ${sec}초`
    }

    return (
        <div
            className={`mx-auto mt-[40px] flex h-full w-full max-w-[1440px] flex-1 flex-col gap-[40px] px-[70px]`}
        >
            <div className={`flex flex-col gap-[40px]`}>
                <UrImageCarousel
                    itemSize="xl"
                    images={courseDetail.introductionImageUrls.map(
                        (v) => v.path
                    )}
                    className="overflow-hidden"
                />
                {/* 뱃지, 클래스 상세 정보 */}
                <div className="flex justify-between gap-5">
                    <div className="flex flex-1 flex-col gap-8">
                        {/* 뱃지 */}
                        <div className={'flex flex-row gap-[8px]'}>
                            {courseDetail?.courseBadges?.map((badge) => (
                                <UrChip
                                    key={badge.badgeId}
                                    text={badge.name}
                                    backgroundColor={badge.color}
                                    size={'sm'}
                                />
                            ))}
                        </div>
                        <div className="flex flex-col">
                            <UrText
                                text={courseDetail.mainTitle}
                                variant="title-l"
                            />
                            <UrText
                                text={courseDetail.subTitle}
                                variant="body-l"
                            />
                        </div>
                    </div>

                    {/* 클래스 상세 정보 */}
                    <div className="w-[420px]">
                        <div className="flex flex-col gap-6 px-6 pt-4">
                            <UrText text="클래스 상세 정보" variant="title-s" />

                            <div className="flex flex-col gap-4">
                                <div className="flex gap-2">
                                    <UrIcon
                                        name="HiOutlineChartBar"
                                        color="rgba(204, 204, 204, 1)"
                                    />
                                    <UrText
                                        text="수강 난이도"
                                        variant="body-m"
                                    />
                                </div>
                                <div className="flex gap-2">
                                    <UrIcon
                                        name="MdGroups"
                                        color="rgba(204, 204, 204, 1)"
                                    />
                                    <UrText text="누구나" variant="body-m" />
                                </div>
                                <div className="flex gap-2">
                                    <UrIcon
                                        name="MdPlayCircleOutline"
                                        color="rgba(204, 204, 204, 1)"
                                    />
                                    <UrText
                                        text={`챕터 ${courseDetail.totalEpisodeCount}개 | 총 ${totalRunningTime(courseDetail.totalRunningTime)}`}
                                        variant="body-m"
                                    />
                                </div>
                                <div className="flex gap-2">
                                    <UrIcon
                                        name="FaFile"
                                        color="rgba(204, 204, 204, 1)"
                                        className="rotate-y-180"
                                    />
                                    <UrText
                                        text="강의자료 포함"
                                        variant="body-m"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* <div className="flex flex-col gap-[12px] border-y-[1.5px] border-gray-200 p-[16px]">
                    <div className="flex flex-row items-center justify-between">
                        <div className="flex flex-row gap-[12px]">
                            <img
                                src={courseDetail.creator.profileUrl}
                                className="h-[60px] w-[60px] rounded-[100px]"
                            />
                            <div className="flex flex-col">
                                <UrText
                                    text={courseDetail.creator.job}
                                    variant="title-xs"
                                />
                                <UrText
                                    text={courseDetail.creator.name}
                                    variant="title-m"
                                />
                            </div>
                        </div>
                        <UrButton
                            text={courseDetail?.isSubscribe ? '구독중' : '구독'}
                            variant={
                                courseDetail?.isSubscribe
                                    ? 'solid-primary'
                                    : 'outline-primary'
                            }
                            className={twMerge(
                                'text-ur-title-xs h-[44px] gap-[4px] rounded-[12px] stroke-[2px] px-[16px] py-[8px]',
                                courseDetail?.isSubscribe
                                    ? 'text-ur-gray-scale-100'
                                    : 'text-ur-primary-2'
                            )}
                            leading={courseDetail?.isSubscribe ? '' : <MdAdd />}
                            onClick={onSubscribe}
                        />
                    </div>
                    <UrText text={courseDetail.description} variant="body-l" />
                    <div className="flex flex-row items-center gap-[4px]">
                        <IoPlayCircleOutline className="text-ur-primary-2 h-[24px] w-[24px]" />
                        <UrText
                            text={`챕터 ${courseDetail.totalEpisodeCount}개 · ${formatSecondsToHourMinute(courseDetail.totalRunningTime)}`}
                            variant="body-m"
                            className="text-ur-gray-scale-600"
                        />
                    </div>
                </div> */}

                {/* 탭 네비게이션 */}
                <div className="sticky top-0 z-100 bg-white">
                    <div className="relative flex justify-between">
                        <button
                            onClick={() => handleTabClick('intro', introRef)}
                            className={`relative flex-1/3 bg-transparent p-[12px] ${
                                activeTab === 'intro'
                                    ? 'text-ur-gray-scale-900'
                                    : 'text-ur-gray-scale-600'
                            }`}
                        >
                            <UrText text={`콘텐츠 소개`} variant="title-xs" />
                        </button>
                        <button
                            onClick={() =>
                                handleTabClick('curriculum', curriculumRef)
                            }
                            className={`relative flex-1/3 bg-transparent p-[12px] ${
                                activeTab === 'curriculum'
                                    ? 'text-ur-gray-scale-900'
                                    : 'text-ur-gray-scale-600'
                            }`}
                        >
                            <UrText text={`커리큘럼`} variant="title-xs" />
                        </button>
                        <button
                            onClick={() =>
                                handleTabClick('instructor', instructorRef)
                            }
                            className={`relative flex-1/3 bg-transparent py-[24px] ${
                                activeTab === 'instructor'
                                    ? 'text-ur-gray-scale-900'
                                    : 'text-ur-gray-scale-600'
                            }`}
                        >
                            <UrText text={`강사소개`} variant="title-xs" />
                        </button>
                        <div
                            className="bg-ur-primary-2 absolute bottom-0 h-1 transition-all duration-300 ease-in-out"
                            style={{
                                left:
                                    activeTab === 'intro'
                                        ? '0%'
                                        : activeTab === 'curriculum'
                                          ? '33.33%'
                                          : '66.66%',
                                width: '33.33%'
                            }}
                        />
                    </div>
                </div>

                {/* 에피소드 섹션 */}
                <section
                    ref={curriculumRef}
                    className="border-ur-gray-scale-300 flex flex-col gap-[24px] py-[40px]"
                >
                    <UrText
                        text={`Episode`}
                        variant="title-s"
                        className="text-ur-gray-scale-900"
                    />
                    {/* 에피소드 tab */}
                    <div className="relative flex justify-between">
                        {courseDetail.episodes.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentEpIndex(index)}
                                // onClick={() => handleTabClick('intro', introRef)}
                                className={`relative flex-1/3 bg-transparent p-[12px] ${
                                    currentEpIndex === index
                                        ? 'text-ur-gray-scale-900 border-ur-primary border-b-2'
                                        : 'text-ur-gray-scale-600'
                                }`}
                            >
                                <UrText
                                    text={`Episode ${index + 1}`}
                                    variant="title-xs"
                                />
                            </button>
                        ))}
                    </div>

                    <div
                        key={`episode:${currentEpisode.episodeId}_${currentEpIndex}`}
                    >
                        {
                            <div className="flex flex-col gap-[24px]">
                                <div className="flex flex-col">
                                    {/* <UrText
                                        text={
                                            currentEpisode.isPrologue
                                                ? '프롤로그 미리보기'
                                                : `Episode ${currentEpisode.sequence}`
                                        }
                                        variant="title-xs"
                                        className="text-ur-gray-scale-900"
                                    /> */}
                                    {currentEpisode.isPrologue ? (
                                        <UrText
                                            text={`"${currentEpisode.units[0]?.title.replace(/\s*-\s*/g, ' - ')}"`}
                                            variant="title-xs"
                                            className="text-ur-gray-scale-900"
                                        />
                                    ) : (
                                        <UrText
                                            text={currentEpisode.name.replace(
                                                /\s*-\s*/g,
                                                ' - '
                                            )}
                                            variant="title-xs"
                                            className="text-ur-gray-scale-900"
                                        />
                                    )}
                                </div>

                                {/* 에피소드 img, 에피소드[index]에 해당하는 영상들 목록 */}
                                <div className="flex gap-[10px]">
                                    <img
                                        src="https://picsum.photos/800/400"
                                        className="h-[230px] w-[230px]"
                                    />
                                    <div className="flex w-full flex-col gap-[16px]">
                                        {/* <UrHlsPlayer
                                            src={
                                                prologueVideoData?.data
                                                    ?.vodUrl || ''
                                            }
                                            cloudFrontCookies={
                                                prologueVideoData?.cloudFrontCookies
                                            }
                                        /> */}

                                        {currentEpisode.units.map(
                                            (unit, index) => {
                                                const isSelected =
                                                    selectedCard ===
                                                    `episode:${currentEpisode.episodeId}/unit:${unit.unitId}`

                                                return (
                                                    <div
                                                        key={`episode:${currentEpisode.episodeId}/unit:${unit.unitId}`}
                                                        className="flex flex-col gap-[8px]"
                                                    >
                                                        <div
                                                            className={`flex h-[66px] flex-row items-center justify-between rounded-[10px] px-6 py-3 ${
                                                                isSelected
                                                                    ? 'bg-ur-primary-2 text-white'
                                                                    : 'bg-ur-gray-scale-150 text-ur-gray-scale-900'
                                                            }`}
                                                            onClick={() =>
                                                                handleUnitClick(
                                                                    currentEpisode.episodeId,
                                                                    unit.unitId
                                                                )
                                                            }
                                                        >
                                                            <UrText
                                                                text={`${index + 1}. ${unit.title}`}
                                                                variant="body-l"
                                                            />

                                                            <div className="flex items-center justify-center gap-3">
                                                                {unit.isPreview && (
                                                                    <UrText
                                                                        text="미리보기"
                                                                        variant="body-m"
                                                                        className="border-ur-primary text-ur-primary bg-ur-blue-scale-50 rounded-[4.6px] border px-[18.45px] py-[4.23px]"
                                                                    />
                                                                )}
                                                                <div className="flex flex-row items-center gap-[12px]">
                                                                    <UrText
                                                                        text={`${secondsToTime(unit.runningTime)}`}
                                                                    />
                                                                </div>
                                                                {unit.isPreview ? (
                                                                    <IoPlayCircleOutline className="text-ur-gray-scale-550 h-[24px] w-[24px]" />
                                                                ) : (
                                                                    <UrIcon
                                                                        name="MdLock"
                                                                        color="rgba(136, 136, 136, 1)"
                                                                    />
                                                                )}
                                                            </div>
                                                        </div>
                                                        {/* 이벤트 쿠폰 사용 */}
                                                        {isSelected &&
                                                            previewVideoData
                                                                ?.data
                                                                ?.vodUrl && (
                                                                <div className="mt-[8px]">
                                                                    <UrHlsPlayer
                                                                        src={
                                                                            previewVideoData
                                                                                .data
                                                                                .vodUrl
                                                                        }
                                                                        cloudFrontCookies={
                                                                            previewVideoData.cloudFrontCookies
                                                                        }
                                                                    />
                                                                </div>
                                                            )}
                                                        <UrPopupModal
                                                            open={
                                                                isCouponModalOpen
                                                            }
                                                            onOpenChange={
                                                                setCouponModalOpen
                                                            }
                                                            title="1회 무료 수강 쿠폰을 사용하시겠습니까?"
                                                            confirmText="예"
                                                            cancelText="아니요"
                                                            onConfirm={
                                                                handleConfirmUseCoupon
                                                            }
                                                            onCancel={
                                                                handleCancelUseCoupon
                                                            }
                                                            widthSize="w-[416px]"
                                                            padding="p-[32px]"
                                                        >
                                                            <></>
                                                        </UrPopupModal>
                                                    </div>
                                                )
                                            }
                                        )}
                                    </div>
                                </div>
                            </div>
                        }
                    </div>
                </section>

                {/* 강사 소개 섹션 */}
                <section
                    ref={instructorRef}
                    className="flex flex-col gap-3 p-[16px]"
                >
                    <hr className="text-ur-gray-scale-400" />
                    <div className="flex flex-row items-center justify-between">
                        <div className="flex flex-row items-center gap-[12px] text-center">
                            <img
                                src={`https://cdn.unretired.co.kr${courseDetail.creator.profileUrl.path}`}
                                alt="강사 프로필"
                                className="h-[60px] w-[60px] rounded-full"
                            />
                            <div className="flex flex-col items-start justify-start">
                                <UrText
                                    text={courseDetail.creator.job}
                                    className="text-ur-gray-scale-900"
                                    variant="title-xs"
                                />
                                <UrText
                                    text={courseDetail.creator.name}
                                    className="text-ur-gray-scale-900"
                                    variant="title-m"
                                />
                            </div>
                        </div>
                        <UrButton
                            text={courseDetail?.isSubscribe ? '구독중' : '구독'}
                            variant={
                                courseDetail?.isSubscribe
                                    ? 'solid-primary'
                                    : 'outline-primary'
                            }
                            className={twMerge(
                                'text-ur-title-xs h-[44px] gap-[4px] rounded-[12px] stroke-[2px] px-[16px] py-[8px]',
                                courseDetail?.isSubscribe
                                    ? 'text-ur-gray-scale-100'
                                    : 'text-ur-primary-2'
                            )}
                            leading={courseDetail?.isSubscribe ? '' : <MdAdd />}
                            // onClick={onSubscribe}
                        />
                    </div>

                    <UrText text={courseDetail.description} variant="body-l" />

                    {/* 경력 섹션 */}
                    <div className="flex gap-6">
                        {courseDetail.creator.descriptions?.map(
                            (desc, index) => (
                                <div
                                    className="bg-ur-gray-scale-150 flex flex-1 flex-col gap-[8px] rounded-2xl p-7"
                                    key={`desc-${index}`}
                                >
                                    <UrText
                                        text={`${index === 0 ? '🏃‍♂️ ' : index === 1 ? '👍 ' : ''}${desc.title === '장점' ? '나의 자랑거리' : `${desc.title}`}`}
                                        variant="title-xs"
                                        className="text-ur-gray-scale-900"
                                    />
                                    <ul className="">
                                        {desc.message
                                            .split('\n')
                                            .filter((it) => it.trim() !== '')
                                            .map((item, index) => (
                                                <li
                                                    key={index}
                                                    className="flex items-start"
                                                >
                                                    <UrText
                                                        text={'• ' + item}
                                                        className="text-ur-gray-scale-900"
                                                        variant="body-l"
                                                    />
                                                </li>
                                            ))}
                                    </ul>
                                </div>
                            )
                        )}
                    </div>
                </section>

                {/* 구매하기 버튼 */}
                <div
                    className={`${isMobile ? 'bottom-18' : 'bottom-6'} fixed left-1/2 z-100 flex flex-col`}
                >
                    <div className="tablet:hidden bg-ur-red-scale-300 text-ur-white left-1/2 w-full -translate-x-1/2 items-center px-[16px] py-[12px]">
                        <div className="flex flex-row items-center justify-between gap-[12px]">
                            <span>총 결제 금액</span>
                            <div className="flex flex-row items-center gap-[12px]">
                                {courseDetail.discountRateAmount > 0 && (
                                    <>
                                        <UrText
                                            text={`${Math.round(courseDetail.discountRateAmount * 100)}%`}
                                            variant="title-s"
                                            className="text-ur-red-scale-00"
                                        />
                                        <UrText
                                            text={`${formatCurrency(courseDetail.price)} 원`}
                                            variant="title-s"
                                            className="text-ur-red-scale-100 line-through"
                                        />
                                    </>
                                )}

                                <UrText
                                    text={`${formatCurrency(courseDetail.finalPrice)} 원`}
                                    variant="title-s"
                                />
                            </div>
                        </div>
                    </div>
                    <div
                        className={twMerge(
                            'bg-ur-gray-scale-700 web:w-[1300px] tablet:justify-between tablet:drop-shadow-[0_4px_10px_rgba(0,0,0,0.08)] left-1/2 z-50 flex -translate-x-1/2 flex-row gap-[16px] rounded-[12px] p-[16px]',
                            'web:fixed web:bottom-[8px]'
                        )}
                    >
                        <div className="flex items-center justify-center gap-4">
                            {courseDetail?.isLike ? (
                                <div className="flex flex-col items-center justify-center">
                                    <UrIcon
                                        name="HiOutlineHeart"
                                        onClick={onClickLike}
                                        color="rgba(204, 204, 204, 1)"
                                        className="h-[24px] w-[24px]"
                                    />
                                    <UrText
                                        text={`${courseDetail?.likeCount}`}
                                        variant="body-s"
                                        className="text-ur-gray-scale-400"
                                    />
                                </div>
                            ) : (
                                <div className="flex flex-col items-center justify-center">
                                    <GoHeart
                                        onClick={onClickLike}
                                        className="text-ur-primary h-[24px] w-[24px]"
                                    />
                                    <UrText
                                        text={`${courseDetail?.likeCount}`}
                                        variant="body-s"
                                        className="text-ur-gray-scale-400"
                                    />
                                </div>
                            )}

                            <UrText
                                text={courseDetail.mainTitle}
                                variant="title-l"
                                className="text-nowrap text-white"
                            />
                        </div>

                        <div className="flex w-full flex-row items-center justify-end gap-[12px]">
                            {courseDetail.discountRateAmount > 0 && (
                                <>
                                    <UrText
                                        text={`${Math.round(courseDetail.discountRateAmount * 100)}%`}
                                        variant="title-s"
                                        className="text-ur-red-scale-300 tablet:block hidden"
                                    />
                                    <UrText
                                        text={`${formatCurrency(courseDetail.price)} 원`}
                                        variant="title-s"
                                        className="text-ur-gray-scale-500 tablet:block hidden line-through"
                                    />
                                </>
                            )}

                            <UrText
                                text={`${formatCurrency(courseDetail.finalPrice)} 원`}
                                variant="title-s"
                                className="tablet:block hidden text-white"
                            />

                            {courseDetail.isPurchased ? (
                                <UrButton
                                    onClick={() => navigate('/main/storage')}
                                    text="보관함 가기"
                                    variant="solid-primary"
                                    className="flex h-[50px] w-[240px] max-w-[240px] flex-row rounded-[12px] px-6 py-[12px]"
                                />
                            ) : (
                                <UrButton
                                    onClick={purchageCourse}
                                    text="구매하기"
                                    variant="solid-primary"
                                    className="tablet:w-[240px] flex h-[50px] w-full flex-row rounded-[12px] px-6 py-[12px]"
                                />
                            )}
                        </div>
                    </div>
                </div>
            </div>
            {/* Footer 높이만큼 여백 추가 */}
            <div className="h-[30px]" />
        </div>
    )
}
