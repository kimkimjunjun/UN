import { twMerge } from 'tailwind-merge'
import { MdChevronLeft, MdChevronRight } from 'react-icons/md'
import { useCallback } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
type UrImageCarouselProps = {
    className?: string
    images: string[]
    itemSize: 'lg' | 'md' | 'sm'
}

export const UrImageCarousel = ({
    className,
    images
}: UrImageCarouselProps) => {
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
                    {images.map((image, index) => (
                        <img
                            key={index}
                            src={image}
                            className={`h-[360px] w-[466px] rounded-[12px]`}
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
