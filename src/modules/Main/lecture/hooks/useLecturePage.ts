import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useParams } from 'react-router-dom'
import {
    fetchCourseDetail,
    subscribeCreator,
    unsubscribeCreator
} from '@/modules/Main/services/mainService.ts'
import { useEffect } from 'react'

// API 호출 함수를 별도로 분리
const subscribeCreatorApi = async (creatorId: number): Promise<void> => {
    return subscribeCreator(creatorId)
}

const unsubscribeCreatorApi = async (creatorId: number): Promise<void> => {
    return unsubscribeCreator(creatorId)
}

export const useLecturePage = () => {
    const { courseId } = useParams<{ courseId: string }>()
    const queryClient = useQueryClient()

    const { data: courseDetail } = useQuery({
        queryKey: ['urMain', 'lecture', courseId],
        queryFn: () => fetchCourseDetail(Number(courseId)),
        enabled: !!courseId
    })

    const { mutate: subscribeCreator } = useMutation<void, Error, number>({
        mutationFn: subscribeCreatorApi,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['urMain', 'lecture', courseId]
            })
        }
    })

    const { mutate: unsubscribeCreator } = useMutation<void, Error, number>({
        mutationFn: unsubscribeCreatorApi,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['urMain', 'lecture', courseId]
            })
        }
    })

    useEffect(() => {
        console.log('asdf ', courseDetail)
    }, [courseDetail])

    return {
        courseId,
        courseDetail,
        subscribeCreator,
        unsubscribeCreator
    }
}
