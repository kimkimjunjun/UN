import { useQuery } from '@tanstack/react-query'
import { fetchCourseDetail } from '@/modules/Main/services/mainService.ts'

export const useStorageDetailsPage = (courseId?: string) => {
    const { data: courseDetails, isLoading } = useQuery({
        queryKey: ['main', 'storageDetails', courseId],
        // TODO
        // queryFn: () => fetchStorageCourseDetail(Number(courseId!)),
        queryFn: () => fetchCourseDetail(Number(courseId!)),
        enabled: !!courseId && !isNaN(Number(courseId))
    })

    return { courseDetails, isLoading }
}
