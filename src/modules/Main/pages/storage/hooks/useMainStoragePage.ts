import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
    fetchLikedCourses,
    fetchPaidCourses,
    postUnlikeCourse
} from '@/modules/Main/services/mainService.ts'

export const useMainStoragePage = () => {
    const queryClient = useQueryClient()
    const { data: paidCourses } = useQuery({
        queryKey: ['main', 'paidCourses'],
        queryFn: fetchPaidCourses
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

    return { paidCourses, likedCourses, unlikeCourse }
}
