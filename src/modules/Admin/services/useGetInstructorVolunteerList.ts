import api from '@/lib/api'
import { useQuery } from '@tanstack/react-query'
import { InstructorVolunteerListResponse } from '../types/instructor'

export interface getInstructorVolunteerListProps {
    page: number
    size: number
    sort?: string
}

/** 강사 지원자 목록 조회 api */
const getInstructorVolunteerList = async ({
    page,
    size,
    sort
}: getInstructorVolunteerListProps): Promise<InstructorVolunteerListResponse> => {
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
    sort
}: getInstructorVolunteerListProps) => {
    return useQuery<InstructorVolunteerListResponse>({
        queryKey: ['GET_INSTRICTPR_LIST', page],
        queryFn: async () =>
            await getInstructorVolunteerList({ page, size, sort }),
        staleTime: 60 * 1000
    })
}

export default useGetInstructorVolunteerList
