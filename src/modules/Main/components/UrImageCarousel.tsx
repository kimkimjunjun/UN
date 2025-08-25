import { twMerge } from 'tailwind-merge'
import { MdChevronLeft, MdChevronRight } from 'react-icons/md'
import { useCallback } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
type UrImageCarouselProps = {
    className?: string
    images: string[]
    itemSize: 'xl' | 'lg' | 'md' | 'sm'
}

export const UrImageCarousel = ({
    className,
    images,
    itemSize
}: UrImageCarouselProps) => {
    const [emblaRef, emblaApi] = useEmblaCarousel()
    const widthStyle = widthStyles[itemSize]
    // const heightStyle = heightStyles[size]
    const imgHeightStyle = imgHeightStyles[itemSize]

    const handlePrevClick = useCallback(() => {
        emblaApi?.scrollPrev()
    }, [emblaApi])

    const handleNextClick = useCallback(() => {
        emblaApi?.scrollNext()
    }, [emblaApi])

    return (
        <div className={twMerge('', className)}>
            <section ref={emblaRef} className={`embla relative`}>
                <div className="flex flex-row gap-[16px]">
                    {images.map((image, index) => (
                        <img
                            key={index}
                            src={`https://cdn.unretired.co.kr${image}`}
                            className={twMerge(
                                `rounded-[12px]`,
                                widthStyle,
                                imgHeightStyle
                            )}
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

const widthStyles: Record<'xl' | 'lg' | 'md' | 'sm', string> = {
    xl: 'w-[860px] tablet:w-[465px] web:w-[860px]',
    lg: 'w-[320px] tablet:w-[465px] web:w-[640px]',
    md: 'w-[334px]',
    sm: 'w-[240px]'
}
const heightStyles: Record<'lg' | 'md' | 'sm', string> = {
    lg: 'h-[442px]',
    md: 'h-[200px]',
    sm: 'h-[140px]'
}
const imgHeightStyles: Record<'xl' | 'lg' | 'md' | 'sm', string> = {
    xl: 'h-[573px]',
    lg: 'h-[220px] tablet:h-[320px] web:h-[380px]',
    md: 'h-[200px]',
    sm: 'h-[140px]'
}
