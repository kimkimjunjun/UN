import api from '@/lib/api'
import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'

interface postVolunteerApproveProps {
    creatorId: number
}

/** 지원자 지원 합격 api */
export const postVolunteerApprove = async ({
    creatorId
}: postVolunteerApproveProps) => {
    const response = await api.post(
        `/api/admin/creators/${creatorId}/approve`,
        {
            creatorId
        }
    )

    return response.data
}

export const usePostVolunteerApprove = ({
    creatorId
}: postVolunteerApproveProps) => {
    const navigate = useNavigate()
    return useMutation({
        mutationKey: ['POST_VOLUNTEER_APPROVE'],
        mutationFn: () => postVolunteerApprove({ creatorId }),
        onError: (error) => console.error(error),
        onSuccess: () => {
            navigate('/admin/volunteer-information?page=1')
        }
    })
}
