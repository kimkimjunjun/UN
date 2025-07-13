import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
    fetchLikedCourses,
    fetchPaidCourses,
    fetchPaidCoursesAll,
    pinPaidCourse,
    postUnlikeCourse,
    unpinPaidCourse
} from '@/modules/Main/services/mainService.ts'

export const useMainStoragePage = () => {
    const queryClient = useQueryClient()
    const { data: paidCourses } = useQuery({
        queryKey: ['main', 'paidCourses'],
        queryFn: fetchPaidCourses
    })
    const { data: paidCoursesAll } = useQuery({
        queryKey: ['main', 'paidCoursesAll'],
        queryFn: fetchPaidCoursesAll
    })

    const { data: likedCourses } = useQuery({
        queryKey: ['main', 'likedCourses'],
        queryFn: fetchLikedCourses
    })

    const { mutateAsync: unlikeCourseMutation } = useMutation({
        mutationFn: postUnlikeCourse,
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ['main', 'likedCourses']
            })
            console.log('unliked course and refreshed query')
        }
    })

    const unlikeCourse = async (courseId: number) => {
        await unlikeCourseMutation(courseId)
    }

    const { mutateAsync: pinCourseMutation } = useMutation({
        mutationFn: pinPaidCourse,
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ['main', 'paidCourses']
            })
            await queryClient.invalidateQueries({
                queryKey: ['main', 'paidCoursesAll']
            })
        }
    })

    const pinCourse = async (courseId: number) => {
        await pinCourseMutation(courseId)
    }

    const { mutateAsync: unpinCourseMutation } = useMutation({
        mutationFn: unpinPaidCourse,
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ['main', 'paidCourses']
            })
            await queryClient.invalidateQueries({
                queryKey: ['main', 'paidCoursesAll']
            })
        }
    })

    const unpinCourse = async (courseId: number) => {
        await unpinCourseMutation(courseId)
    }

    return {
        paidCourses,
        paidCoursesAll,
        likedCourses,
        unlikeCourse,
        pinCourse,
        unpinCourse
    }
}
