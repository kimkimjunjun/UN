import { useQuery } from '@tanstack/react-query'
import { fetchStorageCourseDetail } from '@/modules/Main/services/mainService.ts'

export const useStorageDetailsPage = (courseId?: string) => {
    const { data: courseDetails, isLoading } = useQuery({
        queryKey: ['main', 'storageDetails', courseId],
        queryFn: () => fetchStorageCourseDetail(Number(courseId!)),
        enabled: !!courseId && !isNaN(Number(courseId))
    })

    return { courseDetails, isLoading }
}
