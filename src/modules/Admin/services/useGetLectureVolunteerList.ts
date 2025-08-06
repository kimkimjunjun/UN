import api from '@/lib/api'
import { useQuery } from '@tanstack/react-query'
import { VolunteerListResponse } from '../types/volunteer'

export interface getLectureVolunteerListProps {
    page: number
    size: number
    sort?: string
    enabled?: boolean
}

/** 강연, 강의 지원자 목록 조회 api */
// 추후 api에 params값으로 강연 지원자와 강의 지원자를 구분할 수 있는 필드가 추가될 예정
const getLectureVolunteerList = async ({
    page,
    size,
    sort
}: getLectureVolunteerListProps): Promise<VolunteerListResponse> => {
    const response = await api.get(`/api/admin/courses`, {
        params: {
            page: page,
            size: size,
            sort: sort
        }
    })
    return response.data
}

const useGetLectureVolunteerList = ({
    page,
    size,
    sort,
    enabled
}: getLectureVolunteerListProps) => {
    return useQuery<VolunteerListResponse>({
        queryKey: ['GET_LECTURE_VOLUNTEER_LIST', page],
        queryFn: async () =>
            await getLectureVolunteerList({ page, size, sort }),
        staleTime: 60 * 1000,
        enabled: enabled
    })
}

export default useGetLectureVolunteerList
