import api from '@/lib/api'
import { useQuery } from '@tanstack/react-query'
import { InstructorListResponse } from '../types/instructor'

export interface GetInstructorListParams {
    page: number
    size: number
    sort?: string
}

/** 강사 지원자 목록 조회 api */
const getInstructorList = async ({
    page,
    size,
    sort
}: GetInstructorListParams): Promise<InstructorListResponse> => {
    const response = await api.get(`/api/admin/creators`, {
        params: {
            page: page,
            size: size,
            sort: sort
        }
    })
    return response.data
}

const useGetInstructorList = ({
    page,
    size,
    sort
}: GetInstructorListParams) => {
    return useQuery<InstructorListResponse>({
        queryKey: ['GET_INSTRICTPR_LIST', page],
        queryFn: async () => await getInstructorList({ page, size, sort }),
        staleTime: 60 * 1000
    })
}

export default useGetInstructorList
