import { twMerge } from 'tailwind-merge'
import { UrCourseCard } from '@/modules/Main/components/UrCourseCard.tsx'
import { MdChevronLeft, MdChevronRight } from 'react-icons/md'
import { UrCourse } from '@/modules/Main/services/mainService.ts'
import { useCallback } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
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

    const handlePrevClick = useCallback(() => {
        emblaApi?.scrollPrev()
    }, [emblaApi])

    const handleNextClick = useCallback(() => {
        emblaApi?.scrollNext()
    }, [emblaApi])
    return (
        <div className={twMerge('', className)}>
            <section ref={emblaRef} className={`embla relative`}>
                <div className="flex flex-row gap-[24px]">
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
            </section>
        </div>
    )
}
