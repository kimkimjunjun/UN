import api from '@/lib/api'
import { useQuery } from '@tanstack/react-query'
import { VolunteerListResponse } from '../types/volunteer'

export interface getVolunteerListProps {
    page: number
    size: number
    sort?: string
    enabled?: boolean
    courseType?: '' | 'LECTURE' | 'SPEECH'
}

/** 강사, 강연, 강의 지원자 목록 조회 api */
const getVolunteerList = async ({
    page,
    size,
    sort,
    courseType
}: getVolunteerListProps): Promise<VolunteerListResponse> => {
    console.log(courseType)
    const response = await api.get(`/api/admin/creators`, {
        params: {
            courseType: courseType,
            page: page,
            size: size,
            sort: sort
        }
    })
    return response.data
}

const useGetVolunteerList = ({
    page,
    size,
    sort,
    enabled,
    courseType
}: getVolunteerListProps) => {
    return useQuery<VolunteerListResponse>({
        queryKey: ['GET_INSTRICTPR_LIST', page, courseType],
        queryFn: async () =>
            await getVolunteerList({ page, size, sort, courseType }),
        staleTime: 60 * 1000,
        enabled: enabled
    })
}

export default useGetVolunteerList
