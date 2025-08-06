import api from '@/lib/api'
import { useQuery } from '@tanstack/react-query'
import { VolunteerListResponse } from '../types/volunteer'

export interface getInstructorVolunteerListProps {
    page: number
    size: number
    sort?: string
    enabled?: boolean
}

/** 강사 지원자 목록 조회 api */
const getInstructorVolunteerList = async ({
    page,
    size,
    sort
}: getInstructorVolunteerListProps): Promise<VolunteerListResponse> => {
    const response = await api.get(`/api/admin/creators`, {
        params: {
            page: page,
            size: size,
            sort: sort
        }
    })
    return response.data
}

const useGetInstructorVolunteerList = ({
    page,
    size,
    sort,
    enabled
}: getInstructorVolunteerListProps) => {
    return useQuery<VolunteerListResponse>({
        queryKey: ['GET_INSTRICTPR_LIST', page],
        queryFn: async () =>
            await getInstructorVolunteerList({ page, size, sort }),
        staleTime: 60 * 1000,
        enabled: enabled
    })
}

export default useGetInstructorVolunteerList
