import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useParams } from 'react-router-dom'
import {
    fetchCourseDetail,
    subscribeCreator,
    unsubscribeCreator,
    likeCourse,
    unlikeCourse,
    getCourseUnitVideo
} from '@/modules/Main/services/mainService.ts'
import { useCallback } from 'react'

// API 호출 함수를 별도로 분리
const subscribeCreatorApi = async (creatorId: number): Promise<void> => {
    return subscribeCreator(creatorId)
}

const unsubscribeCreatorApi = async (creatorId: number): Promise<void> => {
    return unsubscribeCreator(creatorId)
}

const likeCourseApi = async (courseId: number): Promise<void> => {
    return likeCourse(courseId)
}

const unlikeCourseApi = async (courseId: number): Promise<void> => {
    return unlikeCourse(courseId)
}

// getCourseUnitVideo API 호출 함수
const fetchCourseUnitVideoApi = async (unitId: number) => {
    return getCourseUnitVideo(unitId)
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

    const { mutate: likeCourse } = useMutation<void, Error, number>({
        mutationFn: likeCourseApi,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['urMain', 'lecture', courseId]
            })
        }
    })

    const { mutate: unlikeCourse } = useMutation<void, Error, number>({
        mutationFn: unlikeCourseApi,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['urMain', 'lecture', courseId]
            })
        }
    })

    const fetchUnitVideo = useCallback(
        async (unitId: number) => {
            return queryClient.fetchQuery({
                queryKey: ['urMain', 'units', unitId],
                queryFn: () => fetchCourseUnitVideoApi(unitId),
                staleTime: 1000 * 60 * 10
            })
        },
        [queryClient]
    )

    return {
        courseId,
        courseDetail,
        subscribeCreator,
        unsubscribeCreator,
        likeCourse,
        unlikeCourse,
        fetchUnitVideo
    }
}
