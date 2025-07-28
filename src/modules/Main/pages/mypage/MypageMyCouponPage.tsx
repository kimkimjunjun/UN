import UrIcon from '@/components/unretired/UrIcon'
import { UrText } from '@/components/unretired/UrText'
import { useNavigate } from 'react-router-dom'
import { UrCouponCard } from '../../components/UrCouponCard'
import { useMypagePage } from './hooks/useMypagePage'

export const MypageMyCouponPage = () => {
    const { previewUsage } = useMypagePage()
    const navigate = useNavigate()
    const goBack = () => {
        navigate('/main/mypage')
    }

    // 더미 데이터
    const dummyCoupons = [
        {
            id: 1,
            title: '1회 무료 수강권 🎁✨',
            description: '첫 가입 축하 쿠폰',
            expireAt: '2025-12-31',
            isUsed: true
        }
    ]

    return (
        <div className="mx-auto flex h-full w-full max-w-[680px] flex-col gap-[24px]">
            <div className="flex h-[56px] flex-row items-center gap-[8px] py-[12px] pr-[48px] pl-[16px]">
                <UrIcon
                    name="prev_icon"
                    className="cursor-pointer"
                    onClick={goBack}
                />
                <UrText
                    text="내 쿠폰"
                    variant="title-s"
                    className="text-ur-gray-scale-900 mx-auto flex w-full flex-1 items-center justify-center"
                />
            </div>
            <div className="flex w-full flex-col gap-4 p-4" id="coupon">
                {previewUsage?.isUsed ? (
                    <div className="text-ur-gray-scale-400 py-8 text-center">
                        보유한 쿠폰이 없습니다.
                    </div>
                ) : (
                    dummyCoupons.map((coupon) => (
                        <UrCouponCard key={coupon.id} coupon={coupon} />
                    ))
                )}
            </div>
        </div>
    )
}
