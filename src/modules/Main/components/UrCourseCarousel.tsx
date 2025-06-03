import { useState, useCallback, useEffect } from 'react'
import { twMerge } from 'tailwind-merge'
import { UrCourseCard } from '@/modules/Main/components/UrCourseCard.tsx'
import { MdChevronLeft, MdChevronRight } from 'react-icons/md'
import { UrCourse } from '@/modules/Main/services/mainService.ts'
import useEmblaCarousel from 'embla-carousel-react'
import { EmblaCarouselType } from 'embla-carousel'
import { useNavigate } from 'react-router-dom'
type UrCourseCarouselProps = {
    className?: string
    courses: UrCourse[]
    itemSize: 'lg' | 'md' | 'sm'
}
import { BsPlayFill } from 'react-icons/bs'
import { BsPause } from 'react-icons/bs'
import { UrText } from '@/components/unretired/UrText'
import { useBreakpoint } from '@/hooks/useBreakpoint'

export const UrCourseCarousel = ({
    className,
    itemSize,
    courses
}: UrCourseCarouselProps) => {
    const breakpoint = useBreakpoint()
    const navigate = useNavigate()
    const [emblaRef, emblaApi] = useEmblaCarousel()

    const [prevBtnDisabled, setPrevBtnDisabled] = useState(true)
    const [nextBtnDisabled, setNextBtnDisabled] = useState(true)

    const [currentIndex, setCurrentIndex] = useState(0)
    const [isPlaying, setIsPlaying] = useState(true)

    const handlePrevClick = useCallback(() => {
        if (itemSize === 'lg')
            setCurrentIndex(
                (prev) => (prev - 1 + courses.length) % courses.length
            )
        emblaApi?.scrollPrev()
    }, [emblaApi, courses, itemSize])

    const handleNextClick = useCallback(() => {
        if (itemSize === 'lg')
            setCurrentIndex((prev) => (prev + 1) % courses.length)
        emblaApi?.scrollNext()
    }, [emblaApi, courses, itemSize])

    const onSelect = useCallback(
        (emblaApi: EmblaCarouselType) => {
            setPrevBtnDisabled(!emblaApi.canScrollPrev())
            setNextBtnDisabled(!emblaApi.canScrollNext())
            if (itemSize === 'lg')
                setCurrentIndex(emblaApi.selectedScrollSnap())
        },
        [itemSize]
    )

    const togglePlay = () => {
        setIsPlaying((prev) => !prev)
    }

    useEffect(() => {
        if (!emblaApi) return

        onSelect(emblaApi)
        emblaApi.on('reInit', onSelect).on('select', onSelect)
    }, [emblaApi, onSelect])

    useEffect(() => {
        if (itemSize === 'lg') {
            if (!emblaApi) return

            let interval: NodeJS.Timeout | undefined

            if (isPlaying) {
                interval = setInterval(() => {
                    if (emblaApi.canScrollNext()) {
                        emblaApi.scrollNext()
                    } else {
                        emblaApi.scrollTo(0)
                    }
                }, 3000)
            }

            return () => {
                if (interval) clearInterval(interval)
            }
        }
    }, [isPlaying, emblaApi, itemSize])

    return (
        <div className={twMerge('', className)}>
            <section ref={emblaRef} className={`embla relative`}>
                <div
                    className={twMerge(
                        'flex flex-row gap-[24px]',
                        itemSize === 'sm' ? 'gap-[12px]' : 'gap-[24px]'
                    )}
                >
                    {courses.map((course) => (
                        <UrCourseCard
                            className={`shrink-0`}
                            key={course.courseId}
                            course={course}
                            size={itemSize}
                            onClick={() => {
                                navigate(`/main/lecture/${course.courseId}`)
                            }}
                        />
                    ))}
                </div>
                {/*Controls*/}
                {!(breakpoint === 'mobile' && itemSize === 'lg') && (
                    <>
                        {!prevBtnDisabled && (
                            <div
                                className={`absolute top-0 bottom-0 left-[20px] flex flex-col items-center justify-center`}
                            >
                                <div
                                    className={twMerge(
                                        `cursor-pointer rounded-full bg-white p-[4px]`,
                                        `transition-opacity hover:opacity-60`
                                    )}
                                    onClick={handlePrevClick}
                                >
                                    <MdChevronLeft size={32} />
                                </div>
                            </div>
                        )}
                        {!nextBtnDisabled && (
                            <div
                                className={`absolute top-0 right-[20px] bottom-0 flex flex-col items-center justify-center`}
                            >
                                <div
                                    className={twMerge(
                                        `cursor-pointer rounded-full bg-white p-[4px]`,
                                        `transition-opacity hover:opacity-60`
                                    )}
                                    onClick={handleNextClick}
                                >
                                    <MdChevronRight size={32} />
                                </div>
                            </div>
                        )}
                    </>
                )}

                {itemSize === 'lg' && (
                    <div className="bg-ur-gray-scale-200 mx-auto mt-[12px] flex w-fit flex-row gap-[8px] rounded-[100px] px-[24px] py-[8px]">
                        {breakpoint !== 'mobile' && (
                            <>
                                {isPlaying ? (
                                    <BsPause
                                        className="h-[24px] w-[24px] cursor-pointer"
                                        onClick={togglePlay}
                                    />
                                ) : (
                                    <BsPlayFill
                                        className="h-[24px] w-[24px] cursor-pointer"
                                        onClick={togglePlay}
                                    />
                                )}
                            </>
                        )}
                        <div className="flex flex-row items-center gap-[6px]">
                            <UrText
                                text={`${currentIndex + 1}`}
                                variant={
                                    breakpoint === 'mobile'
                                        ? 'title-xxs'
                                        : 'title-xs'
                                }
                                className="text-ur-gray-scale-900"
                            />
                            <UrText
                                text={`- ${courses.length}`}
                                variant={
                                    breakpoint === 'mobile'
                                        ? 'title-xxs'
                                        : 'title-xs'
                                }
                                className="text-ur-gray-scale-400"
                            />
                            {breakpoint === 'mobile' && (
                                <div className="flex flex-row gap-[8px]">
                                    <MdChevronLeft
                                        size={20}
                                        onClick={
                                            prevBtnDisabled
                                                ? () => {}
                                                : handlePrevClick
                                        }
                                        className={
                                            !prevBtnDisabled
                                                ? 'text-ur-gray-scale-900'
                                                : 'text-ur-gray-scale-400'
                                        }
                                    />
                                    {isPlaying ? (
                                        <BsPause
                                            size={20}
                                            className="cursor-pointer"
                                            onClick={togglePlay}
                                        />
                                    ) : (
                                        <BsPlayFill
                                            size={20}
                                            className="cursor-pointer"
                                            onClick={togglePlay}
                                        />
                                    )}
                                    <MdChevronRight
                                        size={20}
                                        onClick={
                                            nextBtnDisabled
                                                ? () => {}
                                                : handleNextClick
                                        }
                                        className={
                                            !nextBtnDisabled
                                                ? 'text-ur-gray-scale-900'
                                                : 'text-ur-gray-scale-400'
                                        }
                                    />
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </section>
        </div>
    )
}
