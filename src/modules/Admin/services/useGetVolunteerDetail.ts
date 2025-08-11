import api from '@/lib/api'
import { useQuery } from '@tanstack/react-query'
import { VolunteerDetailResponse } from '../types/volunteer'

export interface getVolunteerDetailProps {
    creatorId: number
}

/** 지원자의 상세 조회 */
const getVolunteerDetail = async ({
    creatorId
}: getVolunteerDetailProps): Promise<VolunteerDetailResponse> => {
    const response = await api.get(`/api/admin/creators/${creatorId}`)
    return response.data
}

const useGetVolunteerDetail = ({ creatorId }: getVolunteerDetailProps) => {
    return useQuery<VolunteerDetailResponse>({
        queryKey: ['GET_VOLUNTEER_DETAIL'],
        queryFn: async () => await getVolunteerDetail({ creatorId }),
        staleTime: 60 * 1000
    })
}

export default useGetVolunteerDetail
