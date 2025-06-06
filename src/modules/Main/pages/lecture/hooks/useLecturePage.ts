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

    // unitId를 받아 비디오 데이터를 fetch하고 반환하는 함수 추가
    const fetchUnitVideo = async (unitId: number) => {
        // 쿼리 키는 unitId에 따라 고유하게 설정
        const queryKey = ['urMain', 'units', unitId]

        // queryClient.fetchQuery를 사용하여 데이터 fetch 또는 캐시된 데이터 반환
        // 이 함수는 Promise를 반환하므로 await 사용 가능
        return queryClient.fetchQuery({
            queryKey,
            queryFn: () => fetchCourseUnitVideoApi(unitId)
        })
    }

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
