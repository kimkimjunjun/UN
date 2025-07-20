import { useQuery } from '@tanstack/react-query'
import { fetchRefundAvailable } from '@/modules/Main/services/mainService.ts'

export const useRefundAvailable = (paymentId?: number) => {
    const { data } = useQuery({
        queryKey: ['home', 'mypage', 'refunds', paymentId],
        queryFn: () => fetchRefundAvailable(paymentId!),
        enabled: !!paymentId
    })
    return { refundAvailableStatus: data }
}
