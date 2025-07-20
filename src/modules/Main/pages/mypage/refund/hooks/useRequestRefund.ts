import { useMutation, useQueryClient } from '@tanstack/react-query'
import { postRequestRefund } from '@/modules/Main/services/mainService.ts'

export const useRequestRefund = () => {
    const queryClient = useQueryClient()
    const { mutateAsync: requestRefundMutation } = useMutation({
        mutationFn: postRequestRefund,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['main', 'myPage', 'paymentHistory']
            })
        }
    })

    const requestRefund = async (paymentId: number, reason: string) => {
        await requestRefundMutation({ paymentId, reason })
    }
    return { requestRefund }
}
