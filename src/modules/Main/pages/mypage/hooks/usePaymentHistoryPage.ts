import { useQuery } from '@tanstack/react-query'
import { fetchPaymentHistory } from '@/modules/Main/services/mainService.ts'

export const usePaymentHistoryPage = () => {
    const { data, isLoading, error } = useQuery({
        queryKey: ['main', 'myPage', 'paymentHistory'],
        queryFn: () => fetchPaymentHistory()
    })
    return { paymentHistoryItems: data, isLoading, error }
}
