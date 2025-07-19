import { UrText } from '@/components/unretired/UrText'
import { Coupon } from '../types/coupon'

export const UrCouponCard = ({ coupon }: { coupon: Coupon }) => (
    <div className="border-ur-gray-scale-400 bg-ur-gray-scale-100 w-full rounded-[10px] border-[1.5px]">
        <div className="flex flex-col gap-[12px] px-[24px] py-[16px]">
            <UrText
                text={coupon.title}
                variant="title-xs"
                className="text-ur-gray-scale-900"
            />
            <UrText
                text={coupon.description}
                variant="body-m"
                className="text-ur-gray-scale-900"
            />
        </div>
        <div className="bg-ur-primary text-ur-gray-scale-100 rounded-b-[8px] px-[24px] py-[16px]">
            <UrText
                text={`이용기간 ${coupon.expireAt} 만료`}
                variant="body-m"
            />
        </div>
    </div>
)
