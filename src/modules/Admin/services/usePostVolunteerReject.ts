import api from '@/lib/api'
import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'

interface postVolunteerReject {
    creatorId: number
}

/** 지원자 지원 불합격 api */
export const postVolunteerReject = async ({
    creatorId
}: postVolunteerReject) => {
    const response = await api.post(`/api/admin/creators/${creatorId}/reject`, {
        creatorId: creatorId
    })
    return response.data
}

export const usePostVolunteerReject = ({ creatorId }: postVolunteerReject) => {
    const navigate = useNavigate()

    return useMutation({
        mutationKey: ['POST_VOLUNTEER_REJECT'],
        mutationFn: () => postVolunteerReject({ creatorId }),
        onError: (error) => {
            console.error(error)
        },
        onSuccess: (data) => {
            console.log(data)
            navigate('/admin/volunteer-information?page=1')
        }
    })
}
