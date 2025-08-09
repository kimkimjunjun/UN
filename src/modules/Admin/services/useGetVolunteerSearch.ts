import api from '@/lib/api'
import { useQuery } from '@tanstack/react-query'
import { VolunteerListResponse } from '../types/volunteer'

export interface getVolunteerSearchProps {
    name: string
    page: number
    size?: number
    sort?: string
    enabled?: boolean
}

/** 지원자 name을 통한 검색 api */
const getVolunteerSearch = async ({
    page,
    size = 8,
    sort,
    name
}: getVolunteerSearchProps): Promise<VolunteerListResponse> => {
    const response = await api.get(`/api/admin/creators/search`, {
        params: {
            page: page,
            size: size,
            sort: sort,
            name: name?.trim()
        }
    })
    return response.data
}

const useGetVolunteerSearch = ({
    page,
    size,
    sort,
    name,
    enabled
}: getVolunteerSearchProps) => {
    return useQuery<VolunteerListResponse>({
        queryKey: ['GET_VOLUNTEER_SEARCH', page],
        queryFn: async () =>
            await getVolunteerSearch({ page, size, sort, name }),
        staleTime: 60 * 1000,
        enabled: enabled
    })
}

export default useGetVolunteerSearch
