import { useEffect, useMemo, useRef, useState } from 'react'
import { useLecturePage } from '@/modules/Main/pages/lecture/hooks/useLecturePage'
import { twMerge } from 'tailwind-merge'
import { IoPlayCircleOutline } from 'react-icons/io5'
import { GoHeart, GoHeartFill } from 'react-icons/go'
import { formatSecondsToHourMinute, secondsToTime } from '@/utils/timeUtils'
import { formatCurrency } from '@/utils/currencyUtils'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { CourseUnitVideoData } from '../../services/mainService'
// 컴포넌트
import { UrImageCarousel } from '../../components/UrImageCarousel'
// import { UrChip } from '@/components/unretired/UrChip'
import { UrText } from '@/components/unretired/UrText'
import { UrButton } from '@/components/unretired/UrButton'
import UrHlsPlayer from '@/components/unretired/UrHlsPlayer.tsx'
import UrPopupModal from '@/components/unretired/UrPopupModal'
import { useMainHomePage } from '../home/hooks/useMainHomePage'
// 구독버튼 관련
// import { MdAdd } from 'react-icons/md'
// import { UrCard } from '@/components/unretired/UrCard'
// import { UrTextArea } from '@/components/unretired/UrTextArea'
// import { FaCheck } from 'react-icons/fa6'

