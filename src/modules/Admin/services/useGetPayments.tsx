import api from '@/lib/api'
import { useQuery } from '@tanstack/react-query'

// 1. GetInstructorListParams 인터페이스에 startDate와 endDate 추가
export interface GetInstructorListParams {
    page: number
    size: number
    sort?: string
    startDate?: string
    endDate?: string
    email?: string
}

/** 강사 지원자 목록 조회 api */
const getPaymentList = async ({
    page,
    size,
    sort,
    startDate,
    endDate,
    email
}: GetInstructorListParams) => {
    const response = await api.get(`/api/admin/payments`, {
        params: {
            page: page,
            size: size,
            sort: sort,
            startDate: startDate,
            endDate: endDate,
            email: email
        }
    })
    return response.data
}

const useGetPaymentList = ({
    page,
    size,
    sort,
    startDate,
    endDate,
    email
}: GetInstructorListParams) => {
    return useQuery({
        queryKey: ['GET_PAYMENT_LIST', page, sort, startDate, endDate, email],
        queryFn: async () => await getPaymentList({ page, size, sort, startDate, endDate, email }), // getPaymentList 호출 시 전달
        staleTime: 60 * 1000
    })
}

export default useGetPaymentList