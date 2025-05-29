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

export const UrCourseCarousel = ({
    className,
    itemSize,
    courses
}: UrCourseCarouselProps) => {
    const navigate = useNavigate()
    const [emblaRef, emblaApi] = useEmblaCarousel()

    const [prevBtnDisabled, setPrevBtnDisabled] = useState(true)
    const [nextBtnDisabled, setNextBtnDisabled] = useState(true)

    const handlePrevClick = useCallback(() => {
        emblaApi?.scrollPrev()
    }, [emblaApi])

    const handleNextClick = useCallback(() => {
        emblaApi?.scrollNext()
    }, [emblaApi])

    const onSelect = useCallback((emblaApi: EmblaCarouselType) => {
        setPrevBtnDisabled(!emblaApi.canScrollPrev())
        setNextBtnDisabled(!emblaApi.canScrollNext())
    }, [])

    useEffect(() => {
        if (!emblaApi) return

        onSelect(emblaApi)
        emblaApi.on('reInit', onSelect).on('select', onSelect)
    }, [emblaApi, onSelect])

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
            </section>
        </div>
    )
}