export const LecturePage = () => {
    const {
        courseDetail,
        courseSSRData,
        isSSRLoading,
        // subscribeCreator,
        // unsubscribeCreator,
        checkPreviewAvailable,
        postPreviewUse,
        likeCourse,
        unlikeCourse,
        fetchUnitVideo,
        isCourseError
    } = useLecturePage()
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
    // 구독 버튼 핸들러
    // const onSubscribe = () => {
    //     if (courseDetail) {
    //         if (courseDetail.isSubscribe) {
    //             unsubscribeCreator(courseDetail.creator.creatorId)
    //         } else {
    //             subscribeCreator(courseDetail.creator.creatorId)
    //         }
    //     }
    // }
    console.log(courseDetail)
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
    if (isCourseError) return <Navigate to="/main/*" replace />
    if (!courseDetail || (courseId === "11" && isSSRLoading)) {
        return <div>로딩 중...</div>
    }
    console.log(courseDetail)
    return (
        <div
            className={`mx-auto mt-[40px] flex h-full w-full max-w-[980px] flex-1 flex-col gap-[40px]`}
        >
            <div className={`flex flex-col gap-[40px]`}>
                <UrImageCarousel
                    itemSize="lg"
                    images={courseDetail.introductionImageUrls}
                    className="mx-4 overflow-hidden"
                />
                <div className="mx-4 flex flex-col gap-[16px]">
                    <div className={'flex flex-row gap-[8px]'}>
                        {/* {courseDetail?.courseBadges?.map((badge: any) => (
                                <UrChip
                                    key={badge.badgeId}
                                    text={badge.name}
                                    backgroundColor={badge.color}
                                    size={'sm'}
                                />
                        ))} */}
                    </div>

                    <div className="flex flex-col gap-[8px]">
                        <div className={`flex flex-row gap-[5px]`}>
                            <div
                                className={
                                    'bg-ur-gray-scale-600 h-[24px] w-[24px]'
                                }
                                style={{
                                    WebkitMaskImage: `url(https://cdn.unretired.co.kr${courseDetail.mainCategory.imageUrl.path})`,
                                    WebkitMaskRepeat: 'no-repeat',
                                    WebkitMaskSize: '100% 100%'
                                }}
                            />
                            <UrText text={courseDetail.mainCategory.name} />
                        </div>
                        <UrText
                            text={courseDetail.mainTitle}
                            variant="title-l"
                        />
                        <UrText text={courseDetail.subTitle} variant="body-l" />
                    </div>
                </div>
                <div className="mx-4 flex flex-col gap-[12px] border-y-[1.5px] border-gray-200 p-[16px]">
                    <div className="flex flex-row items-center justify-between">
                        <div className="flex flex-row gap-[12px]">
                            <img
                                src={`https://cdn.unretired.co.kr${courseDetail.creator.profileUrl.path}`}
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
                        {/* 커뮤니티 활성화 이후 적용될 ui */}
                        {/* <UrButton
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
                        /> */}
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
                </div>

                {/* 탭 네비게이션 */}
                <div className="sticky top-0 z-100 bg-white">
                    <div className="relative flex justify-between">
                        <button
                            onClick={() => handleTabClick('intro', introRef)}
                            className={`relative flex-1/3 bg-transparent p-[12px] ${activeTab === 'intro'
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
                            className={`relative flex-1/3 bg-transparent p-[12px] ${activeTab === 'curriculum'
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
                            className={`relative flex-1/3 bg-transparent py-[24px] ${activeTab === 'instructor'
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

                {/* 강연 소개 섹션 */}
                {courseId === "11" && courseSSRData ? (
                    <section
                        ref={introRef}
                        className="mx-4 flex flex-col gap-[40px]"
                    >
                        <UrText
                            text="콘텐츠 소개"
                            variant="title-s"
                            className="text-ur-gray-scale-900"
                        />

                        <div
                            className="max-w-none"
                            dangerouslySetInnerHTML={{
                                __html: (() => {
                                    // HTML에서 body 태그의 내용만 추출
                                    const bodyMatch = courseSSRData.match(/<body[^>]*>(.*?)<\/body>/s);
                                    if (bodyMatch) {
                                        return bodyMatch[1];
                                    }
                                    return courseSSRData;
                                })()
                            }}
                        />
                    </section>
                ) : courseId !== "11" ? (
                    <section
                        ref={introRef}
                        className="mx-4 flex flex-col gap-[40px]"
                    >
                        <div className="flex flex-col gap-[24px]">
                            <UrText
                                text={`콘텐츠 소개`}
                                variant="title-s"
                                className="text-ur-gray-scale-900"
                            />
                            <div className="flex flex-col gap-[8px]">
                                <div className="flex flex-row gap-[4px]">
                                    {/* <FaCheck className="h-[24px] w-[24px]" /> */}
                                    {/* <UrText
                                text="강의를 기획하게 된 이유?"
                                variant="title-xs"
                                className="text-ur-gray-scale-900"
                            /> */}
                                </div>
                                <UrText
                                    text={courseDetail.reason}
                                    variant="body-l"
                                    className="text-ur-gray-scale-900"
                                />
                            </div>
                        </div>
                        <div className="flex flex-col gap-[8px]">
                            <div className="flex flex-col gap-[24px]">
                                <UrText
                                    text="콘텐츠 학습목표"
                                    variant="title-s"
                                    className="text-ur-gray-scale-900"
                                />
                                <div className="web:grid-cols-4 grid w-full grid-cols-2 gap-[12px]">
                                    {courseDetail.benefit
                                        .split('\n')
                                        .filter((it) => it.trim() !== '')
                                        .map((item, index) => (
                                            <div
                                                key={index}
                                                className="border-ur-primary-1 web:w-[228px] tablet:min-w-[228px] box-border flex min-h-[148px] min-w-[158px] flex-col items-center gap-[12px] rounded-[16px] border-[2px] px-[8px] py-[16px]"
                                            >
                                                <UrText
                                                    variant="title-xxs"
                                                    text={`Benefit ${index + 1}`}
                                                    className="text-ur-primary-1 rounded-[4px] bg-[#edeffd] px-[16px] py-[4px]"
                                                ></UrText>
                                                <div className="flex w-[196px] flex-col items-center text-center break-words whitespace-normal">
                                                    {item
                                                        .split(', ')
                                                        .map(
                                                            (
                                                                paragraph,
                                                                idx,
                                                                arr
                                                            ) => (
                                                                <UrText
                                                                    key={idx}
                                                                    className="w-[196px] px-[30px] text-center break-keep whitespace-normal"
                                                                    text={
                                                                        idx ===
                                                                            arr.length -
                                                                            1
                                                                            ? paragraph
                                                                            : `${paragraph},`
                                                                    }
                                                                />
                                                            )
                                                        )}
                                                </div>
                                            </div>
                                        ))}
                                </div>
                            </div>

                            {/* <ul className="">
                            {courseDetail.benefit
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
                        </ul> */}
                        </div>
                    </section>
                ) : null}
                {/* 커리큘럼 섹션 */}
                <section
                    ref={curriculumRef}
                    className="border-ur-gray-scale-300 mx-4 flex flex-col gap-[24px] border-x-0 border-y-[1.5px] py-[40px]"
                >
                    <UrText
                        text={`커리큘럼`}
                        variant="title-s"
                        className="text-ur-gray-scale-900"
                    />
                    {courseDetail.episodes.map((episode, epIndex) => {
                        return (
                            <div
                                key={`episode:${episode.episodeId}_${epIndex}`}
                            >
                                {
                                    <div className="flex flex-col gap-[24px]">
                                        <div className="flex flex-col">
                                            <UrText
                                                text={
                                                    episode.isPrologue
                                                        ? '프롤로그 미리보기'
                                                        : `Episode ${episode.sequence}`
                                                }
                                                variant="title-xs"
                                                className="text-ur-gray-scale-900"
                                            />
                                            {episode.isPrologue ? (
                                                <UrText
                                                    text={`"${episode.units[0]?.title.replace(/\s*-\s*/g, ' - ')}"`}
                                                    variant="title-xs"
                                                    className="text-ur-gray-scale-900"
                                                />
                                            ) : (
                                                <UrText
                                                    text={episode.name.replace(
                                                        /\s*-\s*/g,
                                                        ' - '
                                                    )}
                                                    variant="title-xs"
                                                    className="text-ur-gray-scale-900"
                                                />
                                            )}
                                        </div>
                                        <div className="flex flex-col gap-[16px]">
                                            {episode.isPrologue ? (
                                                <UrHlsPlayer
                                                    src={
                                                        prologueVideoData?.data
                                                            ?.vodUrl || ''
                                                    }
                                                    cloudFrontCookies={
                                                        prologueVideoData?.cloudFrontCookies
                                                    }
                                                />
                                            ) : (
                                                // 유닛 리스트
                                                <>
                                                    {episode.units.map(
                                                        (unit, index) => {
                                                            const isSelected =
                                                                selectedCard ===
                                                                `episode:${episode.episodeId}/unit:${unit.unitId}`

                                                            return (
                                                                <div
                                                                    key={`episode:${episode.episodeId}/unit:${unit.unitId}`}
                                                                    className="flex flex-col gap-[8px]"
                                                                >
                                                                    <div
                                                                        className={`flex flex-row items-center justify-between rounded-[10px] px-[16px] py-[12px] ${isSelected
                                                                            ? 'bg-ur-primary-2 text-white'
                                                                            : 'bg-ur-gray-scale-150 text-ur-gray-scale-900'
                                                                            }`}
                                                                        onClick={() =>
                                                                            handleUnitClick(
                                                                                episode.episodeId,
                                                                                unit.unitId
                                                                            )
                                                                        }
                                                                    >
                                                                        <UrText
                                                                            text={`${index + 1}. ${unit.title}`}
                                                                            variant="body-l"
                                                                        />
                                                                        <div className="flex flex-row items-center gap-[12px]">
                                                                            <UrText
                                                                                text={`${secondsToTime(unit.runningTime)}`}
                                                                            />
                                                                            <div className="flex flex-col items-center justify-center">
                                                                                <IoPlayCircleOutline className="h-[24px] w-[24px]" />
                                                                                {unit.isPreview ? (
                                                                                    <UrText
                                                                                        text="미리보기"
                                                                                        variant="body-m"
                                                                                    />
                                                                                ) : (
                                                                                    ''
                                                                                )}
                                                                            </div>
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
                                                </>
                                            )}
                                        </div>
                                    </div>
                                }
                            </div>
                        )
                    })}
                </section>

                {/* 강사 소개 섹션 */}
                <section
                    ref={instructorRef}
                    className="bg-ur-gray-scale-150 mx-4 flex flex-col gap-[24px] rounded-[12px] p-[16px]"
                >
                    <UrText
                        text="강사소개"
                        className="text-ur-gray-scale-900"
                        variant="title-s"
                    />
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
                                    variant="title-l"
                                />
                            </div>
                        </div>
                        {/* <UrButton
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
                        /> */}
                    </div>

                    {/* 경력 섹션 */}
                    <div className="flex flex-col gap-[24px]">
                        {courseDetail.creator.descriptions?.map(
                            (desc, index) => (
                                <div
                                    className="flex flex-col gap-[8px]"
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
                <div className="sticky bottom-15 z-100 flex flex-col">
                    <div className="tablet:hidden bg-ur-red-scale-300 text-ur-white w-full items-center px-[16px] py-[12px]">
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
                            'bg-ur-gray-scale-100 web:w-[980px] tablet:justify-between tablet:drop-shadow-[0_4px_10px_rgba(0,0,0,0.08)] z-50 flex flex-row gap-[16px] rounded-[12px] p-[16px]',
                            'web:fixed web:bottom-[8px]'
                        )}
                    >
                        <div className="flex w-[35px] flex-col items-center justify-center">
                            <div>
                                {courseDetail?.isLike ? (
                                    <GoHeartFill
                                        onClick={onClickLike}
                                        className="text-ur-gray-scale-550 h-[24px] w-[24px]"
                                    />
                                ) : (
                                    <GoHeart
                                        onClick={onClickLike}
                                        className="text-ur-primary h-[24px] w-[24px]"
                                    />
                                )}
                            </div>
                            <UrText
                                text={`${courseDetail?.likeCount}`}
                                variant="body-s"
                                className="text-ur-gray-scale-550"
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
                                className="tablet:block hidden"
                            />

                            {courseDetail.isPurchased ? (
                                <UrButton
                                    onClick={() => navigate('/main/storage')}
                                    text="보관함 가기"
                                    variant="solid-primary"
                                    className="flex h-[50px] w-[240px] max-w-[240px] flex-row rounded-[12px] px-[32px] py-[12px]"
                                />
                            ) : (
                                <UrButton
                                    onClick={purchageCourse}
                                    text="구매하기"
                                    variant="solid-primary"
                                    className="tablet:w-[240px] flex h-[50px] w-full flex-row rounded-[12px] px-[32px] py-[12px]"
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
