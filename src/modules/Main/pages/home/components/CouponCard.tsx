import { UrText } from '@/components/unretired/UrText'
import { ReactNode } from 'react'

type CouponCardProps = {
    step: number
    title: string | ReactNode
    imageSrc?: string
    alt?: string
}

export const CouponCard = ({ step, title, imageSrc, alt }: CouponCardProps) => {
    return (
        <div className="border-ur-gray-scale-300 w-full rounded-2xl border">
            <div className="p-4">
                <UrText
                    text={`Step ${step}`}
                    variant="body-s"
                    className="text-ur-primary"
                />
                <div className="">{title}</div>
            </div>
            <div className="border-ur-gray-scale-300 w-full overflow-hidden rounded-lg border-t">
                <img src={imageSrc} alt={alt ?? `Step${step} 이미지`} />
            </div>
        </div>
    )
}
